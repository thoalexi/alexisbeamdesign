import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { getAnswer, scoreAssessment, type Answers, type AnswerValue, type AssessmentConfig } from "@/lib/assessment";
import { assessmentEvents, emitAssessmentEvent } from "@/lib/assessment-events";
import { clearAnswers, getBrowserStorage, loadAnswers, loadUpdatedAt, saveAnswers } from "@/lib/assessment-storage";

type AssessmentState = {
  config: AssessmentConfig;
  answers: Answers;
  /** When the answers last changed; null until something is answered. */
  updatedAt: Date | null;
  /** True once the visitor asked for results, or came back with a complete saved assessment. */
  revealed: boolean;
  /** Goes up each time the visitor presses "See my results" on a complete assessment. */
  revealCount: number;
  /** Records an answer and returns the ids of sections it completed. */
  select: (questionId: string, value: AnswerValue) => string[];
  /** Shows the results when every question is answered; returns whether it did. */
  reveal: () => boolean;
  /** Clears every answer, saved ones included, and hides the results. */
  reset: () => void;
};

const AssessmentContext = createContext<AssessmentState | null>(null);

export function useAssessment(): AssessmentState {
  const state = useContext(AssessmentContext);
  if (!state) throw new Error("useAssessment must be used inside AssessmentProvider");
  return state;
}

/**
 * Holds one assessment's answers for the questionnaire and its results. The server and the first
 * browser render show no answers; saved answers are read after mount. Nothing leaves the browser.
 */
export function AssessmentProvider({ config, children }: { config: AssessmentConfig; children: ReactNode }) {
  const [answers, setAnswers] = useState<Answers>({});
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [revealCount, setRevealCount] = useState(0);
  const current = useRef<Answers>(answers);

  useEffect(() => {
    const storage = getBrowserStorage();
    const saved = loadAnswers(storage, config);
    if (Object.keys(saved).length === 0) return;
    current.current = saved;
    setAnswers(saved);
    setUpdatedAt(loadUpdatedAt(storage, config));
    if (scoreAssessment(saved, config).isComplete) setRevealed(true);
  }, [config]);

  const select = useCallback((questionId: string, value: AnswerValue) => {
    const previous = current.current;
    if (getAnswer(previous, questionId) === value) return [];
    const next = { ...previous, [questionId]: value };
    const now = new Date();
    current.current = next;
    setAnswers(next);
    setUpdatedAt(now);
    saveAnswers(getBrowserStorage(), next, config, now);

    const before = scoreAssessment(previous, config);
    const after = scoreAssessment(next, config);
    if (before.unanswered === config.questions.length) emitAssessmentEvent(assessmentEvents.started, { resourceId: config.id });
    const completed: string[] = [];
    for (const section of after.bySection) {
      const wasComplete = before.bySection.find((entry) => entry.sectionId === section.sectionId)?.isComplete;
      if (!section.isComplete || wasComplete) continue;
      emitAssessmentEvent(assessmentEvents.sectionCompleted, { resourceId: config.id, sectionId: section.sectionId });
      completed.push(section.sectionId);
    }
    return completed;
  }, [config]);

  const reveal = useCallback(() => {
    const result = scoreAssessment(current.current, config);
    if (!result.isComplete) return false;
    setRevealed(true);
    setRevealCount((count) => count + 1);
    emitAssessmentEvent(assessmentEvents.complete, { resourceId: config.id, answers: current.current, result });
    return true;
  }, [config]);

  const reset = useCallback(() => {
    current.current = {};
    setAnswers({});
    setUpdatedAt(null);
    setRevealed(false);
    clearAnswers(getBrowserStorage(), config);
  }, [config]);

  const state = useMemo(
    () => ({ config, answers, updatedAt, revealed, revealCount, select, reveal, reset }),
    [config, answers, updatedAt, revealed, revealCount, select, reveal, reset],
  );
  return <AssessmentContext.Provider value={state}>{children}</AssessmentContext.Provider>;
}

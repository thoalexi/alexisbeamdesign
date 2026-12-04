import { useEffect, useRef, useState } from "react";
import { AssessmentQuestion, getQuestionElementId } from "@/components/assessment/AssessmentQuestion";
import { AssessmentSection } from "@/components/assessment/AssessmentSection";
import { ProgressIndicator } from "@/components/assessment/ProgressIndicator";
import {
  describeUnanswered,
  fillTemplate,
  getAnswer,
  getQuestionNumber,
  getUnansweredQuestionIds,
  scoreAssessment,
  type Answers,
  type AnswerValue,
  type AssessmentConfig,
} from "@/lib/assessment";
import { assessmentEvents, emitAssessmentEvent } from "@/lib/assessment-events";
import { getBrowserStorage, loadAnswers, saveAnswers } from "@/lib/assessment-storage";

/**
 * Holds the answers for one assessment. The server and the first browser render show no answers;
 * saved answers are read after mount, and only selection styles change when they arrive.
 */
export function Assessment({ config, headingId, resultsId }: { config: AssessmentConfig; headingId: string; resultsId: string }) {
  const [answers, setAnswers] = useState<Answers>({});
  const [showIncomplete, setShowIncomplete] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const current = useRef<Answers>(answers);

  useEffect(() => {
    const saved = loadAnswers(getBrowserStorage(), config);
    if (Object.keys(saved).length === 0) return;
    current.current = saved;
    setAnswers(saved);
  }, [config]);

  // A repeated message is only read out again when its text differs, so alternate a trailing space.
  const announce = (message: string) => setAnnouncement((previous) => (previous === message ? `${message}\u00A0` : message));

  const select = (questionId: string, value: AnswerValue) => {
    const previous = current.current;
    if (getAnswer(previous, questionId) === value) return;
    const next = { ...previous, [questionId]: value };
    current.current = next;
    setAnswers(next);
    saveAnswers(getBrowserStorage(), next, config);

    const before = scoreAssessment(previous, config);
    const after = scoreAssessment(next, config);
    if (before.unanswered === config.questions.length) emitAssessmentEvent(assessmentEvents.started, { resourceId: config.id });
    for (const section of after.bySection) {
      const wasComplete = before.bySection.find((entry) => entry.sectionId === section.sectionId)?.isComplete;
      if (!section.isComplete || wasComplete) continue;
      emitAssessmentEvent(assessmentEvents.sectionCompleted, { resourceId: config.id, sectionId: section.sectionId });
      const title = config.sections.find((entry) => entry.id === section.sectionId)?.title ?? "";
      const answered = config.questions.length - after.unanswered;
      announce(`${fillTemplate(config.ui.sectionComplete, { title })} ${fillTemplate(config.ui.progress, { answered, total: config.questions.length })}`);
    }
  };

  const unanswered = getUnansweredQuestionIds(answers, config);
  const firstUnanswered = unanswered[0];

  const seeResults = () => {
    const result = scoreAssessment(current.current, config);
    if (!result.isComplete) {
      setShowIncomplete(true);
      announce(describeUnanswered(current.current, config));
      return;
    }
    setShowIncomplete(false);
    emitAssessmentEvent(assessmentEvents.complete, { resourceId: config.id, answers: current.current, result });
    const results = document.getElementById(resultsId);
    results?.scrollIntoView({ block: "start" });
    results?.querySelector<HTMLElement>("[tabindex='-1']")?.focus({ preventScroll: true });
  };

  const goToQuestion = (questionId: string) => {
    const fieldset = document.getElementById(getQuestionElementId(config, questionId));
    fieldset?.scrollIntoView({ block: "center" });
    fieldset?.focus({ preventScroll: true });
  };

  return (
    <div>
      <h2 id={headingId} className="sr-only">{config.ui.heading}</h2>
      <ProgressIndicator config={config} answered={config.questions.length - unanswered.length} />
      {config.sections.map((section) => (
        <AssessmentSection key={section.id} section={section} headingId={`${config.id}-${section.id}-heading`}>
          {config.questions.filter((question) => question.sectionId === section.id).map((question) => (
            <AssessmentQuestion
              key={question.id}
              config={config}
              question={question}
              number={getQuestionNumber(question.id, config)}
              value={getAnswer(answers, question.id)}
              onChange={select}
            />
          ))}
        </AssessmentSection>
      ))}
      <div className="mt-14 border-t border-foreground/20 pt-8">
        <button
          type="button"
          onClick={seeResults}
          className="site-cta group inline-flex min-h-12 items-center justify-center gap-3 bg-foreground px-7 py-4 text-sm text-background transition-colors duration-300 hover:bg-accent"
        >
          {config.ui.submit} <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
        </button>
        {showIncomplete && firstUnanswered ? (
          <div className="mt-8 border-l-2 border-foreground pl-4">
            <p className="text-base leading-relaxed text-foreground">{describeUnanswered(answers, config)}</p>
            <button
              type="button"
              onClick={() => goToQuestion(firstUnanswered)}
              className="mt-1 inline-flex min-h-11 items-center text-sm font-medium text-foreground underline decoration-accent underline-offset-4 transition-colors duration-300 hover:decoration-foreground"
            >
              {fillTemplate(config.ui.goToQuestion, { number: getQuestionNumber(firstUnanswered, config) })}
            </button>
          </div>
        ) : null}
        <p role="status" aria-live="polite" className="sr-only">{announcement}</p>
      </div>
    </div>
  );
}

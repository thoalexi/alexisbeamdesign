import { useState } from "react";
import { AssessmentQuestion, getQuestionElementId } from "@/components/assessment/AssessmentQuestion";
import { useAssessment } from "@/components/assessment/AssessmentProvider";
import { AssessmentSection } from "@/components/assessment/AssessmentSection";
import { ProgressIndicator } from "@/components/assessment/ProgressIndicator";
import {
  describeUnanswered,
  fillTemplate,
  getAnswer,
  getQuestionNumber,
  getUnansweredQuestionIds,
  type AnswerValue,
} from "@/lib/assessment";

/** Moves the visitor to a question: used by the incomplete notice and the results' actions. */
export function focusQuestion(elementId: string, scrollTo?: HTMLElement | null) {
  const fieldset = document.getElementById(elementId);
  if (scrollTo) scrollTo.scrollIntoView({ block: "start" });
  else fieldset?.scrollIntoView({ block: "center" });
  fieldset?.focus({ preventScroll: true });
}

/** The questionnaire. Answers live in AssessmentProvider, so the results can read them too. */
export function Assessment({ headingId }: { headingId: string }) {
  const { config, answers, select: record, reveal } = useAssessment();
  const [showIncomplete, setShowIncomplete] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  // A repeated message is only read out again when its text differs, so alternate a trailing space.
  const announce = (message: string) => setAnnouncement((previous) => (previous === message ? `${message}\u00A0` : message));

  const select = (questionId: string, value: AnswerValue) => {
    const answeredBefore = config.questions.length - getUnansweredQuestionIds(answers, config).length;
    const wasAnswered = getAnswer(answers, questionId) !== null;
    for (const sectionId of record(questionId, value)) {
      const title = config.sections.find((entry) => entry.id === sectionId)?.title ?? "";
      const answered = answeredBefore + (wasAnswered ? 0 : 1);
      announce(`${fillTemplate(config.ui.sectionComplete, { title })} ${fillTemplate(config.ui.progress, { answered, total: config.questions.length })}`);
    }
  };

  const unanswered = getUnansweredQuestionIds(answers, config);
  const firstUnanswered = unanswered[0];

  const seeResults = () => {
    if (reveal()) {
      setShowIncomplete(false);
      return;
    }
    setShowIncomplete(true);
    announce(describeUnanswered(answers, config));
  };

  const goToQuestion = (questionId: string) => focusQuestion(getQuestionElementId(config, questionId));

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

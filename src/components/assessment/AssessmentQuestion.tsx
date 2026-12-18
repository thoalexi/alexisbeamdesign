import { Check } from "lucide-react";
import type { Answer, AnswerValue, AssessmentConfig, AssessmentQuestionConfig } from "@/lib/assessment";

/** The id of a question's fieldset, used to scroll to and focus it. */
export function getQuestionElementId(config: AssessmentConfig, questionId: string) {
  return `${config.id}-${questionId}`;
}

export function AssessmentQuestion({ config, question, number, value, onChange }: {
  config: AssessmentConfig;
  question: AssessmentQuestionConfig;
  number: number;
  value: Answer;
  onChange: (questionId: string, value: AnswerValue) => void;
}) {
  const id = getQuestionElementId(config, question.id);
  const noteId = question.note ? `${id}-note` : undefined;
  return (
    <fieldset id={id} tabIndex={-1} aria-describedby={noteId} className="min-w-0 focus:outline-2 focus:outline-offset-8 focus:outline-ring">
      <legend className="w-full p-0">
        <span className="flex gap-4">
          <span className="w-11 shrink-0 font-serif text-3xl leading-none text-accent">{number}</span>
          <span className="min-w-0 text-lg leading-relaxed text-foreground">{question.text}</span>
        </span>
      </legend>
      {question.note ? <p id={noteId} className="mt-2 pl-15 text-sm leading-relaxed text-foreground">{question.note}</p> : null}
      <div className="mt-4 grid grid-cols-3 sm:pl-15">
        {config.answerOptions.map((option) => (
          <label
            key={option.value}
            className="relative -ml-px flex min-h-12 cursor-pointer items-center justify-center gap-2 border border-foreground/50 px-2 text-sm font-medium text-foreground transition-colors duration-200 first:ml-0 hover:bg-foreground/5 has-checked:z-10 has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:z-20 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
          >
            <input
              type="radio"
              name={id}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(question.id, option.value)}
              autoComplete="off"
              // The margins keep the focused answer clear of the fixed header and sticky progress bar when tabbing.
              className="sr-only scroll-mb-16 scroll-mt-64"
            />
            <span aria-hidden="true" className="flex size-4 shrink-0 items-center justify-center rounded-full border border-current">
              {value === option.value ? <Check className="size-3" strokeWidth={3} /> : null}
            </span>
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

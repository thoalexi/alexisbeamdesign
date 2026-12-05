import { useEffect, useRef, useState } from "react";
import { focusQuestion } from "@/components/assessment/Assessment";
import { getQuestionElementId } from "@/components/assessment/AssessmentQuestion";
import { useAssessment } from "@/components/assessment/AssessmentProvider";
import { buildActionPlan, fillTemplate, scoreAssessment, type AssessmentConfig, type SectionScore } from "@/lib/assessment";
import { assessmentEvents, emitAssessmentEvent } from "@/lib/assessment-events";

const subheading = "font-serif text-3xl leading-tight";
const body = "text-lg leading-relaxed text-foreground/85";
const quietButton =
  "inline-flex min-h-11 items-center text-left text-sm font-medium text-foreground underline decoration-accent underline-offset-4 transition-colors duration-300 hover:decoration-foreground";
const textLink = "text-foreground underline decoration-accent underline-offset-4 transition-colors duration-300 hover:decoration-foreground";

const getRecommendationElementId = (config: AssessmentConfig, questionId: string) => `${config.id}-recommendation-${questionId}`;

/** A calm notice about the critical questions. It never changes the score. */
function CriticalNotice({ config, id, copy, questionIds }: {
  config: AssessmentConfig;
  id: string;
  copy: { title: string; text: string };
  questionIds: string[];
}) {
  return (
    <div role="note" aria-labelledby={id} className="border-l-2 border-foreground pl-5">
      <p className="eyebrow text-foreground">{config.ui.results.importantLabel}</p>
      <h3 id={id} className="mt-2 font-serif text-2xl leading-tight">{copy.title}</h3>
      <p className="mt-3 text-lg leading-relaxed text-foreground">{copy.text}</p>
      <ul className="mt-3 flex flex-wrap gap-x-6 text-base">
        {questionIds.map((questionId) => (
          <li key={questionId}>
            <a href={`#${getRecommendationElementId(config, questionId)}`} className={`${textLink} inline-flex min-h-11 items-center`}>
              {config.recommendations[questionId]?.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Decorative: the text counts beside it carry the meaning. Segments differ by pattern as well as tone. */
function AreaBar({ section }: { section: SectionScore }) {
  const segments = [
    { key: "yes", count: section.yes, className: "assessment-bar-yes" },
    { key: "no", count: section.no, className: "assessment-bar-no" },
    { key: "not-sure", count: section.notSure, className: "assessment-bar-not-sure" },
  ];
  return (
    <div aria-hidden="true" className="flex h-3 w-full gap-px border border-foreground/60 print:hidden">
      {segments.filter((segment) => segment.count > 0).map((segment) => (
        <span key={segment.key} className={segment.className} style={{ flexGrow: segment.count, flexBasis: 0 }} />
      ))}
    </div>
  );
}

/**
 * Results for one assessment, built in the browser from the visitor's answers. They show once every
 * question is answered and the visitor asked for them, and follow later answer changes.
 */
export function AssessmentResults({ headingId, assessmentId }: { headingId: string; assessmentId: string }) {
  const { config, answers, updatedAt, revealed, revealCount, reset } = useAssessment();
  const copy = config.ui.results;
  const total = config.questions.length;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const [announcement, setAnnouncement] = useState("");

  const result = scoreAssessment(answers, config);
  const visible = revealed && result.isComplete;

  useEffect(() => {
    if (revealCount === 0) return;
    headingRef.current?.scrollIntoView({ block: "start" });
    headingRef.current?.focus({ preventScroll: true });
    // A repeated message is only read out again when its text differs, so alternate a trailing space.
    setAnnouncement((previous) => (previous === copy.ready ? `${copy.ready}\u00A0` : copy.ready));
  }, [revealCount, copy.ready]);

  const goToFirstQuestion = () => {
    const first = config.questions[0];
    if (first) focusQuestion(getQuestionElementId(config, first.id), document.getElementById(assessmentId));
  };

  const print = () => {
    emitAssessmentEvent(assessmentEvents.printed, { resourceId: config.id });
    window.print();
  };

  const askToStartOver = () => {
    dialogRef.current?.showModal();
    cancelRef.current?.focus();
  };

  const startOver = () => {
    dialogRef.current?.close();
    reset();
    setAnnouncement("");
    goToFirstQuestion();
  };

  const plan = buildActionPlan(answers, config);
  const confirmId = `${config.id}-start-over-text`;

  return (
    <div>
      <h2 id={headingId} ref={headingRef} tabIndex={-1} className="font-serif text-3xl leading-tight outline-hidden md:text-[2.5rem] print:hidden">
        {copy.heading}
      </h2>
      <p role="status" aria-live="polite" className="sr-only">{announcement}</p>

      {!visible || !result.range ? (
        <p className={`${body} mt-8`}>{fillTemplate(copy.pending, { total })}</p>
      ) : (
        <div className="print-report">
          <div className="print-only hidden border-b border-foreground pb-4">
            <p className="font-serif text-xl">{copy.printBrand}</p>
            <p className="mt-1 font-serif text-3xl leading-tight">{copy.printTitle}</p>
            {updatedAt ? (
              <p className="mt-2 text-base">
                {fillTemplate(copy.printCompleted, { date: new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(updatedAt) })}
              </p>
            ) : null}
          </div>

          <p className="mt-8 font-serif text-7xl font-light leading-none tabular-nums md:text-8xl print:mt-5 print:text-6xl">
            <span aria-hidden="true">{fillTemplate(copy.score, { score: result.score, total })}</span>
            <span className="sr-only">{fillTemplate(copy.scoreSpoken, { score: result.score, total })}</span>
          </p>

          {result.critical.problems.length > 0 || result.critical.unverified.length > 0 ? (
            <div className="mt-10 space-y-8 print:mt-5 print:space-y-4">
              {result.critical.problems.length > 0 ? (
                <CriticalNotice config={config} id={`${config.id}-critical-problems`} copy={copy.criticalNo} questionIds={result.critical.problems} />
              ) : null}
              {result.critical.unverified.length > 0 ? (
                <CriticalNotice config={config} id={`${config.id}-critical-unverified`} copy={copy.criticalNotSure} questionIds={result.critical.unverified} />
              ) : null}
            </div>
          ) : null}

          <h3 className={`${subheading} mt-10 print:mt-5`}>{result.range.label}</h3>
          <p className={`${body} mt-4`}>{result.range.text}</p>
          <p className="mt-6 border-y border-foreground/20 py-4 text-base leading-relaxed text-foreground">
            <strong className="font-semibold tabular-nums">{result.yes}</strong> {copy.countYes} <span aria-hidden="true">·</span>{" "}
            <strong className="font-semibold tabular-nums">{result.no}</strong> {result.no === 1 ? copy.countNoOne : copy.countNoMany} <span aria-hidden="true">·</span>{" "}
            <strong className="font-semibold tabular-nums">{result.notSure}</strong> {copy.countNotSure}
          </p>

          <h3 className={`${subheading} mt-16 print:mt-6`}>{copy.byAreaHeading}</h3>
          <ul aria-hidden="true" className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground print:hidden">
            {[
              { value: "yes", className: "assessment-bar-yes" },
              { value: "no", className: "assessment-bar-no" },
              { value: "not_sure", className: "assessment-bar-not-sure" },
            ].map((item) => (
              <li key={item.value} className="flex items-center gap-2">
                <span className={`${item.className} h-3 w-6 border border-foreground/60`} />
                {config.answerOptions.find((option) => option.value === item.value)?.label}
              </li>
            ))}
          </ul>
          <ul className="print-keep mt-5 border-t border-foreground/15 print:mt-3">
            {result.bySection.map((section) => (
              <li
                key={section.sectionId}
                className="grid items-center gap-x-6 gap-y-2 border-b border-foreground/15 py-4 sm:grid-cols-[11rem_minmax(0,1fr)_12rem] print:grid-cols-[14rem_minmax(0,1fr)] print:py-1.5"
              >
                <span className="font-serif text-xl leading-tight">{config.sections.find((entry) => entry.id === section.sectionId)?.title}</span>
                <AreaBar section={section} />
                <span className="text-sm tabular-nums text-foreground sm:text-right print:text-left print:text-base">
                  {fillTemplate(copy.areaCounts, { yes: section.yes, no: section.no, notSure: section.notSure })}
                </span>
              </li>
            ))}
          </ul>

          {plan.allYes ? (
            <div className="print-keep mt-16 border-l-2 border-foreground pl-5 print:mt-6">
              <h3 className={subheading}>{copy.allYes.title}</h3>
              <div className={`${body} mt-4 space-y-4`}>
                {copy.allYes.text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>
          ) : (
            <div className="print-plan mt-16">
              <h3 className={subheading}>{copy.planHeading}</h3>
              <p className={`${body} mt-4`}>{copy.planIntro}</p>
              {plan.groups.map((group) => (
                <section key={group.id} aria-labelledby={`${config.id}-plan-${group.id}`} className="mt-12 print:mt-6">
                  <h4 id={`${config.id}-plan-${group.id}`} className="flex gap-3 border-b border-foreground/30 pb-3 font-serif text-2xl leading-tight">
                    <span className="shrink-0 tabular-nums text-accent">{String(group.number).padStart(2, "0")}.</span>
                    <span>{group.title}</span>
                  </h4>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item.questionId} id={getRecommendationElementId(config, item.questionId)} className="plan-item border-b border-foreground/15 py-6 print:py-4">
                        <p
                          className={`eyebrow inline-block border border-foreground px-2 py-0.5 ${item.status === "problem" ? "bg-foreground text-background" : "text-foreground"}`}
                        >
                          {item.label}
                        </p>
                        <h5 className="mt-3 font-serif text-2xl leading-tight">{item.title}</h5>
                        <p className={`${body} mt-2`}>{item.text}</p>
                        <p className="mt-3 text-base leading-relaxed text-foreground">
                          <span className="font-semibold">{copy.whyLabel}</span> {item.why}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}

          <div className="mt-12 flex flex-col items-start gap-x-8 sm:flex-row sm:flex-wrap print:hidden">
            <button type="button" onClick={goToFirstQuestion} className={quietButton}>{copy.review}</button>
            <button type="button" onClick={print} className={quietButton}>{copy.print}</button>
            <button type="button" onClick={askToStartOver} className={quietButton}>{copy.startOver}</button>
          </div>

          <dialog
            ref={dialogRef}
            aria-labelledby={confirmId}
            className="m-auto w-[min(28rem,calc(100vw-3rem))] border border-foreground bg-background p-7 text-foreground backdrop:bg-black/50 sm:p-9"
          >
            <p id={confirmId} className="font-serif text-2xl leading-snug">{fillTemplate(copy.confirmText, { total })}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <button
                type="button"
                onClick={startOver}
                className="inline-flex min-h-12 items-center justify-center border border-foreground bg-foreground px-6 text-sm font-medium text-background transition-colors duration-300 hover:bg-background hover:text-foreground"
              >
                {copy.confirm}
              </button>
              <button ref={cancelRef} type="button" onClick={() => dialogRef.current?.close()} className={quietButton}>{copy.cancel}</button>
            </div>
          </dialog>
        </div>
      )}
    </div>
  );
}

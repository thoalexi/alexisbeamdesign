import { useEffect, useState } from "react";
import { fillTemplate, type AssessmentConfig } from "@/lib/assessment";
import { assessmentEvents, type AssessmentCompleteDetail } from "@/lib/assessment-events";

/** Temporary stand-in for the results: shows the score once the assessment reports it is complete. */
export function AssessmentResultsPlaceholder({ config, pendingLabel }: { config: AssessmentConfig; pendingLabel: string }) {
  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    const onComplete = (event: Event) => {
      const detail = (event as CustomEvent<AssessmentCompleteDetail>).detail;
      if (detail.resourceId === config.id) setScore(detail.result.score);
    };
    window.addEventListener(assessmentEvents.complete, onComplete);
    return () => window.removeEventListener(assessmentEvents.complete, onComplete);
  }, [config.id]);

  return (
    <div tabIndex={-1} className="border border-dashed border-foreground/40 px-5 py-8 text-center text-sm text-foreground outline-hidden">
      {score === null ? (
        <p className="text-muted-foreground">{pendingLabel}</p>
      ) : (
        <>
          <p>{config.ui.resultsPlaceholder}</p>
          <p className="mt-2 font-serif text-3xl leading-tight">{fillTemplate(config.ui.resultsScore, { score, total: config.questions.length })}</p>
        </>
      )}
    </div>
  );
}

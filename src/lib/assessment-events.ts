/** Browser events the assessment emits on `window`; results and analytics listen for them. */
import type { Answers, AssessmentResult } from "@/lib/assessment";

export const assessmentEvents = {
  started: "assessment:started",
  sectionCompleted: "assessment:section_completed",
  complete: "assessment:complete",
  printed: "assessment:printed",
} as const;

export type AssessmentStartedDetail = { resourceId: string };
export type AssessmentSectionCompletedDetail = { resourceId: string; sectionId: string };
export type AssessmentPrintedDetail = { resourceId: string };
export type AssessmentCompleteDetail = { resourceId: string; answers: Answers; result: AssessmentResult };

type Details = {
  "assessment:started": AssessmentStartedDetail;
  "assessment:section_completed": AssessmentSectionCompletedDetail;
  "assessment:complete": AssessmentCompleteDetail;
  "assessment:printed": AssessmentPrintedDetail;
};

/** Call only from event handlers or effects. */
export function emitAssessmentEvent<Name extends keyof Details>(name: Name, detail: Details[Name]): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

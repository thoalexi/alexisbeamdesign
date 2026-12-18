/**
 * Analytics for a resource page with an assessment. Every event carries the resource id and,
 * for sections, the section id. Answers, scores and anything personal are never read here.
 */
import { track } from "@/lib/analytics";
import type { AssessmentConfig } from "@/lib/assessment";
import { assessmentEvents, type AssessmentSectionCompletedDetail } from "@/lib/assessment-events";
import { getBrowserStorage, isCompletionReported, markCompletionReported } from "@/lib/assessment-storage";

const VIEW_RETRY_MS = 500;
const VIEW_RETRIES = 20;

/** Starts listening for one page view; call from an effect and return the result as its cleanup. */
export function startResourceAnalytics(config: AssessmentConfig): () => void {
  const params = { resource_id: config.id };
  // Used only when the browser can't save the flag beside the answers.
  let completionReportedThisVisit = false;

  // The analytics tag loads after the page, so the view waits for it instead of being dropped.
  let attempts = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const sendView = () => {
    if (track("resource_view", params) || ++attempts >= VIEW_RETRIES) return;
    timer = setTimeout(sendView, VIEW_RETRY_MS);
  };
  timer = setTimeout(sendView, 0);

  const onStarted = () => void track("assessment_started", params);
  const onSectionCompleted = (event: Event) => {
    const sectionId = (event as CustomEvent<AssessmentSectionCompletedDetail>).detail?.sectionId;
    if (config.sections.some((section) => section.id === sectionId)) track("assessment_section_completed", { ...params, section_id: sectionId });
  };
  const onComplete = () => {
    const storage = getBrowserStorage();
    if (completionReportedThisVisit || isCompletionReported(storage, config)) return;
    if (!track("assessment_completed", params)) return;
    if (!markCompletionReported(storage, config)) completionReportedThisVisit = true;
  };
  const onPrinted = () => void track("assessment_results_printed", params);
  const onClick = (event: MouseEvent) => {
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest('[data-cta="website-diagnosis"]')) track("website_diagnosis_clicked", params);
  };

  window.addEventListener(assessmentEvents.started, onStarted);
  window.addEventListener(assessmentEvents.sectionCompleted, onSectionCompleted);
  window.addEventListener(assessmentEvents.complete, onComplete);
  window.addEventListener(assessmentEvents.printed, onPrinted);
  document.addEventListener("click", onClick);

  return () => {
    clearTimeout(timer);
    window.removeEventListener(assessmentEvents.started, onStarted);
    window.removeEventListener(assessmentEvents.sectionCompleted, onSectionCompleted);
    window.removeEventListener(assessmentEvents.complete, onComplete);
    window.removeEventListener(assessmentEvents.printed, onPrinted);
    document.removeEventListener("click", onClick);
  };
}

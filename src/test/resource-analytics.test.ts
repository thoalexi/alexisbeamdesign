import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from "vitest";
import { websiteHealthCheck as config } from "@/data/website-health-check";
import { scoreAssessment, type Answers } from "@/lib/assessment";
import { assessmentEvents, emitAssessmentEvent } from "@/lib/assessment-events";
import { clearAnswers, saveAnswers } from "@/lib/assessment-storage";
import { startResourceAnalytics } from "@/lib/resource-analytics";

const resourceId = "website_health_check";
const answers: Answers = Object.fromEntries(config.questions.map((question) => [question.id, "no"]));
const complete = () => emitAssessmentEvent(assessmentEvents.complete, { resourceId, answers, result: scoreAssessment(answers, config) });

describe("resource analytics", () => {
  let gtag: Mock<(...args: unknown[]) => void>;
  let stop: () => void;
  const events = (name: string) => gtag.mock.calls.filter((call) => call[0] === "event" && call[1] === name);

  beforeEach(() => {
    vi.useFakeTimers();
    window.localStorage.clear();
    gtag = vi.fn<(...args: unknown[]) => void>();
    window.gtag = gtag;
    stop = startResourceAnalytics(config);
  });
  afterEach(() => {
    stop();
    delete window.gtag;
    vi.useRealTimers();
  });

  it("counts the page view once, waiting for the analytics tag", () => {
    stop();
    delete window.gtag;
    stop = startResourceAnalytics(config);
    vi.advanceTimersByTime(1200);
    window.gtag = gtag;
    vi.advanceTimersByTime(5000);
    expect(events("resource_view")).toEqual([["event", "resource_view", { resource_id: resourceId }]]);
  });

  it("counts a completed assessment once until Start over, across repeat clicks and reloads", () => {
    saveAnswers(window.localStorage, answers, config);
    complete();
    complete();
    stop();
    stop = startResourceAnalytics(config); // a reload
    complete();
    expect(events("assessment_completed")).toHaveLength(1);
    clearAnswers(window.localStorage, config);
    saveAnswers(window.localStorage, answers, config);
    complete();
    expect(events("assessment_completed")).toHaveLength(2);
  });

  it("sends only the resource and section ids, never answers or scores", () => {
    saveAnswers(window.localStorage, answers, config);
    vi.advanceTimersByTime(10);
    const sectionId = config.sections[0]?.id ?? "";
    emitAssessmentEvent(assessmentEvents.started, { resourceId });
    emitAssessmentEvent(assessmentEvents.sectionCompleted, { resourceId, sectionId });
    complete();
    emitAssessmentEvent(assessmentEvents.printed, { resourceId });
    const link = document.createElement("a");
    link.dataset["cta"] = "website-diagnosis";
    document.body.append(link);
    link.click();
    link.remove();
    expect(gtag.mock.calls).toEqual([
      ["event", "resource_view", { resource_id: resourceId }],
      ["event", "assessment_started", { resource_id: resourceId }],
      ["event", "assessment_section_completed", { resource_id: resourceId, section_id: sectionId }],
      ["event", "assessment_completed", { resource_id: resourceId }],
      ["event", "assessment_results_printed", { resource_id: resourceId }],
      ["event", "website_diagnosis_clicked", { resource_id: resourceId }],
    ]);
  });
});

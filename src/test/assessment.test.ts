import { describe, expect, it, vi } from "vitest";

import { websiteHealthCheck as config } from "@/data/website-health-check";
import { buildActionPlan, describeUnanswered, getScoreRange, getUnansweredQuestionIds, scoreAssessment, type Answer, type Answers } from "@/lib/assessment";
import { clearAnswers, getStorageKey, isCompletionReported, loadAnswers, loadUpdatedAt, markCompletionReported, saveAnswers } from "@/lib/assessment-storage";

const ids = config.questions.map((question) => question.id);
const all = (value: Answer, overrides: Record<string, Answer> = {}): Answers => ({
  ...Object.fromEntries(ids.map((id) => [id, value])),
  ...overrides,
});

describe("Website Health Check configuration", () => {
  it("has fifteen questions q1–q15 in seven sections, with q7, q10 and q11 critical", () => {
    expect(ids).toEqual(Array.from({ length: 15 }, (_, index) => `q${index + 1}`));
    expect(config.sections.map((section) => section.number)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(config.sections.map((section) => config.questions.filter((question) => question.sectionId === section.id).length)).toEqual([3, 2, 2, 2, 2, 2, 2]);
    expect(config.questions.filter((question) => question.critical).map((question) => question.id)).toEqual(["q7", "q10", "q11"]);
    expect(config.id).toBe("website_health_check");
  });

  it("has a recommendation with a title, why, no and notSure text for every question, each in one action group", () => {
    for (const id of ids) {
      const recommendation = config.recommendations[id];
      for (const field of ["title", "why", "no", "notSure"] as const) {
        expect([id, field, (recommendation?.[field] ?? "").trim().length > 0]).toEqual([id, field, true]);
      }
    }
    expect(Object.keys(config.recommendations).sort()).toEqual([...ids].sort());
    expect(config.actionGroups.map((group) => group.questionIds)).toEqual([
      ["q7", "q10", "q11"],
      ["q6", "q14", "q15"],
      ["q1", "q2", "q3", "q4", "q5"],
      ["q8", "q9"],
      ["q12", "q13"],
    ]);
  });
});

describe("Assessment scoring", () => {
  it("treats no answers as unanswered, not as a score", () => {
    const result = scoreAssessment(all(null));
    expect(result).toMatchObject({ score: 0, isComplete: false, unanswered: 15, yes: 0, no: 0, notSure: 0, range: null });
    expect(result.confirmedProblems).toEqual([]);
    expect(result.needsVerification).toEqual([]);
    expect(scoreAssessment({})).toEqual(result);
  });

  it("scores all Yes as 15 with a strong foundation and nothing flagged", () => {
    const result = scoreAssessment(all("yes"));
    expect(result).toMatchObject({ score: 15, isComplete: true, unanswered: 0 });
    expect(result.range?.label).toBe("Strong foundation");
    expect(result.confirmedProblems).toEqual([]);
    expect(result.needsVerification).toEqual([]);
    expect(result.critical).toEqual({ problems: [], unverified: [] });
  });

  it("scores all No as 0 with the three critical problems", () => {
    const result = scoreAssessment(all("no"));
    expect(result).toMatchObject({ score: 0, isComplete: true, no: 15 });
    expect(result.range?.label).toBe("Worth a closer evaluation");
    expect(result.confirmedProblems).toEqual(ids);
    expect(result.critical).toEqual({ problems: ["q7", "q10", "q11"], unverified: [] });
  });

  it("keeps Not sure separate from No", () => {
    const result = scoreAssessment(all("not_sure"));
    expect(result).toMatchObject({ score: 0, isComplete: true, notSure: 15, no: 0 });
    expect(result.needsVerification).toHaveLength(15);
    expect(result.confirmedProblems).toEqual([]);
    expect(result.critical).toEqual({ problems: [], unverified: ["q7", "q10", "q11"] });
  });

  it("flags a single critical No inside an otherwise strong result", () => {
    const result = scoreAssessment(all("yes", { q11: "no" }));
    expect(result.score).toBe(14);
    expect(result.range?.label).toBe("Strong foundation");
    expect(result.critical.problems).toEqual(["q11"]);
  });

  it("maps every score from 0 to 15 to its range", () => {
    const expected = (score: number) =>
      score >= 13 ? "Strong foundation" : score >= 10 ? "Opportunities for improvement" : score >= 6 ? "Multiple potential friction points" : "Worth a closer evaluation";
    for (let score = 0; score <= 15; score += 1) expect([score, getScoreRange(score).label]).toEqual([score, expected(score)]);
    expect([5, 6, 9, 10, 12, 13].map((score) => getScoreRange(score).label)).toEqual([
      "Worth a closer evaluation",
      "Multiple potential friction points",
      "Multiple potential friction points",
      "Opportunities for improvement",
      "Opportunities for improvement",
      "Strong foundation",
    ]);
  });

  it("lists one missing answer as unanswered, not as No", () => {
    const answers = all("yes", { q9: null });
    const result = scoreAssessment(answers);
    expect(result).toMatchObject({ isComplete: false, unanswered: 1, no: 0, score: 14, range: null });
    expect(getUnansweredQuestionIds(answers)).toEqual(["q9"]);
    expect(result.confirmedProblems).toEqual([]);
    expect(result.bySection.find((section) => section.sectionId === "trust")).toMatchObject({ isComplete: false, unanswered: 1, yes: 1 });
  });

  it("names the unanswered question numbers", () => {
    expect(describeUnanswered(all("yes", { q4: null, q9: null, q13: null }))).toBe("Questions 4, 9 and 13 still need an answer");
    expect(describeUnanswered(all("no", { q4: null }))).toBe("Question 4 still needs an answer");
    expect(describeUnanswered(all("yes"))).toBe("");
  });
});

describe("Action plan", () => {
  it("is empty and marked all yes when every answer is Yes", () => {
    expect(buildActionPlan(all("yes"), config)).toEqual({ allYes: true, groups: [] });
  });

  it("lists a confirmed problem before an unverified item in the first group", () => {
    const plan = buildActionPlan(all("yes", { q7: "no", q10: "not_sure" }), config);
    expect(plan.allYes).toBe(false);
    expect(plan.groups).toHaveLength(1);
    expect(plan.groups[0]).toMatchObject({ number: 1, title: "Verify or fix essential customer actions" });
    expect(plan.groups[0]?.items.map((item) => [item.questionId, item.label])).toEqual([
      ["q7", "Problem identified"],
      ["q10", "Not yet verified"],
    ]);
    expect(plan.groups[0]?.items[0]?.text).toBe(config.recommendations["q7"]?.no);
    expect(plan.groups[0]?.items[1]?.text).toBe(config.recommendations["q10"]?.notSure);
  });

  it("puts No before Not sure even when the Not sure question comes first", () => {
    const plan = buildActionPlan(all("yes", { q7: "not_sure", q11: "no", q13: "no" }), config);
    expect(plan.groups.map((group) => [group.number, group.items.map((item) => item.questionId)])).toEqual([
      [1, ["q11", "q7"]],
      [5, ["q13"]],
    ]);
  });

  it("labels nothing as a problem when the answers are only Not sure", () => {
    const items = buildActionPlan(all("not_sure"), config).groups.flatMap((group) => group.items);
    expect(items).toHaveLength(15);
    expect(items.some((item) => item.label === "Problem identified" || item.status === "problem")).toBe(false);
    expect(buildActionPlan(all("not_sure"), config).allYes).toBe(false);
  });

  it("does not call an unfinished assessment all yes", () => {
    expect(buildActionPlan(all("yes", { q9: null }), config)).toEqual({ allYes: false, groups: [] });
  });
});

describe("Saved assessment progress", () => {
  const memory = () => {
    const items = new Map<string, string>();
    return {
      items,
      getItem: (key: string) => items.get(key) ?? null,
      setItem: (key: string, value: string) => void items.set(key, value),
      removeItem: (key: string) => void items.delete(key),
    };
  };

  it("saves only the answers and a last-updated time under the versioned key", () => {
    const storage = memory();
    saveAnswers(storage, { q1: "yes", q2: "not_sure", q3: null }, config, new Date("2026-12-04T12:00:00Z"));
    expect(getStorageKey(config)).toBe("abd:website_health_check:v1");
    expect(JSON.parse(storage.items.get("abd:website_health_check:v1") ?? "")).toEqual({
      answers: { q1: "yes", q2: "not_sure" },
      updatedAt: "2026-12-04T12:00:00.000Z",
    });
    expect(loadAnswers(storage, config)).toEqual({ q1: "yes", q2: "not_sure" });
  });

  it("clears the saved answers when starting over", () => {
    const storage = memory();
    saveAnswers(storage, all("yes"), config, new Date("2026-12-02T15:00:00Z"));
    expect(loadUpdatedAt(storage, config)?.toISOString()).toBe("2026-12-02T15:00:00.000Z");
    clearAnswers(storage, config);
    expect(storage.items.has(getStorageKey(config))).toBe(false);
    expect(loadAnswers(storage, config)).toEqual({});
    expect(loadUpdatedAt(storage, config)).toBeNull();
  });

  it("keeps the completion flag when an answer changes and clears it when starting over", () => {
    const storage = memory();
    expect(markCompletionReported(storage, config)).toBe(false);
    saveAnswers(storage, all("yes"), config);
    expect(isCompletionReported(storage, config)).toBe(false);
    expect(markCompletionReported(storage, config)).toBe(true);
    saveAnswers(storage, { ...all("yes"), q1: "no" }, config);
    expect(isCompletionReported(storage, config)).toBe(true);
    expect(loadAnswers(storage, config)).toEqual({ ...all("yes"), q1: "no" });
    clearAnswers(storage, config);
    expect(isCompletionReported(storage, config)).toBe(false);
  });

  it("ignores progress saved by another version", () => {
    const storage = memory();
    saveAnswers(storage, { q1: "yes" }, { ...config, storageVersion: 2 });
    expect(loadAnswers(storage, config)).toEqual({});
    storage.setItem(getStorageKey(config), JSON.stringify({ version: 0, answers: { q1: "yes" } }));
    expect(loadAnswers(storage, config)).toEqual({});
  });

  it("discards a corrupted value and drops answers it does not recognise", () => {
    const storage = memory();
    for (const damaged of ["{not json", "null", "[]", JSON.stringify({ answers: "yes" })]) {
      storage.setItem(getStorageKey(config), damaged);
      expect(loadAnswers(storage, config)).toEqual({});
      expect(storage.items.has(getStorageKey(config))).toBe(false);
    }
    storage.setItem(getStorageKey(config), JSON.stringify({ answers: { q1: "maybe", q2: "no", q99: "yes" } }));
    expect(loadAnswers(storage, config)).toEqual({ q2: "no" });
  });

  it("falls back to memory when storage is missing or blocked", () => {
    const blocked = {
      getItem: vi.fn(() => { throw new Error("blocked"); }),
      setItem: vi.fn(() => { throw new Error("blocked"); }),
      removeItem: vi.fn(() => { throw new Error("blocked"); }),
    };
    expect(loadAnswers(blocked, config)).toEqual({});
    expect(loadAnswers(null, config)).toEqual({});
    expect(() => saveAnswers(blocked, { q1: "yes" }, config)).not.toThrow();
    expect(() => saveAnswers(null, { q1: "yes" }, config)).not.toThrow();
  });
});

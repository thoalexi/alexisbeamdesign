/**
 * Self-assessment scoring. Pure functions only: no React, no storage, no side effects.
 * Every function takes the assessment's config, so other resources can reuse them.
 */
import { websiteHealthCheck } from "@/data/website-health-check";

export type AnswerValue = "yes" | "no" | "not_sure";
/** `null` means unanswered. It is never the same as "no" or "not_sure". */
export type Answer = AnswerValue | null;
/** Answers keyed by question id; a missing key is unanswered. */
export type Answers = Readonly<Record<string, Answer | undefined>>;

export type AssessmentSectionConfig = {
  id: string;
  number: number;
  title: string;
  principle: string;
  intro: string;
  note?: string;
};

export type AssessmentQuestionConfig = {
  id: string;
  sectionId: string;
  text: string;
  note?: string;
  /** Used by results only; never shown in the questionnaire. */
  critical?: boolean;
};

export type ScoreRange = { min: number; max: number; label: string; text: string };

export type AssessmentConfig = {
  id: string;
  storageVersion: number;
  answerOptions: readonly { value: AnswerValue; label: string }[];
  sections: readonly AssessmentSectionConfig[];
  questions: readonly AssessmentQuestionConfig[];
  ranges: readonly ScoreRange[];
  /** Keyed by question id. Filled when the results are built. */
  recommendations: Readonly<Record<string, unknown>>;
  ui: {
    heading: string;
    progress: string;
    progressLabel: string;
    sectionComplete: string;
    submit: string;
    incompleteOne: string;
    incompleteMany: string;
    goToQuestion: string;
    resultsPlaceholder: string;
    resultsScore: string;
  };
};

export type SectionScore = {
  sectionId: string;
  total: number;
  yes: number;
  no: number;
  notSure: number;
  unanswered: number;
  isComplete: boolean;
};

export type AssessmentResult = {
  yes: number;
  no: number;
  notSure: number;
  unanswered: number;
  /** One point per Yes. */
  score: number;
  isComplete: boolean;
  /** Only set once every question has an answer. */
  range: ScoreRange | null;
  bySection: SectionScore[];
  /** Ids of questions answered No. */
  confirmedProblems: string[];
  /** Ids of questions answered Not sure. */
  needsVerification: string[];
  critical: { problems: string[]; unverified: string[] };
};

const answerValues: readonly unknown[] = ["yes", "no", "not_sure"];

export function isAnswerValue(value: unknown): value is AnswerValue {
  return answerValues.includes(value);
}

export function getAnswer(answers: Answers, questionId: string): Answer {
  const value = answers[questionId];
  return isAnswerValue(value) ? value : null;
}

export function getUnansweredQuestionIds(answers: Answers, config: AssessmentConfig = websiteHealthCheck): string[] {
  return config.questions.filter((question) => getAnswer(answers, question.id) === null).map((question) => question.id);
}

/** The descriptive range a score falls in. Scores outside the scale are pulled to its nearest end. */
export function getScoreRange(score: number, config: AssessmentConfig = websiteHealthCheck): ScoreRange {
  const safe = Number.isFinite(score) ? Math.min(Math.max(Math.floor(score), 0), config.questions.length) : 0;
  const range = config.ranges.find((candidate) => safe >= candidate.min && safe <= candidate.max);
  if (!range) throw new Error(`No score range covers ${safe} in "${config.id}"`);
  return range;
}

export function scoreAssessment(answers: Answers, config: AssessmentConfig = websiteHealthCheck): AssessmentResult {
  const confirmedProblems: string[] = [];
  const needsVerification: string[] = [];
  const critical = { problems: [] as string[], unverified: [] as string[] };
  const bySection: SectionScore[] = config.sections.map((section) => ({
    sectionId: section.id, total: 0, yes: 0, no: 0, notSure: 0, unanswered: 0, isComplete: false,
  }));
  const totals = { yes: 0, no: 0, notSure: 0, unanswered: 0 };

  for (const question of config.questions) {
    const answer = getAnswer(answers, question.id);
    const key = answer === "yes" ? "yes" : answer === "no" ? "no" : answer === "not_sure" ? "notSure" : "unanswered";
    totals[key] += 1;
    const section = bySection.find((entry) => entry.sectionId === question.sectionId);
    if (section) {
      section.total += 1;
      section[key] += 1;
    }
    if (answer === "no") {
      confirmedProblems.push(question.id);
      if (question.critical) critical.problems.push(question.id);
    }
    if (answer === "not_sure") {
      needsVerification.push(question.id);
      if (question.critical) critical.unverified.push(question.id);
    }
  }
  for (const section of bySection) section.isComplete = section.total > 0 && section.unanswered === 0;

  const isComplete = config.questions.length > 0 && totals.unanswered === 0;
  return {
    ...totals,
    score: totals.yes,
    isComplete,
    range: isComplete ? getScoreRange(totals.yes, config) : null,
    bySection,
    confirmedProblems,
    needsVerification,
    critical,
  };
}

/** A question's place in the questionnaire, starting at 1 (0 when the id is unknown). */
export function getQuestionNumber(questionId: string, config: AssessmentConfig = websiteHealthCheck): number {
  return config.questions.findIndex((question) => question.id === questionId) + 1;
}

/** Fills `{name}` markers in a config string. */
export function fillTemplate(template: string, values: Readonly<Record<string, string | number>>): string {
  return template.replace(/\{(\w+)\}/g, (marker, name: string) => String(values[name] ?? marker));
}

/** "Questions 4, 9 and 13 still need an answer"; empty when nothing is unanswered. */
export function describeUnanswered(answers: Answers, config: AssessmentConfig = websiteHealthCheck): string {
  const numbers = getUnansweredQuestionIds(answers, config).map((id) => getQuestionNumber(id, config));
  const last = numbers.at(-1);
  if (last === undefined) return "";
  if (numbers.length === 1) return fillTemplate(config.ui.incompleteOne, { numbers: last });
  return fillTemplate(config.ui.incompleteMany, { numbers: `${numbers.slice(0, -1).join(", ")} and ${last}` });
}

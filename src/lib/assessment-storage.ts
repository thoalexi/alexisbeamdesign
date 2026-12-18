/**
 * Saved assessment progress. Only the answers, a last-updated time and, once the completion has
 * been counted, a `completionReported` flag are stored.
 * Every call is safe when storage is missing, blocked or holds a damaged value.
 */
import { isAnswerValue, type Answers, type AssessmentConfig } from "@/lib/assessment";

type ReadableStorage = Pick<Storage, "getItem" | "removeItem">;
type WritableStorage = Pick<Storage, "getItem" | "setItem">;

/** The version is part of the key, so progress saved by another version is never read. */
export function getStorageKey(config: AssessmentConfig): string {
  return `abd:${config.id}:v${config.storageVersion}`;
}

/** Call only in the browser after mount (an effect or an event handler). */
export function getBrowserStorage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

function discard(storage: ReadableStorage, key: string) {
  try {
    storage.removeItem(key);
  } catch {
    // Storage is blocked; nothing to clean up.
  }
}

export function loadAnswers(storage: ReadableStorage | null, config: AssessmentConfig): Answers {
  if (!storage) return {};
  const key = getStorageKey(config);
  let raw: string | null;
  try {
    raw = storage.getItem(key);
  } catch {
    return {};
  }
  if (raw === null) return {};

  let saved: unknown;
  try {
    saved = JSON.parse(raw);
  } catch {
    discard(storage, key);
    return {};
  }
  if (typeof saved !== "object" || saved === null || Array.isArray(saved)) {
    discard(storage, key);
    return {};
  }
  const record = saved as Record<string, unknown>;
  if ("version" in record && record["version"] !== config.storageVersion) return {};
  const savedAnswers = record["answers"];
  if (typeof savedAnswers !== "object" || savedAnswers === null || Array.isArray(savedAnswers)) {
    discard(storage, key);
    return {};
  }

  const answers: Record<string, Answers[string]> = {};
  for (const question of config.questions) {
    const value = (savedAnswers as Record<string, unknown>)[question.id];
    if (isAnswerValue(value)) answers[question.id] = value;
  }
  return answers;
}

export function saveAnswers(storage: WritableStorage | null, answers: Answers, config: AssessmentConfig, now: Date = new Date()): void {
  if (!storage) return;
  const saved: Record<string, string> = {};
  for (const question of config.questions) {
    const value = answers[question.id];
    if (isAnswerValue(value)) saved[question.id] = value;
  }
  try {
    const reported = isCompletionReported(storage, config) ? { completionReported: true } : {};
    storage.setItem(getStorageKey(config), JSON.stringify({ answers: saved, updatedAt: now.toISOString(), ...reported }));
  } catch {
    // Storage is full or blocked; progress stays in memory for this visit.
  }
}

/** When the saved answers last changed, or null when nothing usable is saved. */
export function loadUpdatedAt(storage: ReadableStorage | null, config: AssessmentConfig): Date | null {
  if (!storage) return null;
  try {
    const saved: unknown = JSON.parse(storage.getItem(getStorageKey(config)) ?? "null");
    if (typeof saved !== "object" || saved === null) return null;
    const value = (saved as Record<string, unknown>)["updatedAt"];
    const date = typeof value === "string" ? new Date(value) : null;
    return date && !Number.isNaN(date.getTime()) ? date : null;
  } catch {
    return null;
  }
}

function readRecord(storage: Pick<Storage, "getItem"> | null, config: AssessmentConfig): Record<string, unknown> | null {
  if (!storage) return null;
  try {
    const saved: unknown = JSON.parse(storage.getItem(getStorageKey(config)) ?? "null");
    return typeof saved === "object" && saved !== null && !Array.isArray(saved) ? (saved as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** Whether this saved assessment's completion was already counted. Changing an answer keeps it; "Start over" clears it. */
export function isCompletionReported(storage: Pick<Storage, "getItem"> | null, config: AssessmentConfig): boolean {
  return readRecord(storage, config)?.["completionReported"] === true;
}

/** Records beside the saved answers that the completion was counted; false when it could not be saved. */
export function markCompletionReported(storage: WritableStorage | null, config: AssessmentConfig): boolean {
  const record = readRecord(storage, config);
  if (!storage || !record) return false;
  try {
    storage.setItem(getStorageKey(config), JSON.stringify({ ...record, completionReported: true }));
    return true;
  } catch {
    return false;
  }
}

/** Removes the saved answers and the completion flag ("Start over"). */
export function clearAnswers(storage: ReadableStorage | null, config: AssessmentConfig): void {
  if (storage) discard(storage, getStorageKey(config));
}

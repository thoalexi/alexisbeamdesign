/**
 * Analytics environment gate.
 *
 * Preview hosts and local development must not send production marketing or
 * analytics events. Set the storage key below to "1" in the browser console to
 * re-enable them on purpose when a tag needs to be tested.
 */

const PREVIEW_PREFIX = "id-preview--";
const DEV_HOSTS = new Set(["localhost", "127.0.0.1", "0.0.0.0", "[::1]", "::1"]);

/** Set to "1" in localStorage to send events from a preview or development host. */
export const ANALYTICS_DEBUG_STORAGE_KEY = "alexis-beam-analytics-debug";

/** True for the Lovable preview subdomain and any local development host. */
export function isPreviewOrDevHost(host: string): boolean {
  const h = host.toLowerCase();
  return DEV_HOSTS.has(h) || h.endsWith(".localhost") || h.startsWith(PREVIEW_PREFIX);
}

/** Explicit opt-in for testing tags outside production. */
export function analyticsDebugEnabled(): boolean {
  try {
    return window.localStorage.getItem(ANALYTICS_DEBUG_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

/** Whether marketing and analytics tags may send events from this host. */
export function shouldSendAnalyticsEvents(host: string, debug = analyticsDebugEnabled()): boolean {
  return !isPreviewOrDevHost(host) || debug;
}

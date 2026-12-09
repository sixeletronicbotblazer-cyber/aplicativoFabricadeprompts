/**
 * Usage guide persistence — "Antes de usar seus prompts, leia estas orientações."
 *
 * Shows the educational popup ONCE per user per guide version.
 * - Key includes the guide VERSION: bumping the version re-shows the guide
 *   once, even for existing users (spec §1 and §6).
 * - Key includes the logged-in email when available (per-user flag).
 * - Fail-safe: if localStorage is unavailable, we treat the guide as already
 *   seen so the library ALWAYS stays usable (spec §6 / test 9).
 * - Does NOT touch authentication logic — only reads `pv_session` to scope
 *   the flag per user.
 */

/** Bump this string to re-show the guide once for everyone after updates. */
export const USAGE_GUIDE_VERSION = "v1";

const KEY_BASE = "pv_usage_guide_seen";

/** Read the logged-in email from the existing session (read-only, no auth changes). */
function getSessionEmail(): string {
  if (typeof window === "undefined") return "";
  try {
    const raw = window.localStorage.getItem("pv_session");
    if (!raw) return "";
    const s = JSON.parse(raw) as { email?: string };
    return (s.email || "").trim().toLowerCase();
  } catch {
    return "";
  }
}

function storageKey(): string {
  const email = getSessionEmail();
  return email ? `${KEY_BASE}_${USAGE_GUIDE_VERSION}_${email}` : `${KEY_BASE}_${USAGE_GUIDE_VERSION}`;
}

/**
 * True when the user has already seen this guide version.
 * Defaults to TRUE on any error — the guide must never block the library.
 */
export function hasSeenUsageGuide(): boolean {
  if (typeof window === "undefined") return true; // SSR safe — never popup on server
  try {
    return window.localStorage.getItem(storageKey()) === "1";
  } catch {
    return true;
  }
}

/** Mark the current guide version as seen for the current user. */
export function markUsageGuideSeen(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey(), "1");
  } catch {
    /* storage unavailable — library stays usable without persistence */
  }
}

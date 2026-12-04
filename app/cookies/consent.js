/* =====================================================
   COOKIE CONSENT — shared helpers (server + client safe)
   Saved in the cookie "vh_cookie_prefs" like:  v1.f1.a0.m0
   (v1 = format version, f = functional, a = analytics, m = marketing)
   ===================================================== */

export const CONSENT_COOKIE = "vh_cookie_prefs";

// Optional categories start OFF until the visitor chooses
export const DEFAULT_PREFS = { functional: false, analytics: false, marketing: false };

// Object -> "v1.f1.a0.m0"
export function encodePrefs(prefs) {
  return `v1.f${prefs.functional ? 1 : 0}.a${prefs.analytics ? 1 : 0}.m${prefs.marketing ? 1 : 0}`;
}

// "v1.f1.a0.m0" -> object.  Anything else (old/edited cookie) -> null
export function decodePrefs(value) {
  const match = /^v1\.f([01])\.a([01])\.m([01])$/.exec(value ?? "");
  if (!match) return null;
  return {
    functional: match[1] === "1",
    analytics: match[2] === "1",
    marketing: match[3] === "1",
  };
}

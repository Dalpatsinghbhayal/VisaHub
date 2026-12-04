"use server";

import { cookies } from "next/headers";
import { CONSENT_COOKIE, encodePrefs } from "./consent";

const ONE_YEAR = 60 * 60 * 24 * 365;

/* Saves the visitor's cookie choice.
   Only true/false values are accepted, so nothing else can be written. */
export async function saveCookiePreferences(input) {
  const valid =
    input &&
    typeof input.functional === "boolean" &&
    typeof input.analytics === "boolean" &&
    typeof input.marketing === "boolean";

  if (!valid) {
    return { ok: false, message: "Invalid preferences. Please try again." };
  }

  const prefs = {
    functional: input.functional,
    analytics: input.analytics,
    marketing: input.marketing,
  };

  const cookieStore = await cookies();
  cookieStore.set(CONSENT_COOKIE, encodePrefs(prefs), {
    path: "/",
    maxAge: ONE_YEAR,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    // Not httpOnly on purpose: future analytics/marketing scripts in the
    // browser must be able to check this consent before they load.
    httpOnly: false,
  });

  return { ok: true, prefs };
}

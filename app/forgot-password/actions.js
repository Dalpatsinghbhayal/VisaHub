"use server";

/* =====================================================
   FORGOT PASSWORD — Server Action
   ===================================================== */

import { createRateLimiter, EMAIL_REGEX, getClientIp, readField } from "../lib/security";

const PHONE = /^\+?[0-9 ]{7,16}$/;
const limiter = createRateLimiter({ maxTries: 3, windowMs: 15 * 60 * 1000 });

export async function requestPasswordReset(prevState, formData) {
  const identifier = readField(formData, "identifier", 120);

  // ---------- 1. Email or phone? ----------
  const isEmail = EMAIL_REGEX.test(identifier);
  const isPhone = PHONE.test(identifier);
  if (!isEmail && !isPhone) {
    return { ok: false, message: "", error: "Please enter a valid email address or mobile number.", identifier };
  }

  // ---------- 2. Rate limit ----------
  const ip = await getClientIp();
  if (limiter.isLimited(ip)) {
    return { ok: false, message: "Too many requests. Please wait 15 minutes and try again.", error: "", identifier };
  }

  // ---------- 3. Same answer every time (no account enumeration) ----------
  return {
    ok: true,
    message: isEmail
      ? "If an account exists for this email, we've sent password recovery instructions. The link is valid for 15 minutes."
      : "If an account exists for this number, we've sent a recovery code by SMS. It is valid for 15 minutes.",
    error: "",
    identifier,
  };
}

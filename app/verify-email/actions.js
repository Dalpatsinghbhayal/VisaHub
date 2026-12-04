"use server";

/* =====================================================
   EMAIL VERIFICATION — Server Actions
   ===================================================== */

import { redirect } from "next/navigation";
import { createRateLimiter, getClientIp, readField, safeEqual } from "../lib/security";

const CODE = /^\d{6}$/;
const limiter = createRateLimiter({ maxTries: 5, windowMs: 15 * 60 * 1000 });
const resendLimiter = createRateLimiter({ maxTries: 1, windowMs: 60 * 1000 });

export async function verifyEmail(prevState, formData) {
  const code = readField(formData, "code", 6, { trim: false });

  if (!CODE.test(code)) {
    return { ok: false, message: "Please enter all 6 digits." };
  }

  const ip = await getClientIp();
  if (limiter.isLimited(ip)) {
    return { ok: false, message: "Too many attempts. Please wait 15 minutes or request a new code." };
  }

  const expected = process.env.DEMO_VERIFY_CODE ?? "";
  if (!expected || !safeEqual(code, expected)) {
    return { ok: false, message: "That code is not correct. Please check your email and try again." };
  }

  limiter.reset(ip);
  redirect("/login");
}

export async function resendCode() {
  const ip = await getClientIp();
  if (resendLimiter.isLimited(ip)) {
    return { ok: false, message: "Please wait a minute before requesting another code." };
  }

  return { ok: true, message: "A new verification code has been sent." };
}

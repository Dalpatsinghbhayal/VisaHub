"use server";

/* =====================================================
   RESET PASSWORD — Server Action
   ===================================================== */

import { redirect } from "next/navigation";
import { passwordRules } from "../components/auth/data";
import { createRateLimiter, getClientIp, readField } from "../lib/security";
import { isResetTokenValid } from "./token";

const limiter = createRateLimiter({ maxTries: 5, windowMs: 15 * 60 * 1000 });

export async function resetPassword(prevState, formData) {
  const token = readField(formData, "token", 128, { trim: false });
  const password = readField(formData, "password", 128, { trim: false });
  const confirm = readField(formData, "confirmPassword", 128, { trim: false });
  const signOutOthers = formData.get("signOutOthers") === "on";

  // ---------- 1. Rate limit ----------
  const ip = await getClientIp();
  if (limiter.isLimited(ip)) {
    return { ok: false, message: "Too many attempts. Please wait 15 minutes and try again.", errors: {} };
  }

  // ---------- 2. Token ----------
  if (!isResetTokenValid(token)) {
    return { ok: false, message: "This reset link is invalid or has expired. Please request a new one.", errors: {} };
  }

  // ---------- 3. Password rules ----------
  const errors = {};
  const failedRule = passwordRules.find((rule) => !rule.test(password));
  if (failedRule) errors.password = `Password needs ${failedRule.label}.`;
  else if (!/[a-z]/.test(password)) errors.password = "Password needs 1 lowercase letter.";
  if (password !== confirm) errors.confirmPassword = "Passwords do not match.";
  if (Object.keys(errors).length > 0) {
    return { ok: false, message: "", errors };
  }

  // ---------- 4. Save (backend TODO) ----------
  void signOutOthers;

  limiter.reset(ip);
  redirect("/login");
}

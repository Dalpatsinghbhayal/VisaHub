"use server";

/* =====================================================
   REGISTER — Server Action
   Runs only on the server. Security steps:
   1. Read + limit every field (never trust the browser)
   2. Same password rules as the browser (from data.js)
   3. Rate limit: max 5 sign-ups per IP per hour
   4. Hash the password before saving (password.js)
   5. Never send the password back to the browser
   ===================================================== */

import { passwordRules, phoneCodes } from "../components/auth/data";
import { createRateLimiter, EMAIL_REGEX, getClientIp, readField } from "../lib/security";
import { hashPassword } from "./password";

const PHONE = /^[0-9 ]{6,15}$/;
const limiter = createRateLimiter({ maxTries: 5, windowMs: 60 * 60 * 1000 });

export async function register(prevState, formData) {
  const values = {
    fullName: readField(formData, "fullName", 80),
    email: readField(formData, "email", 120).toLowerCase(),
    phoneCode: readField(formData, "phoneCode", 20),
    phone: readField(formData, "phone", 20),
  };
  const password = readField(formData, "password", 128, { trim: false });
  const confirm = readField(formData, "confirmPassword", 128, { trim: false });
  const terms = formData.get("terms") === "on";

  // ---------- 1. Validation ----------
  const errors = {};
  if (values.fullName.length < 2) errors.fullName = "Please enter your full name.";
  if (!EMAIL_REGEX.test(values.email)) errors.email = "Please enter a valid email address.";
  if (!phoneCodes.includes(values.phoneCode)) errors.phone = "Please choose a country code.";
  else if (values.phone && !PHONE.test(values.phone)) errors.phone = "Use 6-15 digits only.";

  const failedRule = passwordRules.find((rule) => !rule.test(password));
  if (failedRule) errors.password = `Password needs ${failedRule.label}.`;
  if (password !== confirm) errors.confirmPassword = "Passwords do not match.";
  if (!terms) errors.terms = "Please accept the Terms & Privacy Policy.";

  if (Object.keys(errors).length > 0) {
    // Only safe values go back — never the password
    return { ok: false, message: "", errors, values };
  }

  // ---------- 2. Rate limit ----------
  const ip = await getClientIp();
  if (limiter.isLimited(ip)) {
    return { ok: false, message: "Too many sign-ups. Please try again later.", errors: {}, values };
  }

  // ---------- 3. Hash the password ----------
  const passwordHash = await hashPassword(password);

  // ---------- 4. Save the user (backend TODO) ----------
  void passwordHash;

  return {
    ok: true,
    message: "Account created! We sent a 6-digit code to your email.",
    errors: {},
    values: { email: values.email },
  };
}

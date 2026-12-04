"use server";

/* =====================================================
   BLOG NEWSLETTER — Server Action
   ===================================================== */

import { createRateLimiter, EMAIL_REGEX, getClientIp, readField } from "../lib/security";

const limiter = createRateLimiter({ maxTries: 5, windowMs: 15 * 60 * 1000 });

export async function subscribeNewsletter(prevState, formData) {
  // Honeypot
  if (readField(formData, "website", 100)) {
    return { ok: true, message: "Thank you for subscribing to the Diplomatic Journal Dispatch." };
  }

  const email = readField(formData, "email", 120).toLowerCase();
  if (!EMAIL_REGEX.test(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  const ip = await getClientIp();
  if (limiter.isLimited(ip)) {
    return { ok: false, message: "Too many requests. Please try again in 15 minutes." };
  }

  return {
    ok: true,
    message: "Subscribed! Policy alerts and consular updates will be sent to your inbox.",
  };
}

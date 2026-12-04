"use server";

/* =====================================================
   TRACK APPLICATION — Server Action
   ===================================================== */

import { createRateLimiter, EMAIL_REGEX, getClientIp, readField } from "../lib/security";
import { findRecord } from "./records";

const REFERENCE = /^(THV|TVH)-\d{4}-\d{4}$/;
const limiter = createRateLimiter({ maxTries: 5, windowMs: 15 * 60 * 1000 });

export async function trackApplication(prevState, formData) {
  const reference = readField(formData, "reference", 13).toUpperCase().replace(/^TVH-/, "THV-");
  const contactRaw = readField(formData, "contact", 120);

  const isEmail = EMAIL_REGEX.test(contactRaw);
  const contact = isEmail ? contactRaw.toLowerCase() : contactRaw.replace(/\D/g, "");

  // ---------- 1. Format checks ----------
  const errors = {};
  if (!REFERENCE.test(reference)) errors.reference = "Use the format THV-YYYY-XXXX (e.g. THV-2026-8492).";
  if (!isEmail && (contact.length < 7 || contact.length > 15)) errors.contact = "Enter your registered email or phone number.";
  if (Object.keys(errors).length > 0) {
    return { status: "invalid", errors, record: null, values: { reference, contact: contactRaw } };
  }

  // ---------- 2. Rate limit ----------
  const ip = await getClientIp();
  if (limiter.isLimited(ip)) {
    return { status: "limited", errors: {}, record: null, values: { reference, contact: contactRaw } };
  }

  // ---------- 3. Look up ----------
  const record = findRecord(reference, contact);
  if (!record) {
    return { status: "not-found", errors: {}, record: null, values: { reference, contact: contactRaw } };
  }

  limiter.reset(ip);
  return { status: "found", errors: {}, record, values: { reference, contact: contactRaw } };
}

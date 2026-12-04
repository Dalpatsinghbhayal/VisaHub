"use server";

/* =====================================================
   BOOK A CONSULTATION — Server Action
   ===================================================== */

import { destinationOptions, focusOptions, formats, phoneCodes, residences, timeWindows } from "../components/book/data";
import { createRateLimiter, EMAIL_REGEX, getClientIp, parseUtcDate, readField } from "../lib/security";

const PHONE = /^[0-9 ()-]{6,20}$/;
const limiter = createRateLimiter({ maxTries: 3, windowMs: 60 * 60 * 1000 });

export async function requestConsultation(prevState, formData) {
  // Honeypot: pretend success, do nothing
  if (readField(formData, "website", 100)) {
    return { ok: true, message: "Thank you! Your consultation request has been received." };
  }

  const values = {
    fullName: readField(formData, "fullName", 80),
    email: readField(formData, "email", 120),
    phoneCode: readField(formData, "phoneCode", 20),
    phone: readField(formData, "phone", 20),
    residence: readField(formData, "residence", 60),
    focus: readField(formData, "focus", 60),
    destination: readField(formData, "destination", 60),
    format: readField(formData, "format", 10),
    date: readField(formData, "date", 10),
    timeWindow: readField(formData, "timeWindow", 60),
    notes: readField(formData, "notes", 1500),
  };
  const consent = formData.get("consent") === "on";

  // ---------- Validation ----------
  const errors = {};
  if (values.fullName.length < 2) errors.fullName = "Please enter your full legal name.";
  if (!EMAIL_REGEX.test(values.email)) errors.email = "Please enter a valid email address.";
  if (!phoneCodes.includes(values.phoneCode) || !PHONE.test(values.phone)) errors.phone = "Please enter a valid phone number.";
  if (!residences.includes(values.residence)) errors.residence = "Please select your country of residence.";
  if (!focusOptions.includes(values.focus)) errors.focus = "Please select a consultation focus.";
  if (!destinationOptions.includes(values.destination)) errors.destination = "Please select a destination.";
  if (!formats.some((f) => f.value === values.format)) errors.format = "Please choose a format.";
  if (!timeWindows.includes(values.timeWindow)) errors.timeWindow = "Please select a time window.";

  const parsedDate = parseUtcDate(values.date);
  if (!parsedDate) {
    errors.date = "Please choose a preferred date.";
  } else {
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    const limit = new Date(today);
    limit.setUTCMonth(limit.getUTCMonth() + 6);
    if (parsedDate < today) errors.date = "The date cannot be in the past.";
    else if (parsedDate > limit) errors.date = "Please choose a date within the next 6 months.";
  }
  if (!consent) errors.consent = "Please accept to continue.";

  if (Object.keys(errors).length > 0) {
    return { ok: false, message: "Please fix the highlighted fields.", errors, values };
  }

  // ---------- Rate limit ----------
  const ip = await getClientIp();
  if (limiter.isLimited(ip)) {
    return { ok: false, message: "Too many requests. Please try again in an hour or call us directly.", errors: {}, values };
  }

  return {
    ok: true,
    message: "Thank you! Your consultation request has been received. We will confirm your appointment within 24 business hours.",
  };
}

"use server";

/* =====================================================
   ENQUIRY FORM — Server Action
   ===================================================== */

import { countries, phoneCodes, visaCategories } from "../components/contact/data";
import { createRateLimiter, EMAIL_REGEX, getClientIp, parseUtcDate, readField } from "../lib/security";

const PHONE = /^[0-9 ()-]{6,20}$/;
const limiter = createRateLimiter({ maxTries: 5, windowMs: 15 * 60 * 1000 });

export async function sendEnquiry(prevState, formData) {
  // Honeypot: pretend success, do nothing
  if (readField(formData, "website", 100)) {
    return { ok: true, message: "Thank you! Your enquiry has been sent." };
  }

  const values = {
    fullName: readField(formData, "fullName", 80),
    email: readField(formData, "email", 120),
    phoneCode: readField(formData, "phoneCode", 20),
    phone: readField(formData, "phone", 20),
    residence: readField(formData, "residence", 60),
    destination: readField(formData, "destination", 80),
    visaCategory: readField(formData, "visaCategory", 40),
    travelDate: readField(formData, "travelDate", 10),
    subject: readField(formData, "subject", 120),
    message: readField(formData, "message", 2000),
  };
  const consent = formData.get("consent") === "on";

  // ---------- Validation ----------
  const errors = {};
  if (values.fullName.length < 2) errors.fullName = "Please enter your full name.";
  if (!EMAIL_REGEX.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.phone && !PHONE.test(values.phone)) errors.phone = "Use digits only (6-20).";
  if (values.phoneCode && !phoneCodes.includes(values.phoneCode)) errors.phone = "Please choose a valid code.";
  if (!countries.includes(values.residence)) errors.residence = "Please select your country.";
  if (values.destination.length < 2) errors.destination = "Please enter your destination.";
  if (!visaCategories.includes(values.visaCategory)) errors.visaCategory = "Please choose a visa category.";
  if (values.travelDate && !parseUtcDate(values.travelDate)) errors.travelDate = "Please enter a valid date.";
  if (values.message.length < 10) errors.message = "Please write at least 10 characters.";
  if (!consent) errors.consent = "Please accept to continue.";

  if (Object.keys(errors).length > 0) {
    return { ok: false, message: "Please fix the highlighted fields.", errors, values };
  }

  // ---------- Rate limit ----------
  const ip = await getClientIp();
  if (limiter.isLimited(ip)) {
    return { ok: false, message: "Too many enquiries sent. Please wait 15 minutes before trying again.", errors: {}, values };
  }

  return { ok: true, message: "Thank you! Our team will reply within one business day." };
}

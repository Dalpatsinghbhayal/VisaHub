"use client";

/* Enquiry form.
   - Client Component only for useActionState (pending state + messages).
   - The real work and all checks happen in app/contact/actions.js (server).
   - Without JavaScript the form still submits (progressive enhancement). */

import { useActionState } from "react";
import { SendIcon } from "../common/Icons";
import { sendEnquiry } from "../../contact/actions";
import { countries, phoneCodes, visaCategories } from "./data";

const initialState = { ok: false, message: "", errors: {}, values: {} };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendEnquiry, initialState);
  const errors = state.errors ?? {};
  const v = state.values ?? {}; // values typed before an error (so nothing is lost)

  // Small helper: error text under a field (or nothing)
  const showError = (name) =>
    errors[name] ? (
      <span id={`${name}-error`} className="ct-error">{errors[name]}</span>
    ) : null;

  // aria props: mark the field invalid + link it to its error text
  const aria = (name) =>
    errors[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {};

  return (
    <form action={formAction} className="ct-form" noValidate={false}>
      {/* Honeypot: hidden from people, bots fill it. Checked on the server. */}
      <div className="ct-honeypot" aria-hidden="true">
        <label htmlFor="ct-website">Website</label>
        <input id="ct-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="ct-form-grid">
        <div className="ct-field">
          <label htmlFor="ct-name">Full Name *</label>
          <input id="ct-name" name="fullName" type="text" placeholder="Enter your full name"
            required minLength={2} maxLength={80} autoComplete="name"
            defaultValue={v.fullName} {...aria("fullName")} />
          {showError("fullName")}
        </div>

        <div className="ct-field">
          <label htmlFor="ct-email">Email Address *</label>
          <input id="ct-email" name="email" type="email" placeholder="Enter your email address"
            required maxLength={120} autoComplete="email"
            defaultValue={v.email} {...aria("email")} />
          {showError("email")}
        </div>

        <div className="ct-field">
          <label htmlFor="ct-phone">Phone Number</label>
          <div className="ct-phone-row">
            <select name="phoneCode" aria-label="Country code" defaultValue={v.phoneCode || phoneCodes[0]}>
              {phoneCodes.map((code) => (
                <option key={code}>{code}</option>
              ))}
            </select>
            <input id="ct-phone" name="phone" type="tel" placeholder="Enter your contact number"
              maxLength={20} pattern="[0-9 ()\-]{6,20}" autoComplete="tel-national"
              defaultValue={v.phone} {...aria("phone")} />
          </div>
          {showError("phone")}
        </div>

        <div className="ct-field">
          <label htmlFor="ct-residence">Country of Residence *</label>
          <select id="ct-residence" name="residence" required
            defaultValue={v.residence || ""} {...aria("residence")}>
            <option value="" disabled>Select your country</option>
            {countries.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          {showError("residence")}
        </div>

        <div className="ct-field">
          <label htmlFor="ct-destination">Destination Country *</label>
          <input id="ct-destination" name="destination" type="text"
            placeholder="Where are you planning to travel?" required maxLength={80}
            defaultValue={v.destination} {...aria("destination")} />
          {showError("destination")}
        </div>

        <div className="ct-field">
          <label htmlFor="ct-category">Visa Category</label>
          <select id="ct-category" name="visaCategory"
            defaultValue={v.visaCategory || visaCategories[0]} {...aria("visaCategory")}>
            {visaCategories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          {showError("visaCategory")}
        </div>

        <div className="ct-field">
          <label htmlFor="ct-date">Estimated Travel Date (Optional)</label>
          <input id="ct-date" name="travelDate" type="date"
            defaultValue={v.travelDate} {...aria("travelDate")} />
          {showError("travelDate")}
        </div>

        <div className="ct-field">
          <label htmlFor="ct-subject">Subject</label>
          <input id="ct-subject" name="subject" type="text"
            placeholder="Briefly describe your enquiry" maxLength={120}
            defaultValue={v.subject} />
        </div>

        <div className="ct-field ct-field-full">
          <label htmlFor="ct-message">Message *</label>
          <textarea id="ct-message" name="message" rows={5}
            placeholder="Tell us more about how we can assist you..."
            required minLength={10} maxLength={2000}
            defaultValue={v.message} {...aria("message")} />
          {showError("message")}
        </div>
      </div>

      <label className="ct-consent">
        <input type="checkbox" name="consent" required {...aria("consent")} />
        <span>I agree to the processing of my information for the purpose of responding to my enquiry.</span>
      </label>
      {showError("consent")}

      <button type="submit" className="ct-submit" disabled={pending}>
        {pending ? "Sending..." : "Submit Enquiry"}
        <SendIcon className="ct-icon-14" />
      </button>

      {/* role="status": screen readers read the result message */}
      <p role="status" className={state.message ? (state.ok ? "ct-success" : "ct-fail") : "ct-form-note"}>
        {state.message || "Our team will review your enquiry and respond using the contact details provided."}
      </p>
    </form>
  );
}

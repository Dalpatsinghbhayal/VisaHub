"use client";

/* Consultation request form.
   Client Component only for useActionState (pending + messages).
   All checks run on the server in app/book-consultation/actions.js.
   Without JavaScript the form still submits. */

import { useActionState } from "react";
import { ArrowIcon } from "../common/Icons";
import { requestConsultation } from "../../book-consultation/actions";
import { destinationOptions, focusOptions, formats, phoneCodes, residences, timeWindows } from "./data";

const initialState = { ok: false, message: "", errors: {}, values: {} };

export default function BookForm() {
  const [state, formAction, pending] = useActionState(requestConsultation, initialState);
  const errors = state.errors ?? {};
  const v = state.values ?? {}; // typed values come back after an error

  const showError = (name) =>
    errors[name] ? <span id={`bk-${name}-error`} className="bk-error">{errors[name]}</span> : null;
  const aria = (name) =>
    errors[name] ? { "aria-invalid": true, "aria-describedby": `bk-${name}-error` } : {};

  // Success: replace the form with a confirmation
  if (state.ok) {
    return (
      <p className="bk-success" role="status">
        {state.message}
      </p>
    );
  }

  return (
    <form action={formAction} className="bk-form">
      {/* Honeypot: hidden from people, bots fill it */}
      <div className="bk-honeypot" aria-hidden="true">
        <label htmlFor="bk-website">Website</label>
        <input id="bk-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* ---------- 01 Personal details ---------- */}
      <fieldset className="bk-fieldset">
        <legend className="bk-legend">
          <span className="bk-legend-dot" aria-hidden="true" />
          01. Personal Details
        </legend>
        <div className="bk-grid-2">
          <div className="bk-field">
            <label htmlFor="bk-name">Full Legal Name <span className="bk-req" aria-hidden="true">*</span></label>
            <input id="bk-name" name="fullName" type="text" placeholder="e.g. Eleanor Vance" required
              minLength={2} maxLength={80} autoComplete="name" defaultValue={v.fullName} {...aria("fullName")} />
            {showError("fullName")}
          </div>
          <div className="bk-field">
            <label htmlFor="bk-email">Email Address <span className="bk-req" aria-hidden="true">*</span></label>
            <input id="bk-email" name="email" type="email" placeholder="e.g. eleanor.vance@example.com" required
              maxLength={120} autoComplete="email" defaultValue={v.email} {...aria("email")} />
            {showError("email")}
          </div>
          <div className="bk-field">
            <label htmlFor="bk-phone">Phone Number <span className="bk-req" aria-hidden="true">*</span></label>
            <div className="bk-phone">
              <select name="phoneCode" aria-label="Country code" defaultValue={v.phoneCode || phoneCodes[0]}>
                {phoneCodes.map((c) => <option key={c}>{c}</option>)}
              </select>
              <input id="bk-phone" name="phone" type="tel" placeholder="7911 123456" required maxLength={20}
                pattern="[0-9 ()\-]{6,20}" autoComplete="tel-national" defaultValue={v.phone} {...aria("phone")} />
            </div>
            {showError("phone")}
          </div>
          <div className="bk-field">
            <label htmlFor="bk-residence">Country of Current Residence <span className="bk-req" aria-hidden="true">*</span></label>
            <select id="bk-residence" name="residence" required defaultValue={v.residence || ""} {...aria("residence")}>
              <option value="" disabled>Select country of residence</option>
              {residences.map((c) => <option key={c}>{c}</option>)}
            </select>
            {showError("residence")}
          </div>
        </div>
      </fieldset>

      {/* ---------- 02 Travel & consultation scope ---------- */}
      <fieldset className="bk-fieldset">
        <legend className="bk-legend">
          <span className="bk-legend-dot" aria-hidden="true" />
          02. Travel &amp; Consultation Scope
        </legend>
        <div className="bk-grid-2">
          <div className="bk-field">
            <label htmlFor="bk-focus">Consultation Focus <span className="bk-req" aria-hidden="true">*</span></label>
            <select id="bk-focus" name="focus" required defaultValue={v.focus || ""} {...aria("focus")}>
              <option value="" disabled>Select consultation stream</option>
              {focusOptions.map((f) => <option key={f}>{f}</option>)}
            </select>
            {showError("focus")}
          </div>
          <div className="bk-field">
            <label htmlFor="bk-destination">Intended Destination <span className="bk-req" aria-hidden="true">*</span></label>
            <select id="bk-destination" name="destination" required defaultValue={v.destination || ""} {...aria("destination")}>
              <option value="" disabled>Select primary destination</option>
              {destinationOptions.map((d) => <option key={d}>{d}</option>)}
            </select>
            {showError("destination")}
          </div>
        </div>

        {/* Format = 2 radio cards. The active style comes from CSS (:has(:checked)) */}
        <div className="bk-field">
          <span className="bk-label" id="bk-format-label">Preferred Consultation Format</span>
          <div className="bk-formats" role="radiogroup" aria-labelledby="bk-format-label">
            {formats.map((f) => (
              <label key={f.value} className="bk-format">
                <input type="radio" name="format" value={f.value} defaultChecked={(v.format || "video") === f.value} />
                <span>
                  <span className="bk-format-title">{f.title}</span>
                  <span className="bk-format-text">{f.text}</span>
                </span>
              </label>
            ))}
          </div>
          {showError("format")}
        </div>

        <div className="bk-grid-2">
          <div className="bk-field">
            <label htmlFor="bk-date">Preferred Date <span className="bk-req" aria-hidden="true">*</span></label>
            <input id="bk-date" name="date" type="date" required defaultValue={v.date} {...aria("date")} />
            {errors.date ? showError("date") : <span className="bk-help">Subject to consular specialist calendar availability</span>}
          </div>
          <div className="bk-field">
            <label htmlFor="bk-time">Preferred Time Window <span className="bk-req" aria-hidden="true">*</span></label>
            <select id="bk-time" name="timeWindow" required defaultValue={v.timeWindow || ""} {...aria("timeWindow")}>
              <option value="" disabled>Select slot window</option>
              {timeWindows.map((t) => <option key={t}>{t}</option>)}
            </select>
            {showError("timeWindow")}
          </div>
        </div>

        <div className="bk-field">
          <label htmlFor="bk-notes">Additional Briefing Notes &amp; Timeline</label>
          <textarea id="bk-notes" name="notes" rows={4} maxLength={1500}
            placeholder="Tell us briefly about your travel dates, departure deadline, or any specific visa complexities..."
            defaultValue={v.notes} />
        </div>
      </fieldset>

      <label className="bk-consent">
        <input type="checkbox" name="consent" required {...aria("consent")} />
        <span>
          I agree to the processing of my travel information and contact data for the
          purpose of coordinating this consular consultation and verifying jurisdiction
          prerequisites.
        </span>
      </label>
      {showError("consent")}

      {state.message && <p className="bk-alert" role="alert">{state.message}</p>}

      <button type="submit" className="bk-submit" disabled={pending}>
        {pending ? "Sending Request..." : "Request Consultation"}
        <ArrowIcon className="bk-icon-16" />
      </button>
      <p className="bk-submit-note">
        Your appointment request will be reviewed and confirmed using the contact
        details provided within 24 business hours.
      </p>
    </form>
  );
}

"use client";

/* Search form + results.
   Client Component for: pending state, messages, swapping the result.
   The lookup itself runs on the server (app/track/actions.js).
   Before the first search a clearly labelled demo record is shown. */

import { useActionState } from "react";
import Link from "next/link";
import { ArrowIcon, IdCardIcon, InfoIcon, LockIcon, MailIcon } from "../common/Icons";
import { trackApplication } from "../../track/actions";
import TrackResult from "./TrackResult";
import TrackJourney from "./TrackJourney";
import TrackDetails from "./TrackDetails";

const initialState = { status: "idle", errors: {}, record: null };

export default function TrackPanel({ demoRecord, defaultReference = "" }) {
  const [state, formAction, pending] = useActionState(trackApplication, initialState);
  const errors = state.errors ?? {};
  // What the user typed last time (React empties the form after each submit)
  const typed = state.values ?? {};

  // Which record to show under the form
  const record = state.status === "found" ? state.record : state.status === "idle" ? demoRecord : null;

  return (
    <>
      <section className="tr-search" aria-labelledby="tr-search-title">
        <div className="tr-container">
          <div className="tr-card tr-search-card">
            <p className="tr-eyebrow">Check Application Status</p>
            <h2 id="tr-search-title" className="tr-h2">Find Your Application</h2>
            <p className="tr-intro">
              Enter the unique reference code provided in your official dossier
              confirmation along with your registered contact details.
            </p>

            <form action={formAction} className="tr-form">
              <div className="tr-form-grid">
                <div className="tr-field">
                  <label htmlFor="tr-reference" className="tr-label">
                    Application Reference Number <span className="tr-required" aria-hidden="true">*</span>
                  </label>
                  <div className="tr-input-wrap">
                    <input id="tr-reference" name="reference" type="text" className="tr-input"
                      placeholder="THV-2026-8492" required maxLength={13}
                      pattern="[A-Za-z]{3}-[0-9]{4}-[0-9]{4}" title="Format: THV-YYYY-XXXX"
                      autoComplete="off" spellCheck={false} defaultValue={typed.reference ?? defaultReference}
                      aria-invalid={errors.reference ? true : undefined}
                      aria-describedby="tr-reference-hint" />
                    <IdCardIcon className="tr-icon-16 tr-input-icon" />
                  </div>
                  <p id="tr-reference-hint" className={errors.reference ? "tr-error" : "tr-hint"}>
                    {errors.reference ?? "Use the 11-digit alphanumeric code from your confirmation dispatch."}
                  </p>
                </div>

                <div className="tr-field">
                  <label htmlFor="tr-contact" className="tr-label">
                    Email Address or Registered Phone <span className="tr-required" aria-hidden="true">*</span>
                  </label>
                  <div className="tr-input-wrap">
                    <input id="tr-contact" name="contact" type="text" className="tr-input"
                      placeholder="a***.m***@executive.int" required maxLength={120}
                      autoComplete="email" inputMode="email" defaultValue={typed.contact}
                      aria-invalid={errors.contact ? true : undefined}
                      aria-describedby="tr-contact-hint" />
                    <MailIcon className="tr-icon-16 tr-input-icon" />
                  </div>
                  <p id="tr-contact-hint" className={errors.contact ? "tr-error" : "tr-hint"}>
                    {errors.contact ?? "Use the contact credential registered during biometric pre-clearance."}
                  </p>
                </div>
              </div>

              <p className="tr-secure">
                <span>
                  <LockIcon className="tr-icon-16" />
                  Protected by Consular 2-Factor Identity Protocol &amp; Secure Session Tokens
                </span>
                <span className="tr-secure-right">Encrypted SHA-256 Authentication</span>
              </p>

              <div className="tr-buttons">
                <button type="submit" className="tr-btn tr-btn-yellow" disabled={pending}>
                  {pending ? "Searching..." : "Track Application"}
                  <ArrowIcon className="tr-icon-12" />
                </button>
                <button type="reset" className="tr-btn tr-btn-grey">Clear Form</button>
              </div>

              <p className="tr-italic">
                Please enter your details carefully. Sensitive immigration and travel
                status information is strictly unsealed following authenticated
                consular credentials.
              </p>
            </form>

            {/* Messages (screen readers read them) */}
            <div aria-live="polite">
              {state.status === "not-found" && (
                <p className="tr-message tr-message-warn">
                  <InfoIcon className="tr-icon-16" />
                  <span>
                    No application matches these details. Check the reference format and
                    the contact you registered with, or <Link href="#cant-find">see what to do next</Link>.
                  </span>
                </p>
              )}
              {state.status === "limited" && (
                <p className="tr-message tr-message-error">
                  <InfoIcon className="tr-icon-16" />
                  Too many searches. Please wait 15 minutes and try again.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {record && (
        <section className="tr-results" aria-label="Application status">
          <div className="tr-container">
            <TrackResult record={record} verified={state.status === "found"} />
            <TrackJourney journey={record.journey} currentStep={record.currentStep} />
            <TrackDetails record={record} />
          </div>
        </section>
      )}
    </>
  );
}

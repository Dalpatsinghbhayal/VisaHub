"use client";

/* Forgot password form.
   Client Component for: email / SMS switch + pending state + messages.
   All real checks happen on the server in app/forgot-password/actions.js. */

import { useActionState, useState } from "react";
import Link from "next/link";
import { ArrowIcon, ArrowLeftIcon, AtIcon, ClockIcon, KeyIcon, PhoneIcon } from "../common/Icons";
import { requestPasswordReset } from "../../forgot-password/actions";

const initialState = { ok: false, message: "", error: "", identifier: "" };

export default function ForgotForm() {
  const [state, formAction, pending] = useActionState(requestPasswordReset, initialState);
  const [mode, setMode] = useState("email"); // "email" or "sms"
  const isSms = mode === "sms";

  return (
    <div className="auth-form-wrap auth-center">
      <span className="auth-mail-icon" aria-hidden="true">
        <KeyIcon className="auth-icon-22" />
      </span>
      <p className="auth-eyebrow">Step 4 of 5 • Account Recovery &amp; Security</p>
      <h2 className="auth-title">Forgot Your Password?</h2>
      <p className="auth-subtitle auth-verify-text auth-forgot-text">
        Enter your registered email address or mobile number and we&apos;ll
        dispatch instant password recovery instructions and a secure reset token.
      </p>

      {/* Success: same message whether the account exists or not */}
      {state.ok ? (
        <p className="auth-success auth-left-text" role="status">{state.message}</p>
      ) : (
        <>
          {state.message && <p className="auth-alert auth-left-text" role="alert">{state.message}</p>}

          <form action={formAction} className="auth-left-text auth-forgot-form">
            <div className="auth-field">
              <label htmlFor="forgot-id" className="auth-label">
                {isSms ? "Registered Mobile Number *" : "Registered Email Address or Mobile Number *"}
              </label>
              <div className="auth-input-wrap">
                {isSms ? (
                  <PhoneIcon className="auth-icon-16 auth-input-icon" />
                ) : (
                  <AtIcon className="auth-icon-16 auth-input-icon" />
                )}
                <input
                  id="forgot-id"
                  name="identifier"
                  type={isSms ? "tel" : "text"}
                  inputMode={isSms ? "tel" : "email"}
                  className="auth-input"
                  placeholder={isSms ? "+44 7900 123456" : "alexander.vance@vance-holdings.ch"}
                  required
                  maxLength={120}
                  autoComplete={isSms ? "tel" : "username"}
                  defaultValue={state.identifier}
                  aria-invalid={state.error ? true : undefined}
                  aria-describedby={state.error ? "forgot-error" : "forgot-info"}
                />
              </div>
              {state.error && <span id="forgot-error" className="auth-error">{state.error}</span>}
            </div>

            <p id="forgot-info" className="auth-info-box">
              <ClockIcon className="auth-icon-14" />
              {isSms
                ? "A one-time recovery code will be sent by SMS immediately. Valid for 15 minutes."
                : "A one-time cryptographic reset authorization link will be dispatched immediately. Valid for 15 minutes."}
            </p>

            <button type="submit" className="auth-submit" disabled={pending}>
              {pending ? "Sending..." : "Send Recovery Instructions"}
              <ArrowIcon className="auth-icon-14" />
            </button>
          </form>

          <p className="auth-other-way">
            Try another way?{" "}
            <button type="button" className="auth-text-btn" onClick={() => setMode(isSms ? "email" : "sms")}>
              {isSms ? "Recover via Email Address" : "Recover via Registered Mobile SMS"}
            </button>{" "}
            or{" "}
            {/* Security keys (passkeys) need the backend — the help desk helps until then */}
            <Link href="/contact" className="auth-text-btn">Use Security Key</Link>
          </p>
        </>
      )}

      <div className="auth-return-row">
        <Link href="/login" className="auth-return">
          <ArrowLeftIcon className="auth-icon-14" />
          Return to Sign In
        </Link>
      </div>

      <p className="auth-verify-foot">
        Consular TLS 1.3 • Anti-Tamper Security Hash • Encrypted Recovery Token
      </p>
    </div>
  );
}

"use client";

/* 6-digit code form.
   - Auto-advances to the next box after a digit
   - Backspace goes back, arrow keys move between boxes
   - Pasting "849201" fills all 6 boxes
   - 5-minute countdown, then "Resend" gets a fresh code
   All checks happen on the server in app/verify-email/actions.js. */

import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { ArrowIcon, ArrowLeftIcon, AtIcon, ClockIcon, MailIcon } from "../common/Icons";
import { resendCode, verifyEmail } from "../../verify-email/actions";

const LENGTH = 6;
const EXPIRES_IN = 5 * 60; // seconds

export default function VerifyForm({ email }) {
  const [state, formAction, pending] = useActionState(verifyEmail, { ok: false, message: "" });
  const [digits, setDigits] = useState(Array(LENGTH).fill(""));
  const [secondsLeft, setSecondsLeft] = useState(EXPIRES_IN);
  const [resendMessage, setResendMessage] = useState("");
  const [resending, startResend] = useTransition();
  const inputs = useRef([]);

  // Countdown: one tick per second until 0
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");
  const code = digits.join("");

  const focusBox = (i) => inputs.current[Math.max(0, Math.min(LENGTH - 1, i))]?.focus();

  function handleChange(i, value) {
    const digit = value.replace(/\D/g, "").slice(-1); // numbers only, last typed
    const next = [...digits];
    next[i] = digit;
    setDigits(next);
    if (digit) focusBox(i + 1);
  }

  function handleKeyDown(i, e) {
    if (e.key === "Backspace" && !digits[i]) focusBox(i - 1);
    if (e.key === "ArrowLeft") focusBox(i - 1);
    if (e.key === "ArrowRight") focusBox(i + 1);
  }

  function handlePaste(e) {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, LENGTH);
    if (!pasted) return;
    e.preventDefault();
    const next = Array(LENGTH).fill("");
    pasted.split("").forEach((d, i) => (next[i] = d));
    setDigits(next);
    focusBox(pasted.length);
  }

  function handleResend() {
    startResend(async () => {
      const result = await resendCode();
      setResendMessage(result.message);
      if (result.ok) {
        setSecondsLeft(EXPIRES_IN);
        setDigits(Array(LENGTH).fill(""));
        focusBox(0);
      }
    });
  }

  return (
    <div className="auth-form-wrap auth-center">
      <span className="auth-mail-icon" aria-hidden="true">
        <MailIcon className="auth-icon-22" />
      </span>
      <p className="auth-eyebrow">Step 3 of 5 • Consular Security Verification</p>
      <h2 className="auth-title">Verify Your Email Address</h2>
      <p className="auth-subtitle auth-verify-text">
        We&apos;ve dispatched a 6-digit cryptographic verification code to your
        registered email address:
      </p>

      {/* ---------- Email box ---------- */}
      <div className="auth-email-box">
        <span className="auth-email-icon">
          <AtIcon className="auth-icon-14" />
        </span>
        <span className="auth-email-info">
          <span className="auth-email-address">{email || "your registered email"}</span>
          <span className="auth-email-status">
            <span className="auth-status-dot" aria-hidden="true" />
            Verification Code Dispatched
          </span>
        </span>
        <Link href="/register" className="auth-small-link auth-change">Change Email</Link>
      </div>

      {state.message && <p className="auth-alert auth-left-text" role="alert">{state.message}</p>}

      <form action={formAction}>
        {/* The 6 boxes are only for typing; this hidden field is what gets sent */}
        <input type="hidden" name="code" value={code} />

        <fieldset className="auth-otp-fieldset">
          <legend className="auth-otp-head">
            <span className="auth-label">Enter 6-Digit Consular PIN</span>
            <span className="auth-mono-note">Auto-advancing</span>
          </legend>

          <div className="auth-otp">
            {digits.map((digit, i) => (
              <input
                key={i}
                ref={(el) => {
                  inputs.current[i] = el; // keep a reference to move focus
                }}
                type="text"
                inputMode="numeric"
                autoComplete={i === 0 ? "one-time-code" : "off"}
                maxLength={1}
                className="auth-otp-box"
                value={digit}
                aria-label={`Digit ${i + 1} of ${LENGTH}`}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                onPaste={handlePaste}
                onFocus={(e) => e.target.select()}
              />
            ))}
          </div>
        </fieldset>

        <div className="auth-otp-meta">
          <span className="auth-timer">
            <ClockIcon className="auth-icon-14" />
            {secondsLeft > 0 ? (
              <>
                Code expires in: <strong>{minutes}:{seconds}</strong>
              </>
            ) : (
              <strong>Code expired</strong>
            )}
          </span>
          <button type="button" className="auth-text-btn" onClick={handleResend} disabled={resending}>
            {resending ? "Sending..." : "Resend Verification Code"}
          </button>
        </div>
        {resendMessage && <p className="auth-resend-msg" role="status">{resendMessage}</p>}

        <button
          type="submit"
          className="auth-submit"
          disabled={pending || code.length < LENGTH || secondsLeft <= 0}
        >
          {pending ? "Verifying..." : "Verify Email & Continue"}
          <ArrowIcon className="auth-icon-14" />
        </button>
      </form>

      <Link href="/login" className="auth-return">
        <ArrowLeftIcon className="auth-icon-14" />
        Return to Sign In
      </Link>

      <p className="auth-verify-foot">
        Consular TLS 1.3 • Anti-Tamper Security Hash • Biometric Dossier Binding
      </p>
    </div>
  );
}

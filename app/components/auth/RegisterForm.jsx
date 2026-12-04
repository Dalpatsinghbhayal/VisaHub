"use client";

/* Register form.
   Client Component for: show/hide password, live strength bar,
   pending state + messages.
   All real checks happen on the server in app/register/actions.js. */

import { useActionState, useState } from "react";
import Link from "next/link";
import {
  ArrowIcon,
  AtIcon,
  EyeIcon,
  EyeOffIcon,
  KeyIcon,
  ShieldIcon,
  UserIcon,
} from "../common/Icons";
import { register } from "../../register/actions";
import { passwordRules, phoneCodes } from "./data";

const initialState = { ok: false, message: "", errors: {}, values: {} };
const strengthLabels = ["Too weak", "Weak password", "Fair password", "Good password", "Strong password"];

export default function RegisterForm() {
  const [state, formAction, pending] = useActionState(register, initialState);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const errors = state.errors ?? {};
  const v = state.values ?? {};

  // Strength = how many rules pass (0-4)
  const score = passwordRules.filter((rule) => rule.test(password)).length;

  // aria props: mark a field invalid + link it to its error text
  const aria = (name) =>
    errors[name] ? { "aria-invalid": true, "aria-describedby": `reg-${name}-error` } : {};

  const showError = (name) =>
    errors[name] ? (
      <span id={`reg-${name}-error`} className="auth-error">{errors[name]}</span>
    ) : null;

  // After a successful sign-up show a simple message instead of the form
  if (state.ok) {
    return (
      <div className="auth-form-wrap">
        <p className="auth-eyebrow">Consular Enrollment</p>
        <h2 className="auth-title">Check Your Email</h2>
        <p className="auth-success" role="status">{state.message}</p>
        {/* encodeURIComponent keeps the email safe inside the URL */}
        <Link
          href={`/verify-email?email=${encodeURIComponent(v.email ?? "")}`}
          className="auth-submit auth-submit-link"
        >
          Verify Email
          <ArrowIcon className="auth-icon-14" />
        </Link>
      </div>
    );
  }

  return (
    <div className="auth-form-wrap">
      <p className="auth-eyebrow">Consular Enrollment</p>
      <h2 className="auth-title">Create Your Account</h2>
      <p className="auth-subtitle auth-subtitle-sm">
        Register to begin your visa application and manage your journey with The Visa Hub.
      </p>

      {state.message && <p className="auth-alert" role="alert">{state.message}</p>}

      <form action={formAction} className="auth-form auth-form-tight">
        {/* ---------- Full name ---------- */}
        <div className="auth-field">
          <label htmlFor="reg-name" className="auth-label">Full Name</label>
          <div className="auth-input-wrap">
            <UserIcon className="auth-icon-16 auth-input-icon" />
            <input id="reg-name" name="fullName" type="text" className="auth-input"
              placeholder="Enter your full name" required minLength={2} maxLength={80}
              autoComplete="name" defaultValue={v.fullName} {...aria("fullName")} />
          </div>
          {showError("fullName")}
        </div>

        {/* ---------- Email ---------- */}
        <div className="auth-field">
          <label htmlFor="reg-email" className="auth-label">Email Address</label>
          <div className="auth-input-wrap">
            <AtIcon className="auth-icon-16 auth-input-icon" />
            <input id="reg-email" name="email" type="email" className="auth-input"
              placeholder="Enter your email address" required maxLength={120}
              autoComplete="email" defaultValue={v.email} {...aria("email")} />
          </div>
          {showError("email")}
        </div>

        {/* ---------- Mobile ---------- */}
        <div className="auth-field">
          <label htmlFor="reg-phone" className="auth-label">Mobile Number</label>
          <div className="auth-phone">
            <select name="phoneCode" aria-label="Country code" className="auth-phone-code"
              defaultValue={v.phoneCode || phoneCodes[0]}>
              {phoneCodes.map((code) => (
                <option key={code}>{code}</option>
              ))}
            </select>
            <input id="reg-phone" name="phone" type="tel" className="auth-input auth-input-plain"
              placeholder="7900 123456" maxLength={15} pattern="[0-9 ]{6,15}"
              inputMode="numeric" autoComplete="tel-national"
              defaultValue={v.phone} {...aria("phone")} />
          </div>
          {showError("phone")}
        </div>

        {/* ---------- Password + strength bar ---------- */}
        <div className="auth-field">
          <label htmlFor="reg-password" className="auth-label">Password</label>
          <div className="auth-input-wrap">
            <KeyIcon className="auth-icon-16 auth-input-icon" />
            <input id="reg-password" name="password" type={showPassword ? "text" : "password"}
              className="auth-input auth-input-pass" placeholder="Create a strong password"
              required minLength={8} maxLength={128} autoComplete="new-password"
              value={password} onChange={(e) => setPassword(e.target.value)}
              aria-describedby="reg-password-hint" {...aria("password")} />
            <button type="button" className="auth-eye" onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}>
              {showPassword ? <EyeOffIcon className="auth-icon-16" /> : <EyeIcon className="auth-icon-16" />}
            </button>
          </div>

          <div className="auth-strength-head">
            <span>Password strength:</span>
            {password && (
              <span className={`auth-strength-label auth-strength-${score}`}>{strengthLabels[score]}</span>
            )}
          </div>
          {/* 4 bars: one per rule that passes */}
          <div className={`auth-strength auth-strength-${score}`} aria-hidden="true">
            {passwordRules.map((rule, i) => (
              <span key={rule.label} className={i < score ? "auth-bar-on" : ""} />
            ))}
          </div>
          <p id="reg-password-hint" className="auth-hint">
            At least 8 characters with 1 uppercase letter, 1 number &amp; 1 special symbol
          </p>
          {showError("password")}
        </div>

        {/* ---------- Confirm password ---------- */}
        <div className="auth-field">
          <label htmlFor="reg-confirm" className="auth-label">Confirm Password</label>
          <div className="auth-input-wrap">
            <ShieldIcon className="auth-icon-16 auth-input-icon" />
            <input id="reg-confirm" name="confirmPassword" type={showConfirm ? "text" : "password"}
              className="auth-input auth-input-pass" placeholder="Re-enter your password"
              required minLength={8} maxLength={128} autoComplete="new-password"
              {...aria("confirmPassword")} />
            <button type="button" className="auth-eye" onClick={() => setShowConfirm((s) => !s)}
              aria-label={showConfirm ? "Hide password" : "Show password"} aria-pressed={showConfirm}>
              {showConfirm ? <EyeOffIcon className="auth-icon-16" /> : <EyeIcon className="auth-icon-16" />}
            </button>
          </div>
          {showError("confirmPassword")}
        </div>

        <label className="auth-remember">
          <input type="checkbox" name="terms" required {...aria("terms")} />
          <span>
            I agree to the <Link href="/terms" className="auth-inline-link">Terms &amp; Conditions</Link> and{" "}
            <Link href="/privacy" className="auth-inline-link">Privacy Policy</Link>.
          </span>
        </label>
        {showError("terms")}

        <button type="submit" className="auth-submit" disabled={pending}>
          {pending ? "Creating Account..." : "Create Account"}
          <ArrowIcon className="auth-icon-14" />
        </button>
      </form>

      <p className="auth-switch auth-switch-tight">
        Already have an account? <Link href="/login">Sign In</Link>
      </p>
    </div>
  );
}

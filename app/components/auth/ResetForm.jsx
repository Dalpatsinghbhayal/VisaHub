"use client";

/* Reset password form.
   Client Component for: show/hide, live strength bar, rule checklist,
   "Passwords match" hint, pending state + messages.
   All real checks happen on the server in app/reset-password/actions.js. */

import { useActionState, useState } from "react";
import Link from "next/link";
import { ArrowIcon, ArrowLeftIcon, CheckIcon, EyeIcon, EyeOffIcon, KeyIcon, ShieldIcon } from "../common/Icons";
import { resetPassword } from "../../reset-password/actions";
import { passwordRules } from "./data";

const strengthLabels = ["Too Weak", "Weak Password", "Fair Password", "Good Password", "Strong Password"];

export default function ResetForm({ token }) {
  const [state, formAction, pending] = useActionState(resetPassword, { ok: false, message: "", errors: {} });
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const errors = state.errors ?? {};

  const score = passwordRules.filter((rule) => rule.test(password)).length;
  const matches = confirm.length > 0 && confirm === password;

  // The 3 lines shown under the strength bar
  const checklist = [
    { label: "At least 8 characters", ok: password.length >= 8 },
    { label: "Upper and lower case letters", ok: /[A-Z]/.test(password) && /[a-z]/.test(password) },
    { label: "At least one number & symbol", ok: /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password) },
  ];

  return (
    <div className="auth-form-wrap auth-center">
      <span className="auth-mail-icon" aria-hidden="true">
        <ShieldIcon className="auth-icon-22" />
      </span>
      <p className="auth-eyebrow">Step 5 of 5 • Credential Update &amp; Security</p>
      <h2 className="auth-title">Reset Your Password</h2>
      <p className="auth-subtitle auth-verify-text auth-reset-text">
        Choose a strong, unique password to secure your consular profile and
        access your visa application dossier.
      </p>

      {/* Token status (only part of the token is shown) */}
      <p className="auth-token">
        <span className="auth-status-dot" aria-hidden="true" />
        Verified Token: <strong>{token.length > 16 ? `${token.slice(0, 12)}…` : token}</strong>
        <span className="auth-token-badge">Valid</span>
      </p>

      {state.message && <p className="auth-alert auth-left-text" role="alert">{state.message}</p>}

      <form action={formAction} className="auth-left-text auth-reset-form">
        <input type="hidden" name="token" value={token} />

        {/* ---------- New password ---------- */}
        <div className="auth-field">
          <label htmlFor="reset-password" className="auth-label">New Password *</label>
          <div className="auth-input-wrap">
            <KeyIcon className="auth-icon-16 auth-input-icon" />
            <input id="reset-password" name="password" type={showPassword ? "text" : "password"}
              className="auth-input auth-input-pass" placeholder="Create a new password"
              required minLength={8} maxLength={128} autoComplete="new-password"
              value={password} onChange={(e) => setPassword(e.target.value)}
              aria-invalid={errors.password ? true : undefined}
              aria-describedby="reset-rules" />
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
          <div className={`auth-strength auth-strength-${score}`} aria-hidden="true">
            {passwordRules.map((rule, i) => (
              <span key={rule.label} className={i < score ? "auth-bar-on" : ""} />
            ))}
          </div>

          <ul id="reset-rules" className="auth-rules">
            {checklist.map((item) => (
              <li key={item.label} className={item.ok ? "auth-rule-ok" : ""}>
                <CheckIcon className="auth-icon-12" />
                {item.label}
                <span className="auth-sr-only">{item.ok ? " (done)" : " (missing)"}</span>
              </li>
            ))}
          </ul>
          {errors.password && <span className="auth-error">{errors.password}</span>}
        </div>

        {/* ---------- Confirm ---------- */}
        <div className="auth-field">
          <div className="auth-label-row">
            <label htmlFor="reset-confirm" className="auth-label">Confirm New Password *</label>
            {matches && (
              <span className="auth-match" role="status">
                <CheckIcon className="auth-icon-12" />
                Passwords match
              </span>
            )}
          </div>
          <div className="auth-input-wrap">
            <KeyIcon className="auth-icon-16 auth-input-icon" />
            <input id="reset-confirm" name="confirmPassword" type={showConfirm ? "text" : "password"}
              className="auth-input auth-input-pass" placeholder="Re-enter the new password"
              required minLength={8} maxLength={128} autoComplete="new-password"
              value={confirm} onChange={(e) => setConfirm(e.target.value)}
              aria-invalid={errors.confirmPassword ? true : undefined} />
            <button type="button" className="auth-eye" onClick={() => setShowConfirm((s) => !s)}
              aria-label={showConfirm ? "Hide password" : "Show password"} aria-pressed={showConfirm}>
              {showConfirm ? <EyeOffIcon className="auth-icon-16" /> : <EyeIcon className="auth-icon-16" />}
            </button>
          </div>
          {errors.confirmPassword && <span className="auth-error">{errors.confirmPassword}</span>}
        </div>

        <label className="auth-remember">
          <input type="checkbox" name="signOutOthers" defaultChecked />
          Sign out of all other active browser sessions and devices
        </label>

        <button type="submit" className="auth-submit" disabled={pending}>
          {pending ? "Updating..." : "Update Password & Sign In"}
          <ArrowIcon className="auth-icon-14" />
        </button>
      </form>

      <div className="auth-return-row">
        <Link href="/login" className="auth-return">
          <ArrowLeftIcon className="auth-icon-14" />
          Return to Sign In
        </Link>
      </div>

      <p className="auth-verify-foot">
        Consular TLS 1.3 • Anti-Tamper Security Hash • Encrypted Credential Vault
      </p>
    </div>
  );
}

"use client";

/* Login form.
   Client Component for: show/hide password + pending state + messages.
   All real checks happen on the server in app/login/actions.js. */

import { useActionState, useState } from "react";
import Link from "next/link";
import {
  AppleIcon,
  ArrowIcon,
  AtIcon,
  EyeIcon,
  EyeOffIcon,
  GoogleIcon,
  KeyIcon,
} from "../common/Icons";
import { login } from "../../login/actions";

const initialState = { ok: false, message: "", errors: {}, email: "" };

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState);
  const [showPassword, setShowPassword] = useState(false);
  const [ssoNotice, setSsoNotice] = useState("");
  const errors = state.errors ?? {};

  return (
    <div className="auth-form-wrap">
      <h2 className="auth-title">Welcome Back</h2>
      <p className="auth-subtitle">Sign in to continue your visa application journey.</p>

      {/* General error (wrong password, too many tries) */}
      {state.message && (
        <p className="auth-alert" role="alert">{state.message}</p>
      )}

      <form action={formAction} className="auth-form">
        {/* ---------- Email ---------- */}
        <div className="auth-field">
          <label htmlFor="login-email" className="auth-label">Registered Email Address</label>
          <div className="auth-input-wrap">
            <AtIcon className="auth-icon-16 auth-input-icon" />
            <input
              id="login-email"
              name="email"
              type="email"
              className="auth-input"
              placeholder="alexander.vance@vance-holdings.ch"
              required
              maxLength={120}
              autoComplete="username"
              defaultValue={state.email}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? "login-email-error" : undefined}
            />
          </div>
          {errors.email && <span id="login-email-error" className="auth-error">{errors.email}</span>}
        </div>

        {/* ---------- Password ---------- */}
        <div className="auth-field">
          <div className="auth-label-row">
            <label htmlFor="login-password" className="auth-label">Password</label>
            <Link href="/forgot-password" className="auth-small-link">Forgot Password?</Link>
          </div>
          <div className="auth-input-wrap">
            <KeyIcon className="auth-icon-16 auth-input-icon" />
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              className="auth-input auth-input-pass"
              placeholder="Enter your password"
              required
              minLength={8}
              maxLength={128}
              autoComplete="current-password"
              aria-invalid={errors.password ? true : undefined}
              aria-describedby={errors.password ? "login-password-error" : undefined}
            />
            <button
              type="button"
              className="auth-eye"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
            >
              {showPassword ? <EyeOffIcon className="auth-icon-16" /> : <EyeIcon className="auth-icon-16" />}
            </button>
          </div>
          {errors.password && <span id="login-password-error" className="auth-error">{errors.password}</span>}
        </div>

        <label className="auth-remember">
          <input type="checkbox" name="remember" defaultChecked />
          Remember this workstation for 30 days
        </label>

        <button type="submit" className="auth-submit" disabled={pending}>
          {pending ? "Signing In..." : "Sign In"}
          <ArrowIcon className="auth-icon-14" />
        </button>
      </form>

      <p className="auth-divider"><span>Or Authenticate With</span></p>

      {/* Social login: wire to OAuth provider when configured */}
      <div className="auth-sso">
        <button
          type="button"
          className="auth-sso-btn"
          onClick={() =>
            setSsoNotice("Google SSO is disabled in demo mode. Please sign in with your registered email and password.")
          }
        >
          <GoogleIcon className="auth-icon-16" />
          Google SSO
        </button>
        <button
          type="button"
          className="auth-sso-btn"
          onClick={() =>
            setSsoNotice("Apple ID sign-in is disabled in demo mode. Please sign in with your registered email and password.")
          }
        >
          <AppleIcon className="auth-icon-16" />
          Apple ID
        </button>
      </div>
      {ssoNotice && (
        <p className="auth-sso-note" role="status">
          {ssoNotice}
        </p>
      )}

      <p className="auth-switch">
        Don&apos;t have an application dossier yet?{" "}
        <Link href="/register">Create an Account</Link>
      </p>
    </div>
  );
}

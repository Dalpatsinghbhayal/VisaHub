import Link from "next/link";
import { ArrowIcon, ArrowLeftIcon, ClockIcon } from "../common/Icons";

// Shown when the reset link is missing, wrong or expired
export default function ResetInvalid() {
  return (
    <div className="auth-form-wrap auth-center">
      <span className="auth-mail-icon auth-mail-icon-warn" aria-hidden="true">
        <ClockIcon className="auth-icon-22" />
      </span>
      <p className="auth-eyebrow">Step 5 of 5 • Credential Update &amp; Security</p>
      <h2 className="auth-title">Link Expired</h2>
      <p className="auth-subtitle auth-verify-text">
        This password reset link is invalid or has expired. Reset links are
        valid for 15 minutes and can be used only once.
      </p>
      <Link href="/forgot-password" className="auth-submit auth-submit-link">
        Request a New Link
        <ArrowIcon className="auth-icon-14" />
      </Link>
      <div className="auth-return-row">
        <Link href="/login" className="auth-return">
          <ArrowLeftIcon className="auth-icon-14" />
          Return to Sign In
        </Link>
      </div>
    </div>
  );
}

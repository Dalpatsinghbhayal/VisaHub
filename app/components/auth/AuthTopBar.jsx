import Link from "next/link";
import { ArrowLeftIcon, ShieldIcon } from "../common/Icons";

// Thin dark bar at the top of every auth page
export default function AuthTopBar() {
  return (
    <header className="auth-topbar">
      <div className="auth-topbar-left">
        <Link href="/" className="auth-back">
          <ArrowLeftIcon className="auth-icon-14" />
          Back to Website
        </Link>
        <span className="auth-gateway">
          <span className="auth-live-dot" aria-hidden="true" />
          Official Visa Hub Consular Gateway
        </span>
      </div>
      <span className="auth-tls">
        <ShieldIcon className="auth-icon-12" />
        TLS 1.3 / ISO 27001 Encrypted
      </span>
    </header>
  );
}

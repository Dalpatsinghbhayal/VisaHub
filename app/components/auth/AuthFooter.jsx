import Link from "next/link";

// Small footer for auth pages (the big site footer is hidden here)
export default function AuthFooter() {
  return (
    <footer className="auth-footer">
      <p>© 2026 The Visa Hub Inc. All rights reserved. Consular Gateway Accreditation v4.8.</p>
      <nav aria-label="Legal">
        <Link href="/terms">Terms of Service</Link>
        <Link href="/privacy">Consular Privacy</Link>
        <Link href="/contact">24/7 Diplomatic Help Desk</Link>
      </nav>
    </footer>
  );
}

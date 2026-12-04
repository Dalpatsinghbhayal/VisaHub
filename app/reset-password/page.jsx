import { Suspense } from "react";
import "../styles/auth.css";
import AuthTopBar from "../components/auth/AuthTopBar";
import AuthShowcase from "../components/auth/AuthShowcase";
import ResetForm from "../components/auth/ResetForm";
import ResetInvalid from "../components/auth/ResetInvalid";
import AuthFooter from "../components/auth/AuthFooter";
import { resetFeatures } from "../components/auth/data";
import { isResetTokenValid } from "./token";

// SEO: this page should not appear in Google results
export const metadata = {
  title: "Reset Password",
  description: "Choose a new password for your Visa Hub account.",
  robots: { index: false, follow: false },
};

/* Reads ?token=... from the URL (from the reset email link).
   The token is checked on the SERVER before the form is shown. */
async function ResetPanel({ searchParams }) {
  const { token } = await searchParams;
  if (!isResetTokenValid(token)) return <ResetInvalid />;
  return <ResetForm token={token} />;
}

// URL: /reset-password?token=...  (public page — listed in PUBLIC_PAGES in proxy.js)
export default function ResetPasswordPage({ searchParams }) {
  return (
    <div className="auth-page">
      <AuthTopBar />

      <main className="auth-main">
        <div className="auth-card">
          <AuthShowcase
            title="Your Next Journey"
            highlight="Starts Here."
            text="Update your consular account credentials securely to resume your official visa application and dossier management."
            items={resetFeatures}
          />
          <div className="auth-panel">
            {/* Suspense: reading the URL happens at request time */}
            <Suspense fallback={null}>
              <ResetPanel searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </main>

      <AuthFooter />
    </div>
  );
}

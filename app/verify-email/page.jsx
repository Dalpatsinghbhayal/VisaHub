import { Suspense } from "react";
import "../styles/auth.css";
import AuthTopBar from "../components/auth/AuthTopBar";
import AuthShowcase from "../components/auth/AuthShowcase";
import VerifyForm from "../components/auth/VerifyForm";
import AuthFooter from "../components/auth/AuthFooter";

// SEO: this page should not appear in Google results
export const metadata = {
  title: "Verify Email",
  description: "Verify your Visa Hub email address.",
  robots: { index: false, follow: false },
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* Reads ?email=... from the URL (sent by the register page).
   Only a valid-looking email is shown; anything else is ignored.
   React escapes the text, so it cannot inject HTML.
   REAL APP: take the email from the signed-in session instead. */
async function VerifyPanel({ searchParams }) {
  const { email } = await searchParams;
  const safeEmail = typeof email === "string" && email.length <= 120 && EMAIL.test(email) ? email : "";
  return <VerifyForm email={safeEmail} />;
}

// URL: /verify-email  (public page — listed in PUBLIC_PAGES in proxy.js)
export default function VerifyEmailPage({ searchParams }) {
  return (
    <div className="auth-page">
      <AuthTopBar />

      <main className="auth-main">
        <div className="auth-card">
          <AuthShowcase
            title="Your Next Journey"
            highlight="Starts Here."
            text="Verify your email address to secure your consular profile and access your official visa application dossier."
          />
          <div className="auth-panel">
            {/* Suspense: reading the URL happens at request time */}
            <Suspense fallback={<VerifyForm email="" />}>
              <VerifyPanel searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </main>

      <AuthFooter />
    </div>
  );
}

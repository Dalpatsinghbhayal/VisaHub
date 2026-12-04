import "../styles/auth.css";
import AuthTopBar from "../components/auth/AuthTopBar";
import AuthShowcase from "../components/auth/AuthShowcase";
import ForgotForm from "../components/auth/ForgotForm";
import AuthFooter from "../components/auth/AuthFooter";
import { recoveryFeatures } from "../components/auth/data";

// SEO: this page should not appear in Google results
export const metadata = {
  title: "Forgot Password",
  description: "Recover access to your Visa Hub account.",
  robots: { index: false, follow: false },
};

// URL: /forgot-password  (public page — listed in PUBLIC_PAGES in proxy.js)
export default function ForgotPasswordPage() {
  return (
    <div className="auth-page">
      <AuthTopBar />

      <main className="auth-main">
        <div className="auth-card">
          <AuthShowcase
            title="Your Next Journey"
            highlight="Starts Here."
            text="Recover your consular account credentials securely to resume your official visa application and dossier management without disruption."
            items={recoveryFeatures}
          />
          <div className="auth-panel">
            <ForgotForm />
          </div>
        </div>
      </main>

      <AuthFooter />
    </div>
  );
}

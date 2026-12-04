import "../styles/auth.css";
import AuthTopBar from "../components/auth/AuthTopBar";
import AuthShowcase from "../components/auth/AuthShowcase";
import LoginForm from "../components/auth/LoginForm";
import AuthFooter from "../components/auth/AuthFooter";

// SEO: login pages should not appear in Google results
export const metadata = {
  title: "Sign In",
  description: "Sign in to your Visa Hub account.",
  robots: { index: false, follow: false },
};

// URL: /login
// The site Navbar/Footer are hidden here by <HideOnAuth> in the root layout.
export default function LoginPage() {
  return (
    <div className="auth-page">
      <AuthTopBar />

      <main className="auth-main">
        <div className="auth-card">
          <AuthShowcase
            title="Your Next Journey"
            highlight="Starts Here."
            text="Sign in to access your secure visa dossier, upload consular paperwork, and track diplomatic clearances seamlessly."
          />
          <div className="auth-panel">
            <LoginForm />
          </div>
        </div>
      </main>

      <AuthFooter />
    </div>
  );
}

import "../styles/auth.css";
import AuthTopBar from "../components/auth/AuthTopBar";
import AuthShowcase from "../components/auth/AuthShowcase";
import RegisterForm from "../components/auth/RegisterForm";
import AuthFooter from "../components/auth/AuthFooter";

// SEO: sign-up pages should not appear in Google results
export const metadata = {
  title: "Create Account",
  description: "Create your Visa Hub account.",
  robots: { index: false, follow: false },
};

// URL: /register  (public page — listed in PUBLIC_PAGES in proxy.js)
export default function RegisterPage() {
  return (
    <div className="auth-page">
      <AuthTopBar />

      <main className="auth-main">
        <div className="auth-card">
          <AuthShowcase
            title="Your Next Journey"
            highlight="Starts Here."
            text="Register your account to begin your visa application and manage your journey with The Visa Hub."
          />
          <div className="auth-panel">
            <RegisterForm />
          </div>
        </div>
      </main>

      <AuthFooter />
    </div>
  );
}

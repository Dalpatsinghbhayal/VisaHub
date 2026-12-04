import { Suspense } from "react";
import "../styles/cookies.css";
import CkHero from "../components/cookies/CkHero";
import CookieManager from "../components/cookies/CookieManager";
import SavedCookieManager from "../components/cookies/SavedCookieManager";
import CkPurposes from "../components/cookies/CkPurposes";
import CkMore from "../components/cookies/CkMore";

// SEO: title and description for this page
export const metadata = {
  title: "Cookie Preferences",
  description:
    "Choose which optional cookies The Visa Hub may use: functional, analytics and marketing. Necessary cookies keep the site secure.",
};

// URL: /cookies  (linked from the Footer "Cookie Preferences")
// The saved choice is read from the cookie inside <Suspense>;
// the fallback shows the default (all optional cookies off).
export default function CookiesPage() {
  return (
    <main className="ck-page">
      <CkHero />
      <Suspense fallback={<CookieManager saved={null} />}>
        <SavedCookieManager />
      </Suspense>
      <CkPurposes />
      <CkMore />
    </main>
  );
}

import "../styles/apply.css";
import ApplyHero from "../components/apply/ApplyHero";
import ApplyWizard from "../components/apply/ApplyWizard";
import ApplyHelp from "../components/apply/ApplyHelp";
import ApplyPromo from "../components/apply/ApplyPromo";
import ApplyFaq from "../components/apply/ApplyFaq";
import ApplyCta from "../components/apply/ApplyCta";

// SEO: personal application page — keep it out of Google
export const metadata = {
  title: "Apply for Visa",
  description: "Start your visa application with The Visa Hub.",
  robots: { index: false, follow: false },
};

// URL: /apply  (Navbar "Apply for Visa" button)
// ApplyWizard is the only Client Component. ApplyHelp + ApplyPromo are
// Server Components passed into it as props, so they send no extra JavaScript.
export default function ApplyPage() {
  return (
    <main className="ap-page">
      <ApplyHero />
      <div className="ap-container ap-card-wrap">
        <ApplyWizard helpSlot={<ApplyHelp />} promoSlot={<ApplyPromo />} />
      </div>
      <ApplyFaq />
      <ApplyCta />
    </main>
  );
}

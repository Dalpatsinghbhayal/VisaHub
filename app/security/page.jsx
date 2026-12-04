import "../styles/security.css";
import ScHero from "../components/security/ScHero";
import ScCommitment from "../components/security/ScCommitment";
import ScUsage from "../components/security/ScUsage";
import ScPrinciples from "../components/security/ScPrinciples";
import ScClarity from "../components/security/ScClarity";
import ScGuidance from "../components/security/ScGuidance";
import ScNotice from "../components/security/ScNotice";
import ScPolicies from "../components/security/ScPolicies";
import ScQuestion from "../components/security/ScQuestion";
import ScCta from "../components/security/ScCta";

// SEO: title and description for this page
export const metadata = {
  title: "Security & Compliance",
  description:
    "How The Visa Hub protects your information: responsible data handling, limited access, transparent communication and clear visa guidance.",
};

// URL: /security  (linked from the Footer "Security & Compliance")
// Fully server-rendered: no Client Components on this page.
export default function SecurityPage() {
  return (
    <main className="sc-page">
      <ScHero />
      <ScCommitment />
      <ScUsage />
      <ScPrinciples />
      <ScClarity />
      <ScGuidance />
      <ScNotice />
      <ScPolicies />
      <ScQuestion />
      <ScCta />
    </main>
  );
}

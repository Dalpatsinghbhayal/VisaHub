import "../styles/terms.css";
import TsHero from "../components/terms/TsHero";
import TsToc from "../components/terms/TsToc";
import TsRelated from "../components/terms/TsRelated";
import TsHelp from "../components/terms/TsHelp";
import T01Intro from "../components/terms/sections/T01Intro";
import T02Scope from "../components/terms/sections/T02Scope";
import T03Website from "../components/terms/sections/T03Website";
import T04Responsibilities from "../components/terms/sections/T04Responsibilities";
import T05NonGuarantee from "../components/terms/sections/T05NonGuarantee";
import T06Fees from "../components/terms/sections/T06Fees";
import T07Processing from "../components/terms/sections/T07Processing";
import T08Refunds from "../components/terms/sections/T08Refunds";
import T09IP from "../components/terms/sections/T09IP";
import T10ThirdParty from "../components/terms/sections/T10ThirdParty";
import T11Liability from "../components/terms/sections/T11Liability";
import T12Privacy from "../components/terms/sections/T12Privacy";
import T13Changes from "../components/terms/sections/T13Changes";
import T14Law from "../components/terms/sections/T14Law";
import T15Contact from "../components/terms/sections/T15Contact";

// SEO: title and description for this page
export const metadata = {
  title: "Terms of Service",
  description:
    "The conditions for using The Visa Hub website, advisory consultations, document auditing tools and consular facilitation services.",
};

// URL: /terms  (linked from the Footer "Terms of Service")
// Only TsToc (left menu) is a Client Component.
export default function TermsPage() {
  return (
    <main className="ts-page">
      <TsHero />

      <div className="ts-main">
        <div className="ts-container ts-layout">
          <TsToc />

          <div className="ts-content">
            <T01Intro />
            <T02Scope />
            <T03Website />
            <T04Responsibilities />
            <T05NonGuarantee />
            <T06Fees />
            <T07Processing />
            <T08Refunds />
            <T09IP />
            <T10ThirdParty />
            <T11Liability />
            <T12Privacy />
            <T13Changes />
            <T14Law />
            <T15Contact />
          </div>
        </div>
      </div>

      <TsRelated />
      <TsHelp />
    </main>
  );
}

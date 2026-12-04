import "../styles/privacy.css";
import PpHero from "../components/privacy/PpHero";
import PpToc from "../components/privacy/PpToc";
import PpRelated from "../components/privacy/PpRelated";
import S01Intro from "../components/privacy/sections/S01Intro";
import S02Collect from "../components/privacy/sections/S02Collect";
import S03Use from "../components/privacy/sections/S03Use";
import S04Cookies from "../components/privacy/sections/S04Cookies";
import S05Sharing from "../components/privacy/sections/S05Sharing";
import S06Security from "../components/privacy/sections/S06Security";
import S07Retention from "../components/privacy/sections/S07Retention";
import S08Rights from "../components/privacy/sections/S08Rights";
import S09ThirdParty from "../components/privacy/sections/S09ThirdParty";
import S10Transfers from "../components/privacy/sections/S10Transfers";
import S11Children from "../components/privacy/sections/S11Children";
import S12Changes from "../components/privacy/sections/S12Changes";
import S13Contact from "../components/privacy/sections/S13Contact";

// SEO: title and description for this page
export const metadata = {
  title: "Privacy Policy",
  description:
    "How The Visa Hub collects, uses, shares, stores and protects your personal information, and how to exercise your privacy rights.",
};

// URL: /privacy  (linked from the Footer "Privacy Policy")
// Only PpToc (left menu) is a Client Component.
export default function PrivacyPage() {
  return (
    <main className="pp-page">
      <PpHero />

      <div className="pp-main">
        <div className="pp-container pp-layout">
          <PpToc />

          <div className="pp-content">
            <S01Intro />
            <S02Collect />
            <S03Use />
            <S04Cookies />
            <S05Sharing />
            <S06Security />
            <S07Retention />
            <S08Rights />
            <S09ThirdParty />
            <S10Transfers />
            <S11Children />
            <S12Changes />
            <S13Contact />
            <PpRelated />
          </div>
        </div>
      </div>
    </main>
  );
}

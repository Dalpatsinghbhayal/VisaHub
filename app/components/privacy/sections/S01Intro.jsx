import PpSection from "../PpSection";

export default function S01Intro() {
  return (
    <PpSection id="introduction" number={1} title="Introduction">
      <p className="pp-lead">
        This Privacy Policy establishes the foundational terms and operational practices under
        which <strong className="pp-navy">The Visa Hub International Consular Services Ltd.</strong>{" "}
        (&ldquo;The Visa Hub&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;),
        operating the international travel authority platform at{" "}
        <a href="https://thevisahub.com" className="pp-link">https://thevisahub.com</a>, handles
        personal information.
      </p>
      <p className="pp-lead">
        In the delivery of sovereign entry advisory, consular pre-assessment, document validation,
        and diplomatic application facilitation across over 70 worldwide jurisdictions, we
        necessarily handle sensitive identity records. This policy applies whenever you visit our
        web portal, utilize our preliminary visa eligibility assessment engines, submit travel
        consultations, or formally engage our mobility experts.
      </p>
      <div className="pp-box">
        <p className="pp-small">
          <strong>Jurisdictional Status:</strong> The Visa Hub acts as an independent consular
          mobility facilitation authority. We are not a direct diplomatic mission, sovereign
          embassy, or consular agency of any sovereign government. We process client data solely
          to advise, prepare, and verify compliant submission materials on your behalf.
        </p>
      </div>
    </PpSection>
  );
}

import TsSection from "../TsSection";

export default function T01Intro() {
  return (
    <TsSection id="introduction" number={1} title="Introduction">
      <p className="ts-p">
        These Terms of Service (the <em className="ts-em">&ldquo;Terms&rdquo;</em>) constitute an
        official, legally enforceable agreement between you (the{" "}
        <em className="ts-em">&ldquo;Client,&rdquo; &ldquo;Applicant,&rdquo; &ldquo;User,&rdquo;</em> or{" "}
        <em className="ts-em">&ldquo;You&rdquo;</em>) and{" "}
        <strong>The Visa Hub International Consular Services Ltd.</strong> (
        <em className="ts-em">&ldquo;The Visa Hub,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo;</em> or{" "}
        <em className="ts-em">&ldquo;our&rdquo;</em>).
      </p>
      <p className="ts-p">
        These Terms govern your general access to, interaction with, and transactions carried out
        through <a href="https://thevisahub.com" className="ts-link">thevisahub.com</a>, its
        associated subdomains, web applications, appointment booking gateways, customer support
        lines, and all related consular auditing, concierge, and travel document advisory services.
      </p>
      <p className="ts-p">
        By accessing our systems, submitting passport or biographical files, or retaining our
        consular advisors, you affirmatively warrant that you are at least 18 years of age, possess
        the legal capacity to enter into binding statutory commitments, and irrevocably agree to
        comply with all provisions contained herein.
      </p>
    </TsSection>
  );
}

import Link from "next/link";

// Dark navy CTA (centered)
export default function HelpCta() {
  return (
    <section className="hc-cta" aria-labelledby="hc-cta-title">
      <div className="hc-container hc-cta-inner">
        <h2 id="hc-cta-title" className="hc-cta-title">
          Your Next Journey Starts with the Right Guidance.
        </h2>
        <p className="hc-cta-text">
          Explore destinations, understand your visa requirements, and take the next step
          towards your international journey with unyielding peace of mind.
        </p>
        <div className="hc-buttons hc-cta-buttons">
          <Link href="/apply" className="hc-btn hc-btn-yellow hc-btn-tall">Apply for Visa</Link>
          <Link href="/destinations" className="hc-btn hc-btn-dark hc-btn-tall">Explore Destinations</Link>
        </div>
        <p className="hc-cta-small">
          Trusted by over 120,000 international travelers • 70+ sovereign jurisdictions supported
        </p>
      </div>
    </section>
  );
}

import Link from "next/link";

// "Need Assistance Before You Apply?" band
export default function ApplyCta() {
  return (
    <section className="ap-cta" aria-labelledby="ap-cta-title">
      <div className="ap-container ap-cta-inner">
        <div>
          <p className="ap-eyebrow ap-eyebrow-navy">Direct Advisor Support</p>
          <h2 id="ap-cta-title" className="ap-h2">Need Assistance Before You Apply?</h2>
          <p className="ap-cta-text">
            Speak with our accredited consular officers to evaluate your eligibility,
            documents, or interview readiness before initiating your dossier.
          </p>
        </div>
        <div className="ap-cta-buttons">
          <Link href="/contact" className="ap-btn ap-btn-navy">Book a Consultation</Link>
          <Link href="/visa-services" className="ap-btn ap-btn-white">Explore Visa Services →</Link>
        </div>
      </div>
    </section>
  );
}

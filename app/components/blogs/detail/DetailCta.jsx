import Link from "next/link";

// Navy band above the footer
export default function DetailCta() {
  return (
    <section className="bd-cta" aria-labelledby="bd-cta-title">
      <div className="bd-container bd-cta-inner">
        <div>
          <p className="bd-cta-eyebrow">Consular Mobility Operations</p>
          <h2 id="bd-cta-title" className="bd-cta-title">Planning Your Next International Journey?</h2>
          <p className="bd-cta-text">
            Explore 120+ destinations, understand country-specific sovereign
            entry rules, and receive verified consular guidance from accredited
            specialists.
          </p>
        </div>
        <div className="bd-cta-buttons">
          <Link href="/visa-services" className="bd-btn bd-btn-gold bd-btn-lg">Explore Visa Services</Link>
          <Link href="/contact" className="bd-btn bd-btn-ghost bd-btn-lg">Book a Consultation</Link>
        </div>
      </div>
    </section>
  );
}

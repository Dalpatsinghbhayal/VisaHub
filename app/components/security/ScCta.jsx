import Link from "next/link";
import { GlobeSearchIcon } from "../common/Icons";

// Navy CTA with soft decorative route lines
export default function ScCta() {
  return (
    <section className="sc-cta" aria-labelledby="sc-cta-title">
      {/* decorative lines only */}
      <svg className="sc-cta-lines" viewBox="0 0 1280 440" preserveAspectRatio="none" aria-hidden="true">
        <path d="M200 75 C 500 110, 900 90, 1080 295" fill="none" stroke="rgba(255,255,255,0.18)" strokeDasharray="6 6" />
        <path d="M240 330 C 500 250, 900 330, 1115 150" fill="none" stroke="rgba(255,255,255,0.14)" />
      </svg>

      <div className="sc-container sc-cta-inner">
        <span className="sc-cta-icon"><GlobeSearchIcon className="sc-icon-22" /></span>
        <h2 id="sc-cta-title" className="sc-cta-title">Trust Begins with Transparency.</h2>
        <p className="sc-cta-text">
          Explore our policies, understand our approach and contact our team whenever you need clarification.
        </p>
        <div className="sc-buttons sc-cta-buttons">
          <Link href="/contact" className="sc-btn sc-btn-gold">Contact Us</Link>
          <Link href="/how-it-works" className="sc-btn sc-btn-ghost">Explore How It Works</Link>
        </div>
        <p className="sc-cta-small">The Visa Hub &nbsp;•&nbsp; Integrity in International Mobility</p>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ShieldIcon } from "../../common/Icons";

// Dark navy banner inside the article (same on every post)
export default function AdvisoryBanner() {
  return (
    <aside className="bd-advisory" aria-label="Institutional advisory service">
      <div className="bd-advisory-copy">
        <p className="bd-advisory-eyebrow">
          <ShieldIcon className="bd-icon-14" />
          Institutional Advisory Service
        </p>
        <p className="bd-advisory-title">Unsure Which Visa Category Matches Your Journey?</p>
        <p className="bd-advisory-text">
          Our accredited mobility specialists pre-screen application dossiers,
          verify sovereign consular quotas, and schedule priority biometric
          slots across 70+ global jurisdictions.
        </p>
      </div>
      <div className="bd-advisory-buttons">
        <Link href="/visa-services" className="bd-btn bd-btn-gold">Explore Visa Services</Link>
        <Link href="/contact" className="bd-btn bd-btn-ghost">Book a Consultation</Link>
      </div>
    </aside>
  );
}

import Link from "next/link";
import { GlobeSearchIcon, UserCheckIcon } from "../common/Icons";

// Navy band above the footer
export default function TrackCta() {
  return (
    <section className="tr-cta" aria-labelledby="tr-cta-title">
      <div className="tr-container tr-cta-inner">
        <div>
          <p className="tr-cta-eyebrow">Diplomatic Expediting &amp; Mobility</p>
          <h2 id="tr-cta-title" className="tr-cta-title">Need Personal Assistance with Your Visa Journey?</h2>
          <p className="tr-cta-text">
            Connect with an accredited consular mobility specialist or explore bespoke
            executive expedited services engineered for your upcoming international transit.
          </p>
        </div>
        <div className="tr-cta-buttons">
          <Link href="/contact" className="tr-btn tr-btn-yellow tr-btn-wide">
            Contact a Specialist
            <UserCheckIcon className="tr-icon-14" />
          </Link>
          <Link href="/visa-services" className="tr-btn tr-btn-blue">
            Explore Visa Services
            <GlobeSearchIcon className="tr-icon-14" />
          </Link>
        </div>
      </div>
    </section>
  );
}

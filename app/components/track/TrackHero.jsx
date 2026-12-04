import Image from "next/image";
import { RefreshIcon, ShieldIcon } from "../common/Icons";

export default function TrackHero() {
  return (
    <section className="tr-hero">
      <div className="tr-container tr-hero-grid">
        <div>
          <span className="tr-pill">
            <span className="tr-pill-dot" aria-hidden="true" />
            Application Tracking • Secure Status Lookup
          </span>
          <h1 className="tr-hero-title">Track Your Visa Application.</h1>
          <p className="tr-hero-text">
            Stay informed about your application journey. Enter your application
            reference details to check the latest available status, consular
            verification stages, and next required steps.
          </p>
          <p className="tr-privacy">
            <ShieldIcon className="tr-icon-14" />
            Your application data is processed under end-to-end sovereign encryption
            &amp; ISO/IEC 27001 consular privacy standards.
          </p>
        </div>

        <div className="tr-hero-photo">
          {/* priority: biggest image above the fold */}
          <Image src="/img/track/hero.jpg" alt="Passports and a notebook on a desk by a city window" fill priority sizes="(max-width: 1024px) 100vw, 462px" className="tr-cover" />
          <div className="tr-hero-card">
            <span className="tr-hero-card-icon">
              <RefreshIcon className="tr-icon-16" />
            </span>
            <span className="tr-hero-card-text">
              <span className="tr-hero-card-label">Active Consular Stream</span>
              <span className="tr-hero-card-title">Paris • London • Washington</span>
            </span>
            <span className="tr-live">
              <span className="tr-live-dot" aria-hidden="true" />
              Live Dispatch
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

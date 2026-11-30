import Link from "next/link";
import Image from "next/image";
import {
  ArrowIcon,
  BadgeCheckIcon,
  GlobeIcon,
  ListCheckIcon,
  ShieldIcon,
} from "../common/Icons";

export default function AboutHero() {
  return (
    <section className="about-hero">
      <div className="about-container about-hero-grid">
        {/* ---------- Left: text ---------- */}
        <div className="about-hero-left">
          <span className="about-tag">
            <span className="about-tag-dot" />
            About The Visa Hub
          </span>

          <h1 className="about-hero-title">
            Making International <br />
            Travel <span className="about-text-blue">More Accessible.</span>
          </h1>

          <p className="about-hero-text">
            At The Visa Hub, we simplify the visa journey by bringing
            destination information, application guidance, and professional
            assistance together in one convenient platform.
          </p>

          <div className="about-hero-buttons">
            <Link href="/visa-services" className="about-btn-yellow">
              Explore Our Services
              <ArrowIcon className="about-btn-icon" />
            </Link>
            <Link href="/contact" className="about-btn-grey">
              Contact Our Team
            </Link>
          </div>

          <ul className="about-trust">
            <li>
              <BadgeCheckIcon className="about-trust-icon" />
              Trusted Consular Guidance
            </li>
            <li>
              <ListCheckIcon className="about-trust-icon" />
              Structured Checklists
            </li>
            <li>
              <GlobeIcon className="about-trust-icon" />
              Worldwide Travel Reach
            </li>
          </ul>
        </div>

        {/* ---------- Right: photo + floating card ---------- */}
        <div className="about-hero-right">
          <div className="about-hero-photo">
            {/* Photo: public/img/about/hero.jpg */}
            <Image
              src="/img/about/hero.jpg"
              alt="Traveller with boarding pass in an airport lounge"
              fill
              sizes="(max-width: 1024px) 100vw, 450px"
              className="about-cover"
              priority
            />
            <div className="about-hero-photo-shade" />
          </div>

          <div className="about-hero-badge">
            <div className="about-hero-badge-icon">
              <ShieldIcon className="about-icon-20" />
            </div>
            <div>
              <p className="about-hero-badge-small">Official Visa Assistance</p>
              <p className="about-hero-badge-title">Consular Pre-Verification</p>
              <p className="about-hero-badge-status">
                <span className="about-green-dot" />
                Real-time Requirements Synchronized
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

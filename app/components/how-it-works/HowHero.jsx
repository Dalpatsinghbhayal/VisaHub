import Link from "next/link";
import Image from "next/image";
import { ArrowIcon, BadgeCheckIcon, NetworkIcon } from "../common/Icons";

export default function HowHero() {
  return (
    <section className="how-hero">
      <div className="how-container how-hero-grid">
        {/* ---------- Left: copy and actions ---------- */}
        <div>
          <span className="how-pill">
            <span className="how-pill-dot" aria-hidden="true" />
            Your Visa Journey
          </span>

          <h1 className="how-hero-title">
            Your Visa Journey, <em className="how-serif">Made Simple.</em>
          </h1>

          <p className="how-hero-text">
            From exploring destinations to understanding visa requirements and
            preparing your application, The Visa Hub helps you navigate each
            step with clarity, rigor, and consular-grade guidance.
          </p>

          <div className="how-hero-buttons">
            <Link href="#steps" className="how-btn how-btn-yellow">
              Start Your Visa Journey
              <ArrowIcon className="how-icon-12" />
            </Link>
            <Link href="/destinations" className="how-btn how-btn-white">
              Explore Destinations
            </Link>
          </div>

          <p className="how-hero-note">
            <BadgeCheckIcon className="how-icon-16" />
            Clear information. Organised guidance. Diplomatic support at every step.
          </p>
        </div>

        {/* ---------- Right: photo with floating badge ---------- */}
        <div className="how-hero-right">
          <div className="how-hero-photo">
            {/* priority: first large image on the page */}
            <Image
              src="/img/how-it-works/hero.jpg"
              alt="Passports, visas and a notebook on a wooden desk"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 460px"
              className="how-cover"
            />
          </div>
          <div className="how-hero-badge">
            <span className="how-hero-badge-icon">
              <NetworkIcon className="how-icon-20" />
            </span>
            <span>
              <span className="how-hero-badge-label">Structured 6-Step Framework</span>
              <span className="how-hero-badge-title">Clear Requirements &amp; Guidance</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import Image from "next/image";
import { getPrefetchSetting } from "../../lib/routes";
import {
  ArrowIcon,
  BadgeCheckIcon,
  GlobeIcon,
  HeadsetIcon,
  LockIcon,
  ShieldIcon,
} from "../common/Icons";

export default function VsHero() {
  return (
    <section className="svc-hero">
      <div className="svc-container svc-hero-grid">
        {/* ---------- Left: copy and actions ---------- */}
        <div className="svc-hero-left">
          <span className="svc-hero-tag">
            <span className="svc-hero-tag-dot" aria-hidden="true" />
            Our Visa Services
          </span>

          <h1 className="svc-hero-title">
            Visa Solutions for{" "}
            <span className="svc-gradient-text">Every Journey.</span>
          </h1>

          <p className="svc-hero-text">
            Whether you&apos;re travelling for leisure, business, education or
            work, The Visa Hub helps you understand visa requirements and
            navigate the consular application process with dedicated precision.
          </p>

          <div className="svc-hero-buttons">
            <Link href="#services" className="svc-btn svc-btn-yellow svc-btn-wide">
              Explore Visa Services
              <ArrowIcon className="svc-icon-12" />
            </Link>
            <Link
              href="/contact"
              prefetch={getPrefetchSetting("/contact")}
              className="svc-btn svc-btn-grey"
            >
              <HeadsetIcon className="svc-icon-16" />
              Speak to a Specialist
            </Link>
          </div>

          <ul className="svc-trust">
            <li>
              <BadgeCheckIcon className="svc-icon-18" />
              Consular Checklists
            </li>
            <li>
              <GlobeIcon className="svc-icon-16" />
              70+ Sovereign Jurisdictions
            </li>
            <li>
              <LockIcon className="svc-icon-16" />
              Strict Data Privacy
            </li>
          </ul>
        </div>

        {/* ---------- Right: photo with floating card ---------- */}
        <div className="svc-hero-photo">
          {/* priority: this is the first big image, so load it immediately */}
          <Image
            src="/img/visa-services/hero.jpg"
            alt="Traveller holding a passport in an airport lounge"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 460px"
            className="svc-cover"
          />
          <div className="svc-hero-scrim" aria-hidden="true" />

          <div className="svc-hero-card">
            <div className="svc-hero-card-icon">
              <ShieldIcon className="svc-icon-20" />
            </div>
            <div className="svc-hero-card-text">
              <p className="svc-hero-card-label">6 Specialized Pathways</p>
              <p className="svc-hero-card-list">
                Tourist, Business, Student, Work, Transit &amp; Advisory
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

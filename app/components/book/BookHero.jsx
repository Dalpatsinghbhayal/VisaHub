import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  BadgeCheckIcon,
  CheckCircleIcon,
  StarCircleIcon,
  UserCheckIcon,
} from "../common/Icons";
import { heroChips } from "./data";

const chipIcons = { user: UserCheckIcon, badge: BadgeCheckIcon, check: CheckCircleIcon };

export default function BookHero() {
  return (
    <section className="bk-hero">
      <div className="bk-container bk-hero-grid">
        <div>
          <span className="bk-pill">
            <span className="bk-pill-dot" aria-hidden="true" />
            Personalised Visa Guidance • 70+ Jurisdictions
          </span>
          <h1 className="bk-hero-title">
            Get the <em className="bk-serif">Right Guidance</em> for Your Visa Journey.
          </h1>
          <p className="bk-hero-text">
            Have questions about your visa options, destination requirements, or
            application preparation? Book a one-on-one consultation with The Visa Hub
            advisory specialists and proceed with verified consular clarity.
          </p>

          <div className="bk-buttons">
            <a href="#book-form" className="bk-btn bk-btn-yellow bk-btn-tall">
              Book a Consultation
              <ArrowDownIcon className="bk-icon-14" />
            </a>
            <Link href="/visa-services" className="bk-btn bk-btn-grey bk-btn-tall">
              Explore Visa Services
              <ArrowUpRightIcon className="bk-icon-14" />
            </Link>
          </div>

          <p className="bk-hero-small">Understand your options. Prepare with clarity. Take your next step.</p>
          <ul className="bk-chips">
            {heroChips.map((chip) => {
              const Icon = chipIcons[chip.icon];
              return (
                <li key={chip.label}>
                  <Icon className="bk-icon-16" />
                  {chip.label}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="bk-photo bk-hero-photo">
          {/* priority: biggest image above the fold */}
          <Image src="/img/visa-services/consultation.jpg" alt="Visa advisor meeting a client" fill priority sizes="(max-width: 1024px) 100vw, 462px" className="bk-cover" />
          <div className="bk-hero-card">
            <span className="bk-hero-card-icon">
              <StarCircleIcon className="bk-icon-20" />
            </span>
            <span>
              <span className="bk-hero-card-label">Consular Senior Advisors</span>
              <span className="bk-hero-card-title">98.4% Advisory Precision</span>
              <span className="bk-hero-card-text">Direct alignment with 70+ ministry entry protocols</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

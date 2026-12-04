import Link from "next/link";
import Image from "next/image";
import { ArrowIcon, BadgeCheckIcon, ChevronRightIcon, ShieldIcon } from "../common/Icons";

// Breadcrumb + hero
export default function VcHero({ cat }) {
  return (
    <section className="vc-hero">
      <div className="vc-container">
        <nav aria-label="Breadcrumb">
          <ol className="vc-breadcrumb">
            <li><Link href="/">Home</Link></li>
            <li>
              <ChevronRightIcon className="vc-icon-10" />
              <Link href="/visa-services">Visa Services</Link>
            </li>
            <li aria-current="page">
              <ChevronRightIcon className="vc-icon-10" />
              {cat.name}
            </li>
          </ol>
        </nav>

        <div className="vc-hero-grid">
          <div>
            <span className="vc-pill">
              <span className="vc-pill-dot" aria-hidden="true" />
              {cat.pill}
            </span>
            <h1 className="vc-hero-title">
              {cat.titleMain} <span className="vc-accent">{cat.titleAccent}</span>
            </h1>
            <p className="vc-hero-text">{cat.intro}</p>

            <div className="vc-buttons">
              <Link href="/apply" className="vc-btn vc-btn-yellow">
                {cat.applyLabel}
                <ArrowIcon className="vc-icon-12" />
              </Link>
              <Link href="/destinations" className="vc-btn vc-btn-white">Explore Destinations</Link>
            </div>

            {cat.note && (
              <p className="vc-hero-note">
                <span className="vc-note-icon">
                  <BadgeCheckIcon className="vc-icon-14" />
                </span>
                <span>
                  {cat.note.before} <strong>{cat.note.strong}</strong> {cat.note.after}
                </span>
              </p>
            )}
          </div>

          <div className="vc-photo vc-hero-photo">
            {/* priority: biggest image above the fold */}
            <Image src={cat.image} alt={cat.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 462px" className="vc-cover" />
            <div className="vc-hero-card">
              <p className="vc-hero-card-label">
                <ShieldIcon className="vc-icon-12" />
                {cat.heroCard.label}
              </p>
              <p className="vc-hero-card-title">{cat.heroCard.title}</p>
              {cat.heroCard.text && <p className="vc-hero-card-text">{cat.heroCard.text}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

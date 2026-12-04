import Link from "next/link";
import Image from "next/image";
import {
  ArrowDownIcon,
  CalendarIcon,
  FingerprintIcon,
  GlobeIcon,
  HomeIcon,
  ShieldIcon,
} from "../common/Icons";

const chipIcons = { calendar: CalendarIcon, fingerprint: FingerprintIcon, shield: ShieldIcon };

/* Flag: CSS stripes when the data has them (works on every device),
   otherwise the emoji flag. */
function Flag({ dest }) {
  if (dest.flagStripes) {
    return (
      <span className="dd-flag" aria-hidden="true">
        {dest.flagStripes.map((color, i) => (
          <span key={i} style={{ background: color }} />
        ))}
      </span>
    );
  }
  return <span className="dd-flag-emoji" aria-hidden="true">{dest.flag}</span>;
}

// Breadcrumb + hero
export default function DdHero({ dest }) {
  return (
    <>
      <nav className="dd-breadcrumb" aria-label="Breadcrumb">
        <ol className="dd-container">
          <li>
            <Link href="/">
              <HomeIcon className="dd-icon-12" />
              Home
            </Link>
          </li>
          <li><Link href="/destinations">Explore Destinations</Link></li>
          <li aria-current="page">{dest.name}</li>
        </ol>
      </nav>

      <section className="dd-hero">
        <div className="dd-container dd-hero-grid">
          <div>
            <span className="dd-pill">
              <span className="dd-pill-dot" aria-hidden="true" />
              {dest.pill}
            </span>
            <h1 className="dd-hero-title">
              {dest.titleMain} <span className="dd-accent">{dest.titleAccent}</span>
            </h1>
            <p className="dd-hero-text">{dest.intro}</p>

            <div className="dd-buttons">
              <a href="#visa-categories" className="dd-btn dd-btn-yellow">
                Explore Visa Options
                <ArrowDownIcon className="dd-icon-14" />
              </a>
              <Link href="/contact" className="dd-btn dd-btn-grey">Speak to a Specialist</Link>
            </div>

            <ul className="dd-chips">
              {dest.heroChips.map((chip) => {
                const Icon = chipIcons[chip.icon];
                return (
                  <li key={chip.label}>
                    {Icon && <Icon className="dd-icon-14" />}
                    {chip.label}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="dd-hero-photo">
            {/* priority: biggest image above the fold */}
            <Image src={dest.image} alt={dest.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 462px" className="dd-cover" />
            <div className="dd-hero-card">
              <Flag dest={dest} />
              <span className="dd-hero-card-text">
                <span className="dd-hero-card-title">{dest.officialName}</span>
                <span>{dest.location}</span>
              </span>
              <GlobeIcon className="dd-icon-18 dd-hero-card-icon" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

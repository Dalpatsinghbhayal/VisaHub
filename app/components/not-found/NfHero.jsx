import Image from "next/image";
import Link from "next/link";
import { PlaneIcon, GlobeSearchIcon, RefreshIcon, LoaderIcon } from "../common/Icons";
import NfSearch from "./NfSearch";
import { stats } from "./data";

// Hero: big "404", message, buttons, search box and the route card
export default function NfHero() {
  return (
    <section className="nf-hero" aria-labelledby="nf-title">
      <div className="nf-container nf-hero-grid">
        <div>
          <p className="nf-pill">
            <span className="nf-pill-dot" aria-hidden="true" />
            Error 404 • Consular Waypoint Undefined
          </p>

          {/* the middle "0" is gold with a small navy dot */}
          <p className="nf-code" aria-label="404">
            <span aria-hidden="true">4</span>
            <span className="nf-zero" aria-hidden="true">0</span>
            <span aria-hidden="true">4</span>
          </p>

          <h1 id="nf-title" className="nf-title">Oops! This Destination Doesn&rsquo;t Exist.</h1>
          <p className="nf-text">
            It looks like this page has taken an unexpected detour. Don&rsquo;t worry, your
            global travel clearance or next diplomatic itinerary is still fully on schedule.
          </p>
          <p className="nf-small">
            The consular circular, visa guideline, or jurisdiction dossier you are searching
            for may have been restructured, updated under new entry mandates, or relocated.
          </p>

          <div className="nf-buttons">
            <Link href="/" className="nf-btn nf-btn-yellow">
              Back to Homepage
              <PlaneIcon className="nf-icon-18" />
            </Link>
            <Link href="/destinations" className="nf-btn nf-btn-grey">
              <GlobeSearchIcon className="nf-icon-18" />
              Explore 70+ Destinations
            </Link>
          </div>

          <NfSearch />
        </div>

        <div className="nf-card">
          <div className="nf-card-photo" style={{ position: "relative" }}>
            <Image
              src="/img/not-found/route.jpg"
              alt="World map with a flight path, passports and a suitcase"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 462px"
              className="nf-cover"
            />
            <div className="nf-status">
              <span className="nf-status-icon"><RefreshIcon className="nf-icon-14" /></span>
              <span className="nf-status-text">
                <strong>Flight Path Recalculating</strong>
                Bearing: 34°N • Re-routing to Consular Main
              </span>
              <span className="nf-status-tag">
                <LoaderIcon className="nf-icon-14 nf-gold" />
                Active
              </span>
            </div>
          </div>

          <dl className="nf-stats">
            {stats.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd className={item.gold ? "nf-stat-gold" : undefined}>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

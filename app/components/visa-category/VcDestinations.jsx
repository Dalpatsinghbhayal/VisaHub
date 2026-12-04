import Link from "next/link";
import Image from "next/image";
import { ArrowIcon, ChevronRightIcon, CompassIcon } from "../common/Icons";

// "Where Would You Like to Travel?" — 6 destination cards
export default function VcDestinations({ destinations }) {
  if (destinations.length === 0) return null;

  return (
    <section className="vc-destinations" aria-labelledby="vc-dest-title">
      <div className="vc-container">
        <div className="vc-row-head">
          <div>
            <p className="vc-eyebrow">Explore Destinations</p>
            <h2 id="vc-dest-title" className="vc-h2">Where Would You Like to Travel?</h2>
            <p className="vc-intro vc-intro-left">
              Explore premier destinations and discover tourist visa prerequisites,
              standard validity periods, and guided assistance available for your
              intended journey.
            </p>
          </div>
          <Link href="/destinations" className="vc-link">
            View All Destinations
            <ArrowIcon className="vc-icon-12" />
          </Link>
        </div>

        <div className="vc-dest-grid">
          {destinations.map((d) => (
            <article key={d.title} className="vc-dest">
              <div className="vc-dest-photo">
                <Image src={d.image} alt={d.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 363px" className="vc-cover" />
                <span className="vc-dest-tag">{d.region}</span>
              </div>
              <div className="vc-dest-body">
                <h3 className="vc-card-title">{d.title}</h3>
                <p className="vc-card-text">{d.text}</p>
                <Link href={d.href} className="vc-small-link">
                  {d.link}
                  <ChevronRightIcon className="vc-icon-10" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="vc-center">
          <Link href="/destinations" className="vc-btn vc-btn-navy">
            Explore All 70+ Supported Destinations
            <CompassIcon className="vc-icon-14" />
          </Link>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { GlobeSearchIcon } from "../common/Icons";

const regions = [
  "Schengen Area (29 Nations)",
  "United Kingdom & Ireland",
  "Japan & Asia-Pacific",
  "GCC & Middle East",
  "United States & Canada",
];

export default function AboutReach() {
  return (
    <section className="about-reach">
      <div className="about-container">
        <div className="about-reach-head">
          <div>
            <p className="about-eyebrow">Global Connectivity</p>
            <h2 className="about-h2">Connecting Travellers to Opportunities Worldwide.</h2>
            <p className="about-reach-text">
              Explore visa assistance across an extensive range of international
              destinations with guidance tailored directly to your passport and
              travel requirements.
            </p>
          </div>

          <div className="about-stat-card">
            <div className="about-stat-icon">
              <GlobeSearchIcon className="about-icon-26" />
            </div>
            <div>
              <p className="about-stat-number">70+</p>
              <p className="about-stat-title">Countries Supported</p>
              <p className="about-stat-sub">Active Consular Frameworks</p>
            </div>
          </div>
        </div>

        <div className="about-map">
          {/* Map: public/img/about/world-map.jpg */}
          <Image
            src="/img/about/world-map1.jpg"
            alt="World map showing visa assistance routes"
            fill
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="about-cover"
            loading="eager"

          />
        </div>

        <ul className="about-regions">
          {regions.map((region) => (
            <li key={region}>
              <span className="about-region-dot" />
              {region}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

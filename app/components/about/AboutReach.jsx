import Image from "next/image";
import { GlobeSearchIcon } from "../common/Icons";

// Define the supported destination regions
const regions = [
  "Schengen Area (29 Nations)",
  "United Kingdom & Ireland",
  "Japan & Asia-Pacific",
  "GCC & Middle East",
  "United States & Canada",
];

export default function AboutReach() {
  return (
    <section className="about-reach" aria-labelledby="about-reach-title">
      <div className="about-container">
        {/* Section Introduction and Statistics */}
        <div className="about-reach-head">
          <div>
            <p className="about-eyebrow">Global Connectivity</p>

            <h2 id="about-reach-title" className="about-h2">
              Connecting Travellers to Opportunities Worldwide.
            </h2>

            <p className="about-reach-text">
              Explore visa assistance across an extensive range of international
              destinations with guidance tailored directly to your passport and
              travel requirements.
            </p>
          </div>

          {/* Destination Statistics */}
          <div className="about-stat-card">
            <div className="about-stat-icon">
              <GlobeSearchIcon className="about-icon-26" aria-hidden="true" />
            </div>

            <div>
              <p className="about-stat-number">70+</p>
              <p className="about-stat-title">Countries Supported</p>
              <p className="about-stat-sub">Active Consular Frameworks</p>
            </div>
          </div>
        </div>

        {/* World Map Image */}
        <div className="about-map">
          <Image
            src="/img/about/world-map1.jpg"
            alt="World map illustrating international visa assistance regions"
            fill
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="about-cover"
          />
        </div>

        {/* Supported Destination Regions */}
        <ul className="about-regions">
          {regions.map((region) => (
            <li key={region}>
              <span className="about-region-dot" aria-hidden="true" />
              {region}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

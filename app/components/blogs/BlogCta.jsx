import Link from "next/link";
import { BriefcaseIcon, GlobeIcon } from "../common/Icons";

export default function BlogCta() {
  return (
    <section className="blog-cta-wrap" aria-labelledby="blog-cta-title">
      <div className="blog-container">
        <div className="blog-cta">
          <p className="blog-cta-eyebrow">
            <span className="blog-dot" aria-hidden="true" />
            Plan Your Next Journey
          </p>
          <h2 id="blog-cta-title" className="blog-cta-title">
            Looking for More Than Travel Inspiration?
          </h2>
          <p className="blog-cta-text">
            Explore destination-specific visa information and discover the
            dedicated assistance available for your international journey across
            70+ sovereign jurisdictions.
          </p>
          <div className="blog-cta-buttons">
            <Link href="/destinations" className="blog-btn blog-btn-yellow">
              Explore Destinations
              <GlobeIcon className="blog-icon-16" />
            </Link>
            <Link href="/visa-services" className="blog-btn blog-btn-blue">
              Explore Visa Services
              <BriefcaseIcon className="blog-icon-16" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

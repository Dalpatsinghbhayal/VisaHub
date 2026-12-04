import Image from "next/image";
import Link from "next/link";
import { ShieldIcon } from "../common/Icons";
import { popularSearches, helpHref } from "./data";

// Hero: title, search bar (passed in as `search`), popular searches and photo
export default function HelpHero({ search }) {
  return (
    <section className="hc-hero" aria-labelledby="hc-hero-title">
      <div className="hc-container hc-hero-grid">
        <div>
          <p className="hc-pill">
            <span className="hc-pill-dot" aria-hidden="true" />
            The Visa Hub Support Center
          </p>
          <h1 id="hc-hero-title" className="hc-hero-title">How Can We Help You?</h1>
          <p className="hc-hero-text">
            Find answers to your visa-related questions, understand application
            requirements, and explore helpful guidance for your next international journey.
          </p>

          {search}

          <div className="hc-popular">
            <span className="hc-popular-label">Popular searches:</span>
            {popularSearches.map((term) => (
              <Link key={term} href={helpHref({ query: term })} className="hc-popular-link">
                {term}
              </Link>
            ))}
          </div>

          <p className="hc-hero-note">
            <ShieldIcon className="hc-icon-14" />
            Explore helpful answers and guidance for your visa journey across 70+ jurisdictions.
          </p>
        </div>

        <div className="hc-hero-photo">
          <Image
            src="/img/help-center/hero.jpg"
            alt="Visa advisor helping a client at a desk"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 456px"
            className="hc-cover"
          />
          <p className="hc-hero-badge">
            <span className="hc-online-dot" aria-hidden="true" />
            <span>
              <strong>24/7 Consular Helpdesk</strong>
              Accredited Advisory Team Online
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ShieldIcon } from "../common/Icons";
import { heroStats } from "./data";

// Hero: title, buttons, stats and photo with a white badge
export default function ScHero() {
  return (
    <section className="sc-hero" aria-labelledby="sc-title">
      <div className="sc-container sc-hero-grid">
        <div>
          <p className="sc-pill">
            <ShieldIcon className="sc-icon-14" />
            Security &amp; Compliance
          </p>
          <h1 id="sc-title" className="sc-title">Your Information Deserves Care.</h1>
          <p className="sc-hero-text">
            At The Visa Hub, we believe that clear information, responsible data handling and
            transparent communication are essential to a trustworthy visa assistance experience.
          </p>
          <p className="sc-tagline">Privacy. Transparency. Responsible Assistance.</p>

          <div className="sc-buttons">
            <Link href="/contact" className="sc-btn sc-btn-navy">Contact Our Team</Link>
            <a href="#policies" className="sc-btn sc-btn-white">Explore Our Policies</a>
          </div>

          <dl className="sc-stats">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="sc-hero-frame">
          <div className="sc-hero-photo">
            <Image
              src="/img/security/hero.jpg"
              alt="Laptop showing a secure travel portal next to passports"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 446px"
              className="sc-cover"
            />
          </div>
          <div className="sc-hero-badge">
            <span className="sc-badge-icon"><ShieldIcon className="sc-icon-18" /></span>
            <p>
              <strong>Verified Data Protection &amp; Integrity</strong>
              Applicant data treated with uncompromising care.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

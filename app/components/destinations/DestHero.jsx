import Image from "next/image";
import { GlobeIcon } from "../common/Icons";

export default function DestHero() {
  return (
    <section className="dest-hero" aria-labelledby="dest-hero-title">
      <Image
        src="/img/explore/hero-map.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="dest-cover"
      />

      <div className="dest-hero-overlay" aria-hidden="true" />

      <div className="dest-hero-content">
        <span className="dest-hero-badge">
          <GlobeIcon className="dest-icon-14 dest-gold" aria-hidden="true" />
          Global Visa Destinations
        </span>

        <h1 className="dest-hero-title" id="dest-hero-title">
          Explore the World. <span className="dest-gold">Find Your Visa.</span>
        </h1>

        <p className="dest-hero-text">
          Discover destinations worldwide, explore available visa options and
          get the guidance you need to prepare for your next international
          journey.
        </p>

        <p className="dest-hero-note">
          <span className="dest-green-dot" aria-hidden="true" />
          Explore visa assistance across <strong>available destinations</strong>
          .
        </p>
      </div>
    </section>
  );
}

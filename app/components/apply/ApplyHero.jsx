import { CompassIcon, ListCheckIcon, LockIcon, ShieldIcon } from "../common/Icons";
import { heroFeatures } from "./data";

const icons = { list: ListCheckIcon, compass: CompassIcon, shield: ShieldIcon, lock: LockIcon };

// Title area + feature strip above the wizard card
export default function ApplyHero() {
  return (
    <section className="ap-hero">
      <div className="ap-container">
        <div className="ap-hero-glow">
          <span className="ap-pill">
            <span className="ap-pill-dot" aria-hidden="true" />
            Start Your Application
          </span>
          <h1 className="ap-hero-title">Your Visa Application Starts Here.</h1>
          <p className="ap-hero-text">
            Choose your destination and travel purpose to begin your visa assistance
            journey with precision consular processing across 70+ jurisdictions.
          </p>
        </div>

        <ul className="ap-features">
          {heroFeatures.map((f) => {
            const Icon = icons[f.icon];
            return (
              <li key={f.label}>
                <Icon className="ap-icon-14" />
                {f.label}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

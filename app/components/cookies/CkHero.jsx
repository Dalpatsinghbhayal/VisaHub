import { ShieldIcon } from "../common/Icons";

// Top title area
export default function CkHero() {
  return (
    <section className="ck-hero" aria-labelledby="ck-title">
      <div className="ck-container ck-hero-row">
        <div>
          <p className="ck-eyebrow ck-eyebrow-icon">
            <ShieldIcon className="ck-icon-14" />
            Privacy &amp; Control
          </p>
          <h1 id="ck-title" className="ck-title">Your Privacy. Your Choice.</h1>
          <p className="ck-hero-text">
            Manage your cookie preferences and choose how The Visa Hub uses cookies and similar
            technologies to improve your browsing experience.
          </p>
        </div>
        <p className="ck-standard">
          <ShieldIcon className="ck-icon-18" />
          <span>
            <strong>Consular Data Standards</strong>
            Transparent &amp; User-Controlled
          </span>
        </p>
      </div>
    </section>
  );
}

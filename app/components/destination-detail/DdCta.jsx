import Link from "next/link";
import { ShieldIcon } from "../common/Icons";

// Dark navy CTA at the bottom
export default function DdCta({ cta }) {
  return (
    <section className="dd-cta" aria-labelledby="dd-cta-title">
      <div className="dd-container dd-cta-grid">
        <div>
          <p className="dd-cta-eyebrow">Ready for Your Next Journey?</p>
          <h2 id="dd-cta-title" className="dd-cta-title">{cta.title}</h2>
          <p className="dd-cta-text">{cta.text}</p>
          <div className="dd-buttons">
            <a href="#visa-categories" className="dd-btn dd-btn-yellow dd-btn-wide">Explore Visa Options</a>
            <Link href="/contact" className="dd-btn dd-btn-ghost">Contact Consular Specialist →</Link>
          </div>
        </div>

        {cta.stats.length > 0 && (
          <div className="dd-cta-card">
            <p className="dd-cta-card-head">
              <ShieldIcon className="dd-icon-22 dd-gold" />
              <span>
                <span className="dd-cta-card-label">Consular Reliability</span>
                <span className="dd-cta-card-title">Structured Precision</span>
              </span>
            </p>
            <dl className="dd-cta-stats">
              {cta.stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}

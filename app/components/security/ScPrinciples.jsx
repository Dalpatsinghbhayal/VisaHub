import { CompassIcon, ChecklistIcon, BadgeIdIcon, ShieldIcon } from "../common/Icons";
import { principles } from "./data";

const icons = { compass: CompassIcon, checklist: ChecklistIcon, badge: BadgeIdIcon, shield: ShieldIcon };

// "Respecting Your Information at Every Step" — light blue band
export default function ScPrinciples() {
  return (
    <section className="sc-section sc-bg-blue" aria-labelledby="sc-principles-title">
      <div className="sc-container">
        <div className="sc-head sc-head-center">
          <p className="sc-eyebrow sc-eyebrow-navy">Our Data Principles</p>
          <h2 id="sc-principles-title" className="sc-h2">Respecting Your Information at Every Step.</h2>
          <p className="sc-intro">
            Core values guiding our team&apos;s day-to-day engagement with client files and documentation.
          </p>
        </div>

        <div className="sc-grid-4">
          {principles.map((item) => {
            const Icon = icons[item.icon];
            return (
              <article key={item.title} className="sc-card">
                <span className="sc-icon-box sc-icon-box-blue sc-icon-box-sm"><Icon className="sc-icon-18" /></span>
                <h3 className="sc-card-title sc-title-lg">{item.title}</h3>
                <p className="sc-card-text">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

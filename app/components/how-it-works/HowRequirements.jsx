import {
  BadgeCheckIcon,
  BankIcon,
  CardIcon,
  FaceIcon,
  InfoIcon,
  ShieldPlusIcon,
} from "../common/Icons";
import { matrix, requirementCards } from "./data";

const icons = { card: CardIcon, face: FaceIcon, bank: BankIcon, shield: ShieldPlusIcon };

export default function HowRequirements() {
  return (
    <section className="how-req" aria-labelledby="how-req-title">
      <div className="how-container">
        <p className="how-eyebrow how-eyebrow-left">Consular Compliance Blueprint</p>
        <h2 id="how-req-title" className="how-h2 how-h2-left how-req-title">
          Know What You Need Before You Begin
        </h2>

        <div className="how-req-grid">
          {/* ---------- Left: requirement matrix ---------- */}
          <div className="how-matrix">
            <div className="how-matrix-head">
              <BadgeCheckIcon className="how-icon-22" />
              <div>
                <h3 className="how-matrix-title">Standard Consular Matrix</h3>
                <p className="how-matrix-sub">Mandatory Prerequisite Criteria Across 70+ States</p>
              </div>
            </div>

            <ul className="how-matrix-list">
              {matrix.map((item) => {
                const Icon = icons[item.icon];
                return (
                  <li key={item.title}>
                    <p className="how-matrix-item-title">
                      <Icon className="how-icon-16" />
                      {item.title}
                    </p>
                    <p className="how-matrix-item-text">{item.text}</p>
                  </li>
                );
              })}
            </ul>

            <p className="how-matrix-note">
              <InfoIcon className="how-icon-12" />
              Individual sovereign posts may mandate region-specific annexes.
            </p>
          </div>

          {/* ---------- Right: 4 info cards ---------- */}
          <div className="how-req-cards">
            {requirementCards.map((card) => (
              <article key={card.title} className="how-req-card">
                <p className="how-req-label">{card.label}</p>
                <h3 className="how-req-card-title">{card.title}</h3>
                <p className="how-req-card-text">{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

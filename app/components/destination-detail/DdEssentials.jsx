import { BookOpenIcon, CalculatorIcon, ClockIcon, MapPinIcon } from "../common/Icons";

const icons = { book: BookOpenIcon, calculator: CalculatorIcon, clock: ClockIcon, pin: MapPinIcon };

// "Crucial Things to Know Before Applying" — 4 cards
export default function DdEssentials({ essentials }) {
  if (essentials.length === 0) return null;

  return (
    <section className="dd-essentials" aria-labelledby="dd-ess-title">
      <div className="dd-container">
        <p className="dd-eyebrow">Essential Guidelines</p>
        <h2 id="dd-ess-title" className="dd-h2">Crucial Things to Know Before Applying</h2>

        <div className="dd-ess-grid">
          {essentials.map((item) => {
            const Icon = icons[item.icon];
            return (
              <article key={item.title} className="dd-ess">
                <span className="dd-icon-box">
                  {Icon && <Icon className="dd-icon-18" />}
                </span>
                <h3 className="dd-card-title">{item.title}</h3>
                <p className="dd-card-text">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

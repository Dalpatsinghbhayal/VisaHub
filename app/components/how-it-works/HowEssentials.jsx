import { ClipboardCheckIcon, GavelIcon, HourglassIcon, SlidersIcon } from "../common/Icons";
import { essentials } from "./data";

const icons = {
  sliders: SlidersIcon,
  clipboard: ClipboardCheckIcon,
  hourglass: HourglassIcon,
  gavel: GavelIcon,
};

export default function HowEssentials() {
  return (
    <section className="how-ess" aria-labelledby="how-ess-title">
      <div className="how-container">
        <div className="how-center-head">
          <p className="how-eyebrow">Critical Essentials</p>
          <h2 id="how-ess-title" className="how-h2">A Few Things Worth Knowing</h2>
        </div>

        <div className="how-ess-grid">
          {essentials.map((item) => {
            const Icon = icons[item.icon];
            return (
              <article key={item.title} className="how-ess-card">
                <span className="how-ess-icon">
                  <Icon className="how-icon-18" />
                </span>
                <h3 className="how-ess-title">{item.title}</h3>
                <p className="how-ess-text">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

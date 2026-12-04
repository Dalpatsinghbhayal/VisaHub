import { GlobeIcon, BankIcon, EditFileIcon, HandshakeIcon } from "../common/Icons";
import { guidance } from "./data";

const icons = { globe: GlobeIcon, bank: BankIcon, edit: EditFileIcon, handshake: HandshakeIcon };

// "Clear Information. Responsible Guidance." — 2 x 2 cards
export default function ScGuidance() {
  return (
    <section className="sc-section sc-bg-grey" aria-labelledby="sc-guidance-title">
      <div className="sc-container">
        <div className="sc-head">
          <p className="sc-eyebrow">Transparency Matters</p>
          <h2 id="sc-guidance-title" className="sc-h2">Clear Information. Responsible Guidance.</h2>
          <p className="sc-intro">
            We maintain absolute clarity about our consultative mandate and document facilitation boundaries.
          </p>
        </div>

        <div className="sc-grid-2">
          {guidance.map((item) => {
            const Icon = icons[item.icon];
            return (
              <article key={item.title} className="sc-card">
                <h3 className="sc-guide-title">
                  <span className="sc-icon-box sc-icon-box-xs"><Icon className="sc-icon-16" /></span>
                  {item.title}
                </h3>
                <p className="sc-card-text sc-text-md">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

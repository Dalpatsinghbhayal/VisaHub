import { CompassIcon, FileTextIcon, IdCardIcon, MessageIcon } from "../common/Icons";
import { guidanceCards } from "./data";

const icons = { compass: CompassIcon, file: FileTextIcon, message: MessageIcon, idCard: IdCardIcon };

// "More Than Just an Answer. The Right Guidance."
export default function ContactGuidance() {
  return (
    <section className="ct-guidance" aria-labelledby="ct-guidance-title">
      <div className="ct-container ct-guidance-grid">
        <div>
          <p className="ct-eyebrow ct-left">Personalised Support</p>
          <h2 id="ct-guidance-title" className="ct-h2 ct-left">
            More Than Just an Answer.
            <br />
            The Right Guidance.
          </h2>
          <p className="ct-guidance-text">
            International borders demand precision. Navigating diplomatic
            requirements with professional guidance eliminates costly delays,
            confusing paperwork, and consular uncertainty.
          </p>
          <div className="ct-protocol">
            <p className="ct-protocol-title">High-Assurance Protocol</p>
            <p className="ct-protocol-text">
              Every query is paired with dedicated case specialists trained
              directly in foreign mission standards and sovereign immigration codes.
            </p>
          </div>
        </div>

        <div className="ct-guidance-cards">
          {guidanceCards.map((card) => {
            const Icon = icons[card.icon];
            return (
              <article key={card.title} className="ct-card ct-guidance-card">
                <span className="ct-icon-box">
                  <Icon className="ct-icon-18" />
                </span>
                <h3 className="ct-card-title">{card.title}</h3>
                <p className="ct-card-text">{card.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

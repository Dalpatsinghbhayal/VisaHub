import { BellIcon, HourglassIcon, InboxIcon, ListCheckIcon, MailCheckIcon } from "../common/Icons";
import { glossary } from "./data";

const icons = { inbox: InboxIcon, list: ListCheckIcon, hourglass: HourglassIcon, bell: BellIcon, mailCheck: MailCheckIcon };

// "Understand Your Application Status" — 5 cards
export default function TrackGlossary() {
  return (
    <section className="tr-glossary" aria-labelledby="tr-glossary-title">
      <div className="tr-container">
        <p className="tr-eyebrow">Glossary of Terms</p>
        <h2 id="tr-glossary-title" className="tr-h2">Understand Your Application Status</h2>
        <p className="tr-intro">
          Consular status labels are updated in accordance with diplomatic processing
          standards. Here is what each milestone signifies for your itinerary.
        </p>

        <div className="tr-glossary-grid">
          {glossary.map((g) => {
            const Icon = icons[g.icon];
            return (
              <article key={g.title} className="tr-card tr-term">
                <span className={`tr-icon-box tr-tone-${g.tone}`}>
                  <Icon className="tr-icon-18" />
                </span>
                <h3 className="tr-term-title">{g.title}</h3>
                <p className="tr-term-text">{g.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

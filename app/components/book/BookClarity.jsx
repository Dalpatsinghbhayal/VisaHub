import Image from "next/image";
import { BadgeCheckIcon, CompassIcon, FileTextIcon, GlobeIcon, HeadsetIcon } from "../common/Icons";
import { clarityCards } from "./data";

const icons = { compass: CompassIcon, globe: GlobeIcon, file: FileTextIcon, headset: HeadsetIcon };

// "Clarity Before Your Next Step" — photo + 4 cards
export default function BookClarity() {
  return (
    <section className="bk-clarity" aria-labelledby="bk-clarity-title">
      <div className="bk-container bk-split">
        <div className="bk-photo bk-clarity-photo">
          <Image src="/img/about/consultation.jpg" alt="Advisor explaining visa options to a traveller" fill sizes="(max-width: 1024px) 100vw, 461px" className="bk-cover" />
          <p className="bk-photo-note">
            <BadgeCheckIcon className="bk-icon-18 bk-gold" />
            Over 24,000 successful advisory sessions delivered globally
          </p>
        </div>

        <div>
          <p className="bk-eyebrow">Personalised Support</p>
          <h2 id="bk-clarity-title" className="bk-h2">Clarity Before Your Next Step</h2>
          <p className="bk-clarity-text">
            Navigating cross-border requirements should never feel arbitrary or opaque.
            We give you unambiguous strategic direction.
          </p>

          <div className="bk-clarity-grid">
            {clarityCards.map((c) => {
              const Icon = icons[c.icon];
              return (
                <article key={c.title} className="bk-clarity-card">
                  <span className="bk-icon-box bk-icon-box-navy"><Icon className="bk-icon-16" /></span>
                  <h3 className="bk-card-title">{c.title}</h3>
                  <p className="bk-card-text">{c.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

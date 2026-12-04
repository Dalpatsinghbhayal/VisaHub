import Image from "next/image";
import { CalendarCheckIcon, HeadsetIcon, ListCheckIcon, ShieldIcon, UserCheckIcon } from "../common/Icons";

const icons = { shield: ShieldIcon, list: ListCheckIcon, calendar: CalendarCheckIcon, user: UserCheckIcon };

// "Guidance to Help You Prepare with Confidence" — photo + 4 rows
export default function VcGuidance({ guidance }) {
  return (
    <section className="vc-guidance" aria-labelledby="vc-guide-title">
      <div className="vc-container vc-split">
        <div className="vc-photo vc-guide-photo">
          <Image src={guidance.image} alt={guidance.imageAlt} fill sizes="(max-width: 1024px) 100vw, 462px" className="vc-cover" />
          <p className="vc-light-caption">
            <span className="vc-light-caption-title">
              <HeadsetIcon className="vc-icon-14 vc-gold" />
              {guidance.captionTitle}
            </span>
            {guidance.captionText}
          </p>
        </div>

        <div>
          <p className="vc-eyebrow">Our Visa Assistance</p>
          <h2 id="vc-guide-title" className="vc-h2">Guidance to Help You Prepare with Confidence</h2>
          <p className="vc-intro vc-intro-left">
            Navigating bureaucratic consular hurdles requires exactness. Our advisory
            platform simplifies complex protocols into manageable, verified milestones.
          </p>

          <ul className="vc-guide-list">
            {guidance.items.map((item) => {
              const Icon = icons[item.icon];
              return (
                <li key={item.title}>
                  <span className={`vc-icon-box vc-tone-${item.tone}`}>{Icon && <Icon className="vc-icon-16" />}</span>
                  <span>
                    <span className="vc-guide-title">{item.title}</span>
                    <span className="vc-card-text">{item.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

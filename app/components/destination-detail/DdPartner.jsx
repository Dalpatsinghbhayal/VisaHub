import Image from "next/image";
import { BuildingIcon, CalendarCheckIcon, FileSearchIcon, ScaleIcon } from "../common/Icons";

const icons = { building: BuildingIcon, fileSearch: FileSearchIcon, calendarCheck: CalendarCheckIcon, scale: ScaleIcon };

// "Experience & Precision" — photo + 4 cards
export default function DdPartner({ partner }) {
  return (
    <section className="dd-partner" aria-labelledby="dd-partner-title">
      <div className="dd-container dd-split">
        <div className="dd-photo dd-partner-photo">
          <Image src={partner.image} alt={partner.imageAlt} fill sizes="(max-width: 1024px) 100vw, 462px" className="dd-cover" />
          <p className="dd-photo-caption">
            <span className="dd-photo-caption-title">{partner.captionTitle}</span>
            {partner.captionText}
          </p>
        </div>

        <div>
          <p className="dd-eyebrow">Your Visa Support Partner</p>
          <h2 id="dd-partner-title" className="dd-h2">{partner.title}</h2>
          <p className="dd-partner-text">{partner.text}</p>

          <div className="dd-partner-grid">
            {partner.items.map((item) => {
              const Icon = icons[item.icon];
              return (
                <article key={item.title} className="dd-card dd-partner-card">
                  {Icon && <Icon className="dd-icon-18 dd-navy" />}
                  <h3 className="dd-card-title">{item.title}</h3>
                  <p className="dd-card-text">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

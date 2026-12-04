import Image from "next/image";
import { BuildingIcon, CheckIcon, CompassIcon, StarCircleIcon, UsersIcon } from "../common/Icons";

const icons = { compass: CompassIcon, building: BuildingIcon, users: UsersIcon };

/* "What Is a Tourist Visa?" section.
   Short pages (no "about" data) show the service points instead. */
export default function VcAbout({ about, points = [], name }) {
  if (!about) {
    if (points.length === 0) return null;
    return (
      <section className="vc-about" aria-labelledby="vc-about-title">
        <div className="vc-container">
          <p className="vc-eyebrow">What We Help With</p>
          <h2 id="vc-about-title" className="vc-h2">{name} Assistance Includes</h2>
          <ul className="vc-points">
            {points.map((p) => (
              <li key={p}>
                <CheckIcon className="vc-icon-14" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className="vc-about" aria-labelledby="vc-about-title">
      <div className="vc-container vc-about-grid">
        <div>
          <p className="vc-eyebrow">{about.eyebrow}</p>
          <h2 id="vc-about-title" className="vc-h2">{about.title}</h2>
          <p className="vc-about-text">{about.text}</p>

          <div className="vc-about-cards">
            {about.items.map((item) => {
              const Icon = icons[item.icon];
              return (
                <article key={item.title} className="vc-about-card">
                  <span className="vc-icon-box vc-tone-blue">{Icon && <Icon className="vc-icon-16" />}</span>
                  <h3 className="vc-card-title">{item.title}</h3>
                  <p className="vc-card-text">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="vc-photo vc-about-photo">
          <Image src={about.image} alt={about.imageAlt} fill sizes="(max-width: 1024px) 100vw, 462px" className="vc-cover" />
          <p className="vc-dark-caption">
            <span className="vc-dark-caption-title">
              <StarCircleIcon className="vc-icon-14" />
              {about.captionTitle}
            </span>
            {about.captionText}
          </p>
        </div>
      </div>
    </section>
  );
}

import { MapIcon, PlaneIcon, StarCircleIcon, UsersIcon } from "../common/Icons";

const icons = { plane: PlaneIcon, map: MapIcon, users: UsersIcon, star: StarCircleIcon };

// "Planning a Trip for Leisure or Personal Travel?" — 4 cards
export default function VcPurposes({ purposes }) {
  if (purposes.length === 0) return null;

  return (
    <section className="vc-purposes" aria-labelledby="vc-purposes-title">
      <div className="vc-container">
        <div className="vc-center-head">
          <p className="vc-eyebrow">Travel Purpose Breakdown</p>
          <h2 id="vc-purposes-title" className="vc-h2">Planning a Trip for Leisure or Personal Travel?</h2>
          <p className="vc-intro">
            Discover how a tourist visa accommodates diverse recreational and
            family itineraries across sovereign territories.
          </p>
        </div>

        <div className="vc-purpose-grid">
          {purposes.map((p) => {
            const Icon = icons[p.icon];
            return (
              <article key={p.title} className="vc-card vc-purpose">
                <span className={`vc-icon-box vc-icon-box-lg vc-tone-${p.tone}`}>{Icon && <Icon className="vc-icon-18" />}</span>
                <h3 className="vc-card-title vc-purpose-title">{p.title}</h3>
                <p className="vc-card-text">{p.text}</p>
                <p className="vc-purpose-tag">{p.tag}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

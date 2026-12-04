import Link from "next/link";
import {
  ArrowIcon,
  BriefcaseIcon,
  ClipboardCheckIcon,
  GraduationIcon,
  LuggageIcon,
  PlaneIcon,
  StarCircleIcon,
} from "../common/Icons";

const icons = {
  luggage: LuggageIcon,
  briefcase: BriefcaseIcon,
  graduation: GraduationIcon,
  star: StarCircleIcon,
  plane: PlaneIcon,
  clipboard: ClipboardCheckIcon,
};

// "Available Visa Categories" — 6 cards
export default function DdCategories({ name, categories }) {
  if (categories.length === 0) return null;

  return (
    <section className="dd-categories" id="visa-categories" aria-labelledby="dd-cat-title">
      <div className="dd-container">
        <div className="dd-center-head">
          <p className="dd-eyebrow">Explore Your Options</p>
          <h2 id="dd-cat-title" className="dd-h2">Available Visa Categories for {name}</h2>
          <p className="dd-intro">Explore tailored visa pathways based on your travel purpose and entry regulations.</p>
        </div>

        <div className="dd-cat-grid">
          {categories.map((c) => {
            const Icon = icons[c.icon];
            return (
              <article key={c.title} className="dd-card dd-cat">
                <div className="dd-cat-top">
                  <span className={`dd-badge dd-badge-${c.tone}`}>{c.badge}</span>
                  {Icon && <Icon className={`dd-icon-22 ${c.icon === "star" ? "dd-gold" : ""}`} />}
                </div>
                <h3 className="dd-cat-title">{c.title}</h3>
                <p className="dd-card-text">{c.text}</p>
                <p className="dd-prereq">
                  <span className="dd-prereq-label">Key Prerequisite:</span>
                  {c.prerequisite}
                </p>
                <Link href={c.link.href} className="dd-link">
                  {c.link.label}
                  <ArrowIcon className="dd-icon-12" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

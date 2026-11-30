import Link from "next/link";
import Image from "next/image";
import { ArrowIcon } from "../common/Icons";

/* ---------- Featured (bada) card ka data ---------- */
const featured = {
  flag: "🇫🇷",
  country: "France",
  accessBadge: "29 Schengen Nations Access",
  ribbon: "Most Applied",
  eyebrow: "European Union Flagship",
  title: "France Schengen Visa",
  description: "Allows seamless movement across all 29 member nations without domestic internal border controls.",
  image: "/img/france.jpg",
  stats: [
    { label: "Visa Category", value: "Short-Stay Schengen" },
    { label: "Territory Access", value: "29 European Nations" },
    { label: "Lodgement Process", value: "Consular Biometrics" },
  ],
  tags: ["Tourist Visa", "Business Visitor", "Family Visit"],
  href: "/destinations/france",
};

/* ----------  card's data ---------- */
const destinations = [
  {
    flag: "🇬🇧",
    badge: "UK Standard",
    name: "United Kingdom",
    image: "/img/uk.jpg",
    description: "Standard Visitor Visa guidance for tourism, family visits, and short business trips.",
    category: "Standard Visitor",
    href: "/destinations/united-kingdom",
  },
  {
    flag: "🇯🇵",
    badge: "Japan",
    tag: { label: "e-Visa Eligible", variant: "blue" },
    name: "Japan (e-Visa)",
    image: "/img/japan.jpg",
    description: "Digital application assistance for eligible passport holders travelling for tourism.",
    category: "Electronic Visa",
    href: "/destinations/japan",
  },
  {
    flag: "🇦🇪",
    badge: "UAE",
    tag: { label: "Tourist Entry", variant: "gold" },
    name: "United Arab Emirates",
    image: "/img/uae.jpg",
    description:
      "Consular entry checklist and application facilitation for 30 and 60 day stays.",
    category: "Entry Permit",
    href: "/destinations/uae",
  },
  {
    flag: "🇸🇬",
    badge: "Singapore",
    name: "Singapore (e-Visa)",
    image: "/img/singapore.jpg",
    description: "Electronic entry visa submission support and document checklist review.",
    category: "Electronic Visa",
    href: "/destinations/singapore",
  },
];

export default function PopularDestinations() {
  return (
    <section className="pd-section">
      <div className="pd-container">
        {/* ================= Header ================= */}
        <div className="pd-header">
          <div>
            <p className="pd-eyebrow">
              <span className="pd-eyebrow-dot" aria-hidden="true" />
              Global Entry Hub
            </p>
            <h2 className="pd-title">Popular Destinations</h2>
          </div>
          <p className="pd-intro">
            Discover verified visa prerequisites, document turnarounds, and
            consular requirements curated for frequent travel hubs.
          </p>
        </div>

        {/* ================= Grid ================= */}
        <div className="pd-grid">
          {/* ---------- Featured card ---------- */}
          <article className="pd-featured">
            <div className="pd-featured-media">
              <Image
                src={featured.image}
                alt={`${featured.country} street with the Eiffel Tower`}
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="pd-img"
              />
              <div className="pd-featured-gradient" aria-hidden="true" />

              <div className="pd-featured-badges">
                <span className="pd-flag-pill">
                  <span aria-hidden="true">{featured.flag}</span>
                  {featured.country}
                </span>
                <span className="pd-access-pill">{featured.accessBadge}</span>
              </div>

              <span className="pd-ribbon">{featured.ribbon}</span>

              <div className="pd-featured-content">
                <p className="pd-featured-eyebrow">{featured.eyebrow}</p>
                <h3 className="pd-featured-title">{featured.title}</h3>
                <p className="pd-featured-desc">{featured.description}</p>
              </div>
            </div>

            <div className="pd-featured-body">
              <dl className="pd-stats">
                {featured.stats.map((s) => (
                  <div key={s.label} className="pd-stat">
                    <dt className="pd-stat-label">{s.label}</dt>
                    <dd className="pd-stat-value">{s.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="pd-featured-footer">
                <ul className="pd-tags">
                  {featured.tags.map((t, i) => (
                    <li
                      key={t}
                      className={`pd-tag ${i === 0 ? "pd-tag-primary" : ""}`}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <Link href={featured.href} className="pd-featured-link">
                  Explore {featured.country} Visa
                  <ArrowIcon className="pd-arrow" />
                </Link>
              </div>
            </div>
          </article>

          {/* ---------- 4  cards ---------- */}
          <div className="pd-cards">
            {destinations.map((d) => (
              <article key={d.name} className="pd-card">
                <div className="pd-card-media">
                  <Image
                    src={d.image}
                    alt={d.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                    className="pd-img"
                  />
                  <div className="pd-card-gradient" aria-hidden="true" />

                  <span className="pd-card-badge">
                    <span aria-hidden="true">{d.flag}</span>
                    {d.badge}
                  </span>

                  {d.tag && (
                    <span className={`pd-card-tag pd-card-tag-${d.tag.variant}`}>
                      {d.tag.label}
                    </span>
                  )}

                  <h3 className="pd-card-name">{d.name}</h3>
                </div>

                <div className="pd-card-body">
                  <p className="pd-card-desc">{d.description}</p>
                  <div className="pd-card-footer">
                    <p className="pd-card-category">
                      Category: <strong>{d.category}</strong>
                    </p>
                    <Link href={d.href} className="pd-card-link">
                      Explore Visa
                      <ArrowIcon className="pd-arrow-sm" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

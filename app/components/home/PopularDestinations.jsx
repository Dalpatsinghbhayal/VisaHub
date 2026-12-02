import Link from "next/link";
import Image from "next/image";
import { ArrowIcon } from "../common/Icons";
import { getPrefetchSetting } from "../../lib/routes";

// Featured destination data.
const featured = {
  flag: "🇫🇷",
  country: "France",
  accessBadge: "29 Schengen Nations Access",
  ribbon: "Most Applied",
  eyebrow: "European Union Flagship",
  title: "France Schengen Visa",
  description:
    "A short-stay Schengen visa may allow travel across participating Schengen countries, subject to the visa conditions and applicable rules.",
  image: "/img/france.jpg",
  stats: [
    { label: "Visa Category", value: "Short-Stay Schengen" },
    { label: "Territory Access", value: "29 European Nations" },
    { label: "Lodgement Process", value: "Consular Biometrics" },
  ],
  tags: ["Tourist Visa", "Business Visitor", "Family Visit"],
  href: "/destinations/france",
};

// Destination card data.
const destinations = [
  {
    flag: "🇬🇧",
    badge: "UK Standard",
    name: "United Kingdom",
    image: "/img/uk.jpg",
    description:
      "Standard Visitor Visa guidance for tourism, family visits, and short business trips.",
    category: "Standard Visitor",
    href: "/destinations/united-kingdom",
  },
  {
    flag: "🇯🇵",
    badge: "Japan",
    tag: { label: "e-Visa Eligible", variant: "blue" },
    name: "Japan (e-Visa)",
    image: "/img/japan.jpg",
    description:
      "Electronic visa application guidance and document checklist information for eligible travellers.",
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
      "Explore tourist entry requirements and application guidance for different stay durations.",
    category: "Entry Permit",
    href: "/destinations/uae",
  },
  {
    flag: "🇸🇬",
    badge: "Singapore",
    name: "Singapore (e-Visa)",
    image: "/img/singapore.jpg",
    description:
      "Electronic visa application guidance and document checklist review.",
    category: "Electronic Visa",
    href: "/destinations/singapore",
  },
];

export default function PopularDestinations() {
  return (
    <section className="pd-section" aria-labelledby="pd-title">
      <div className="pd-container">
        {/* Header */}
        <div className="pd-header">
          <div>
            <p className="pd-eyebrow">
              <span className="pd-eyebrow-dot" aria-hidden="true" />
              Global Entry Hub
            </p>

            <h2 className="pd-title" id="pd-title">
              Popular Destinations
            </h2>
          </div>

          <p className="pd-intro">
            Explore popular travel destinations and find information about visa
            categories, application requirements, and relevant travel
            guidelines.
          </p>
        </div>

        {/* Destination Grid */}
        <div className="pd-grid">
          {/* Featured Card */}
          <article className="pd-featured">
            <div className="pd-featured-media">
              <Image
                src={featured.image}
                alt={`${featured.country} and the Eiffel Tower`}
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
                {featured.stats.map((stat) => (
                  <div key={stat.label} className="pd-stat">
                    <dt className="pd-stat-label">{stat.label}</dt>

                    <dd className="pd-stat-value">{stat.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="pd-featured-footer">
                <ul className="pd-tags">
                  {featured.tags.map((tag, index) => (
                    <li
                      key={tag}
                      className={`pd-tag ${
                        index === 0 ? "pd-tag-primary" : ""
                      }`}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <Link
                  href={featured.href}
                  prefetch={getPrefetchSetting(featured.href)}
                  className="pd-featured-link"
                >
                  Explore {featured.country} Visa
                  <ArrowIcon className="pd-arrow" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          {/* Destination Cards */}
          <div className="pd-cards">
            {destinations.map((destination) => (
              <article key={destination.name} className="pd-card">
                <div className="pd-card-media">
                  <Image
                    src={destination.image}
                    alt={`${destination.name} destination`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                    className="pd-img"
                  />

                  <div className="pd-card-gradient" aria-hidden="true" />

                  <span className="pd-card-badge">
                    <span aria-hidden="true">{destination.flag}</span>
                    {destination.badge}
                  </span>

                  {destination.tag && (
                    <span
                      className={`pd-card-tag pd-card-tag-${destination.tag.variant}`}
                    >
                      {destination.tag.label}
                    </span>
                  )}

                  <h3 className="pd-card-name">{destination.name}</h3>
                </div>

                <div className="pd-card-body">
                  <p className="pd-card-desc">{destination.description}</p>

                  <div className="pd-card-footer">
                    <p className="pd-card-category">
                      Category: <strong>{destination.category}</strong>
                    </p>

                    <Link
                      href={destination.href}
                      prefetch={getPrefetchSetting(destination.href)}
                      className="pd-card-link"
                    >
                      Explore Visa
                      <ArrowIcon className="pd-arrow-sm" aria-hidden="true" />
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

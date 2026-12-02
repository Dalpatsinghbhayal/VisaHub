import { memo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowIcon,
  ChevronDownIcon,
  FolderSearchIcon,
  RefreshIcon,
  SearchIcon,
} from "../common/Icons";
import { getPrefetchSetting } from "../../lib/routes";

// Convert country names into URL-friendly slugs
const toSlug = (name) => name.toLowerCase().trim().replace(/\s+/g, "-");

// Destination Directory Component
function DestDirectory({
  countries = [],
  quickSearch,
  setQuickSearch,
  onClear,
}) {
  return (
    <section
      className="dest-directory"
      id="directory"
      aria-labelledby="dest-directory-title"
    >
      <div className="dest-container-wide">
        {/* Directory Header */}
        <div className="dest-dir-head">
          <div>
            <p className="dest-eyebrow dest-with-icon">
              <FolderSearchIcon className="dest-icon-14" aria-hidden="true" />
              Global Destination Directory
            </p>

            <h2 id="dest-directory-title" className="dest-h2">
              Find Your Next Destination.
            </h2>

            <p className="dest-intro">
              Comprehensive directory of verified country frameworks, entry
              eligibility requirements, and direct application pathways.
            </p>
          </div>

          {/* Destination Search */}
          <label className="dest-quick-search" htmlFor="destination-search">
            <span>Search Destinations:</span>

            <span className="dest-quick-box">
              <SearchIcon className="dest-icon-12" aria-hidden="true" />

              <input
                id="destination-search"
                type="search"
                placeholder="Search your destination country"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
              />

              <ChevronDownIcon className="dest-icon-12" aria-hidden="true" />
            </span>
          </label>
        </div>

        {/* Destination Cards or Empty State */}
        {countries.length === 0 ? (
          <div className="dest-empty">
            <p>No destinations match your filters.</p>

            <button type="button" className="dest-btn-clear" onClick={onClear}>
              Clear filters
            </button>
          </div>
        ) : (
          <div className="dest-dir-grid">
            {countries.map((c) => (
              <article key={c.name} className="dest-dir-card">
                {/* Destination Image */}
                <div className="dest-dir-media">
                  <Image
                    src={`/img/explore/countries/${toSlug(c.name)}.jpg`}
                    alt={`${c.name} destination`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 285px"
                    className="dest-cover"
                  />

                  <span className="dest-dir-flag">
                    <span aria-hidden="true">{c.flag}</span>
                    {c.name}
                  </span>

                  <span className="dest-dir-region">{c.region}</span>
                </div>

                {/* Destination Information */}
                <div className="dest-dir-body">
                  <div className="dest-dir-tags">
                    {c.tags?.[0] && (
                      <span className="dest-dir-tag-blue">{c.tags[0]}</span>
                    )}

                    {c.tags?.[1] && (
                      <span className="dest-dir-tag-grey">{c.tags[1]}</span>
                    )}
                  </div>

                  <h3 className="dest-dir-title">{c.name}</h3>

                  <p className="dest-dir-text">{c.text}</p>

                  <Link
                    href={`/destinations/${toSlug(c.name)}`}
                    prefetch={getPrefetchSetting(`/destinations/${toSlug(c.name)}`)}
                    className="dest-dir-link"
                    aria-label={`Explore visa options for ${c.name}`}
                  >
                    Explore Visa Options
                    <ArrowIcon className="dest-icon-14" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Directory Footer */}
        <div className="dest-load-more">
          <button
            type="button"
            className="dest-btn-outline"
            disabled
            aria-label="All currently available destinations are displayed"
          >
            <RefreshIcon className="dest-icon-14" aria-hidden="true" />
            Showing {countries.length} Destinations
          </button>

          <p>
            Need assistance with an unlisted sovereign jurisdiction?{" "}
            <Link href="/contact" prefetch={getPrefetchSetting("/contact")}>
              Contact Consular Desk
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default memo(DestDirectory);

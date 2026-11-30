import Link from "next/link";
import Image from "next/image";
import {
  ArrowIcon,
  ChevronDownIcon,
  FolderSearchIcon,
  RefreshIcon,
  SearchIcon,
} from "../common/Icons";

// "South Korea" -> "south-korea"
const toSlug = (name) => name.toLowerCase().replace(/ /g, "-");

export default function DestDirectory({
  countries,
  quickSearch,
  setQuickSearch,
  onClear,
}) {
  return (
    <section className="dest-directory" id="directory">
      <div className="dest-container-wide">
        <div className="dest-dir-head">
          <div>
            <p className="dest-eyebrow dest-with-icon">
              <FolderSearchIcon className="dest-icon-14" />
              Global Destination Directory
            </p>
            <h2 className="dest-h2">Find Your Next Destination.</h2>
            <p className="dest-intro">
              Comprehensive directory of verified country frameworks, entry
              eligibility requirements, and direct application pathways.
            </p>
          </div>

          <label className="dest-quick-search">
            <span>Search Destinations:</span>
            <span className="dest-quick-box">
              <SearchIcon className="dest-icon-12" />
              <input
                type="text"
                placeholder="Search your destination country"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
              />
              <ChevronDownIcon className="dest-icon-12" />
            </span>
          </label>
        </div>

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
                <div className="dest-dir-media">
                  {/* Photo: public/img/explore/countries/<naam>.jpg */}
                  <Image
                    src={`/img/explore/countries/${toSlug(c.name)}.jpg`}
                    alt={c.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 285px"
                    className="dest-cover"
                  />
                  <span className="dest-dir-flag">
                    <span>{c.flag}</span>
                    {c.name}
                  </span>
                  <span className="dest-dir-region">{c.region}</span>
                </div>

                <div className="dest-dir-body">
                  <div className="dest-dir-tags">
                    <span className="dest-dir-tag-blue">{c.tags[0]}</span>
                    <span className="dest-dir-tag-grey">{c.tags[1]}</span>
                  </div>
                  <h3 className="dest-dir-title">{c.name}</h3>
                  <p className="dest-dir-text">{c.text}</p>
                  <Link href={`/destinations/${toSlug(c.name)}`} className="dest-dir-link">
                    Explore Visa Options
                    <ArrowIcon className="dest-icon-14" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="dest-load-more">
          {/* All countries are currently listed here. More countries will be loaded once the API is integrated. */}
          <button type="button" className="dest-btn-outline">
            <RefreshIcon className="dest-icon-14" />
            Load More Destinations (Showing {countries.length} of 70+ Countries)
          </button>
          <p>
            Need assistance with an unlisted sovereign jurisdiction?{" "}
            <Link href="/contact">Contact Consular Desk</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

import { ArrowIcon, PlaneIcon, SearchIcon } from "../common/Icons";

// Fast search box. A plain GET form that opens the Help Center search:
// /help-center?q=japan#faq  (no JavaScript needed)
export default function NfSearch() {
  return (
    <form action="/help-center#faq" method="get" role="search" className="nf-search">
      <div className="nf-search-head">
        <label htmlFor="nf-q" className="nf-search-label">
          <PlaneIcon className="nf-icon-14" />
          Looking for a Specific Destination or Visa Dossier?
        </label>
        <span className="nf-search-tag">Fast Search</span>
      </div>

      <div className="nf-search-row">
        <div className="nf-search-box">
          <SearchIcon className="nf-icon-16" />
          <input
            id="nf-q"
            type="search"
            name="q"
            maxLength={80}
            placeholder="e.g. Japan eVisa, Schengen 90-day, United Kingdom"
            className="nf-search-input"
          />
        </div>
        <button type="submit" className="nf-search-btn">
          Find Route
          <ArrowIcon className="nf-icon-14" />
        </button>
      </div>
    </form>
  );
}

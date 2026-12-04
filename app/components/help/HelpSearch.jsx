import { ArrowIcon, SearchIcon } from "../common/Icons";
import { PAGE_URL } from "./data";

// Hero search bar. A normal GET form: it opens /help-center?q=...#faq
// and the FAQ section filters on the server (no JavaScript needed).
export default function HelpSearch({ query = "" }) {
  return (
    <form action={`${PAGE_URL}#faq`} method="get" role="search" className="hc-search">
      <SearchIcon className="hc-search-icon" />
      <input
        type="search"
        name="q"
        defaultValue={query}
        maxLength={80}
        placeholder="Search visa questions, documents or destinations..."
        aria-label="Search the Help Center"
        className="hc-search-input"
      />
      <button type="submit" className="hc-search-btn">
        Search FAQ
        <ArrowIcon className="hc-icon-14" />
      </button>
    </form>
  );
}

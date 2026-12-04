import Link from "next/link";
import { ChevronRightIcon, HeadsetIcon, ListCheckIcon, PhoneIcon } from "../../common/Icons";
import ShareActions from "./ShareActions";

/* Right column: table of contents, advisor card, share icons.
   It sticks to the top while the article scrolls (CSS position: sticky). */
export default function ArticleSidebar({ post }) {
  return (
    <aside className="bd-sidebar" aria-label="Article tools">
      {post.sections.length > 0 && (
        <nav className="bd-side-card bd-toc" aria-labelledby="bd-toc-title">
          <div className="bd-toc-head">
            <p id="bd-toc-title" className="bd-toc-title">
              <ListCheckIcon className="bd-icon-14" />
              In This Article
            </p>
            <span className="bd-toc-count">{post.sections.length} sections</span>
          </div>
          <ol className="bd-toc-list">
            {post.sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  {String(i + 1).padStart(2, "0")}. {s.toc}
                  <ChevronRightIcon className="bd-icon-10" />
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div className="bd-side-card bd-advisor">
        <div className="bd-advisor-head">
          <span className="bd-advisor-icon">
            <HeadsetIcon className="bd-icon-18" />
          </span>
          <div>
            <p className="bd-advisor-title">Need 1-on-1 Assistance?</p>
            <p className="bd-advisor-sub">Diplomatic Mobility Officer On Standby</p>
          </div>
        </div>
        <p className="bd-advisor-text">
          Have an impending departure or complex jurisdictional itinerary? Our
          consular desk verifies documentation within 4 business hours.
        </p>
        <a href="tel:+18008472482" className="bd-phone">
          <PhoneIcon className="bd-icon-14" />
          +1 (800) 847-2482
          <span className="bd-online" aria-label="Available now" />
        </a>
        <Link href="/contact" className="bd-advisor-btn">Speak to an Advisor</Link>
      </div>

      <div className="bd-side-card bd-share">
        <p className="bd-share-title">Share Intelligence</p>
        <ShareActions title={post.title} variant="sidebar" />
      </div>
    </aside>
  );
}

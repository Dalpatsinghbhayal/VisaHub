import Link from "next/link";
import {
  ArrowIcon,
  ClipboardCheckIcon,
  NetworkIcon,
  CopyIcon,
  GlobeIcon,
  FileSearchIcon,
  HeadsetIcon,
} from "../common/Icons";
import { categories, helpHref } from "./data";

const icons = {
  clipboard: ClipboardCheckIcon,
  network: NetworkIcon,
  folders: CopyIcon,
  globe: GlobeIcon,
  search: FileSearchIcon,
  headset: HeadsetIcon,
};

// 6 category cards. Each link opens the FAQ filtered by that topic.
export default function HelpCategories() {
  return (
    <section className="hc-categories" aria-labelledby="hc-cat-title">
      <div className="hc-container">
        <div className="hc-center-head">
          <p className="hc-eyebrow">Browse Help Topics</p>
          <h2 id="hc-cat-title" className="hc-h2">Find Help by Category</h2>
          <p className="hc-intro">
            Choose a topic to explore relevant questions, procedural details, and diplomatic advisories.
          </p>
        </div>

        <div className="hc-cat-grid">
          {categories.map((item) => {
            const Icon = icons[item.icon];
            return (
              <article key={item.topic} className="hc-card">
                <div className="hc-card-top">
                  <span className="hc-icon-box"><Icon className="hc-icon-20" /></span>
                  <span className="hc-count">{item.articles} Articles</span>
                </div>
                <h3 className="hc-card-title">{item.title}</h3>
                <p className="hc-card-text">{item.text}</p>
                <Link href={helpHref({ topic: item.topic })} className="hc-card-link">
                  {item.link}
                  <ArrowIcon className="hc-icon-14" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
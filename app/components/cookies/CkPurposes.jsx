import { GlobeIcon, BookmarkIcon, TrendIcon, SparkleIcon } from "../common/Icons";
import { purposes } from "./data";

const icons = { globe: GlobeIcon, bookmark: BookmarkIcon, trend: TrendIcon, sparkle: SparkleIcon };

// "How Cookies Help Us Improve Your Experience" — 4 columns
export default function CkPurposes() {
  return (
    <section className="ck-purposes" aria-labelledby="ck-purpose-title">
      <div className="ck-container">
        <p className="ck-eyebrow">Cookie Purpose</p>
        <h2 id="ck-purpose-title" className="ck-h2 ck-h2-wide">How Cookies Help Us Improve Your Experience</h2>

        <div className="ck-purpose-grid">
          {purposes.map((item) => {
            const Icon = icons[item.icon];
            return (
              <article key={item.title}>
                <span className="ck-icon-box"><Icon className="ck-icon-18" /></span>
                <h3 className="ck-purpose-title">{item.title}</h3>
                <p className="ck-purpose-text">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

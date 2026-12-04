import Link from "next/link";
import {
  ArrowIcon,
  GlobeSearchIcon,
  BadgeCheckIcon,
  RouteIcon,
  QuestionBubbleIcon,
} from "../common/Icons";
import { resources } from "./data";

const icons = {
  globeSearch: GlobeSearchIcon,
  badge: BadgeCheckIcon,
  route: RouteIcon,
  question: QuestionBubbleIcon,
};

// 4 cards linking to other main pages
export default function HelpResources() {
  return (
    <section className="hc-resources" aria-labelledby="hc-res-title">
      <div className="hc-container">
        <div className="hc-center-head">
          <p className="hc-eyebrow">Explore More</p>
          <h2 id="hc-res-title" className="hc-h2">Helpful Resources for Your Visa Journey</h2>
          <p className="hc-intro">
            Essential pathways and sovereign intelligence to expedite your travel approvals.
          </p>
        </div>

        <div className="hc-res-grid">
          {resources.map((item) => {
            const Icon = icons[item.icon];
            return (
              <article key={item.title} className="hc-card hc-res-card">
                <span className="hc-icon-box"><Icon className="hc-icon-20" /></span>
                <h3 className="hc-card-title">{item.title}</h3>
                <p className="hc-card-text">{item.text}</p>
                <Link href={item.href} className="hc-card-link">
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

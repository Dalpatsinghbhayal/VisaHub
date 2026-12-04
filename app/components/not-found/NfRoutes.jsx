import Link from "next/link";
import { ArrowIcon, HomeIcon, GlobeIcon, BadgeIdIcon, ListCheckIcon } from "../common/Icons";
import { routes } from "./data";

const icons = { home: HomeIcon, globe: GlobeIcon, badge: BadgeIdIcon, list: ListCheckIcon };

// 4 cards that send the visitor to the main pages
export default function NfRoutes() {
  return (
    <section className="nf-routes" aria-labelledby="nf-routes-title">
      <div className="nf-container">
        <div className="nf-routes-head">
          <div>
            <p className="nf-eyebrow">Where would you like to go?</p>
            <h2 id="nf-routes-title" className="nf-h2">Let&rsquo;s Get You Back on Track</h2>
          </div>
          <p className="nf-routes-intro">
            Select an authorized consular route below to continue your submission, view
            required entry documentation, or track an active file.
          </p>
        </div>

        <div className="nf-route-grid">
          {routes.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <article key={item.title} className="nf-route">
                <span className="nf-route-icon"><Icon className="nf-icon-20" /></span>
                <div className="nf-route-top">
                  <h3 className="nf-route-title">{item.title}</h3>
                  <span className="nf-route-num">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <p className="nf-route-text">{item.text}</p>
                <Link href={item.href} className="nf-route-link">
                  {item.link}
                  <ArrowIcon className="nf-icon-14" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

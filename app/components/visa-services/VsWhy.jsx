import { BadgeCheckIcon, FileTextIcon, ListCheckIcon, UserCheckIcon } from "../common/Icons";
import { advantages } from "./data";

const whyIcons = [FileTextIcon, ListCheckIcon, UserCheckIcon, BadgeCheckIcon];

export default function VsWhy() {
  return (
    <section className="svc-why" aria-labelledby="svc-why-title">
      <div className="svc-container">
        <div className="svc-why-head">
          <p className="svc-eyebrow">The Visa Hub Advantage</p>
          <h2 id="svc-why-title" className="svc-h2 svc-h2-bold">
            Support That Makes Your Visa Journey Clearer.
          </h2>
          <p className="svc-intro">
            Structured frameworks designed to remove ambiguity, prevent
            compliance mistakes, and streamline consular readiness.
          </p>
        </div>

        <div className="svc-why-grid">
          {advantages.map((item, i) => {
            const Icon = whyIcons[i];
            return (
              <article
                key={item.title}
                className={`svc-why-card ${item.highlight ? "svc-why-gold" : ""}`}
              >
                <span className="svc-why-icon">
                  <Icon className="svc-icon-20" />
                </span>
                <h3 className="svc-why-title">{item.title}</h3>
                <p className="svc-why-text">{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

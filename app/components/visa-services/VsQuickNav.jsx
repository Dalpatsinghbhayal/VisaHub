import Link from "next/link";
import { ArrowIcon } from "../common/Icons";
import { services } from "./data";

/* Six shortcut cards. Each one jumps to its service section
   on the same page using an anchor link (#tourist, #business...). */
export default function VsQuickNav() {
  return (
    <section className="svc-nav" aria-labelledby="svc-nav-title">
      <div className="svc-container">
        <div className="svc-nav-head">
          <div>
            <p className="svc-eyebrow">Service Navigation</p>
            <h2 id="svc-nav-title" className="svc-h2">
              Find the Right Visa Service
            </h2>
          </div>
          <p className="svc-nav-text">
            Explore specialized visa assistance structured directly around your
            travel mandate and timeline.
          </p>
        </div>

        <nav className="svc-nav-grid" aria-label="Visa service categories">
          {services.map((s) => (
            <Link
              key={s.id}
              href={`#${s.id}`}
              className={`svc-nav-card ${s.highlight ? "svc-nav-card-gold" : ""}`}
            >
              <span className="svc-nav-icon">
                <s.Icon className="svc-icon-18" />
              </span>
              <span>
                <span className="svc-nav-title">{s.navLabel}</span>
                <span className="svc-nav-link">
                  {s.navLink || "Explore"}
                  <ArrowIcon className="svc-icon-10" />
                </span>
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

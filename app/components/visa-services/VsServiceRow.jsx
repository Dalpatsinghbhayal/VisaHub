import Link from "next/link";
import Image from "next/image";
import { ArrowIcon, CheckCircleIcon } from "../common/Icons";
import { getPrefetchSetting } from "../../lib/routes";

/* One service section. The page renders this 6 times.
   "index" decides the zig-zag layout and background colour:
   even index -> text left / image right (white background)
   odd index  -> image left / text right (grey background)   */
export default function VsServiceRow({ service, index }) {
  const isReversed = index % 2 === 1;

  return (
    <section
      id={service.id}
      className={`svc-row ${isReversed ? "svc-row-alt" : ""}`}
      aria-labelledby={`${service.id}-title`}
    >
      <div className="svc-container svc-row-grid">
        {/* ---------- Text ---------- */}
        <div className="svc-row-text">
          <p className="svc-row-eyebrow">{service.eyebrow}</p>
          <h2 id={`${service.id}-title`} className="svc-row-title">
            {service.title}
          </h2>
          <p className="svc-row-desc">{service.text}</p>

          <ul className="svc-points">
            {service.points.map((point) => (
              <li key={point}>
                <CheckCircleIcon className="svc-icon-17" />
                {point}
              </li>
            ))}
          </ul>

          <Link
            href={service.href}
            prefetch={getPrefetchSetting(service.href)}
            className={`svc-btn ${service.highlight ? "svc-btn-yellow" : "svc-btn-blue"}`}
          >
            {service.button}
            <ArrowIcon className="svc-icon-12" />
          </Link>
        </div>

        {/* ---------- Image ---------- */}
        <div className="svc-row-photo">
          {/* No "priority": below-the-fold images load lazily (default) */}
          <Image
            src={`/img/visa-services/${service.id}.jpg`}
            alt={service.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="svc-cover"
          />
          <span
            className={`svc-photo-badge svc-badge-${service.badge.position} svc-badge-${service.badge.style}`}
          >
            {service.badge.text}
          </span>
        </div>
      </div>
    </section>
  );
}

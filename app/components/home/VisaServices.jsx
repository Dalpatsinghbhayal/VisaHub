import Link from "next/link";
import {
  ArrowIcon,
  BadgeIdIcon,
  BriefcaseIcon,
  CheckCircleIcon,
  GraduationIcon,
  LuggageIcon,
  PlaneConnectIcon,
  QuestionBubbleIcon,
  StarCircleIcon,
} from "../common/Icons";

/* ---------- Services ka data ---------- */
const services = [
  {
    title: "Tourist Visa",
    description: "Comprehensive vacation and family visit filings, flight reservation assistance, lodging vouchers, and appointment coordination.",
    Icon: LuggageIcon,
    featured: true,
    badge: "Most Requested",
    points: ["Schengen, UK, US, Japan & more", "Itinerary drafting support"],
    footerLabel: "Standard & e-Visa Coverage",
    href: "/visa-services/tourist",
  },
  {
    title: "Business Visa",
    description: "Dedicated facilitation for trade delegations, international congresses, sponsor letters, and multi-entry client meetings.",
    Icon: BriefcaseIcon,
    featured: true,
    badge: "Corporate Priority",
    points: ["Corporate invitation checks", "Expedited filing pathways"],
    footerLabel: "Priority Commercial Desk",
    href: "/visa-services/business",
  },
  {
    title: "Student Visa",
    description: "Guidance for university CAS/I-20 documentation, proof of finances, tuition receipts, and consular student interview prep.",
    Icon: GraduationIcon,
    footerLabel: "Undergrad & Postgrad",
    linkText: "Learn More",
    href: "/visa-services/student",
  },
  {
    title: "Work Visa",
    description: "Employment clearances, skilled migration frameworks, labor attestations, and corporate cross-border transfers.",
    Icon: BadgeIdIcon,
    footerLabel: "Permits & Authorizations",
    linkText: "Learn More",
    href: "/visa-services/work",
  },
  {
    title: "Transit Visa",
    description: "Fast turnarounds for stopovers, terminal switches, and short layovers exceeding airside limits in Europe, UK, and the Middle East.",
    Icon: PlaneConnectIcon,
    footerLabel: "Rapid Clearance",
    linkText: "Learn More",
    href: "/visa-services/transit",
  },
  {
    title: "Visa Consultation",
    description:"Personalized advisory sessions with senior visa specialists to address previous refusals, urgent timelines, or complex multi-leg trips.",
    Icon: QuestionBubbleIcon,
    footerLabel: "Confidential 1-on-1",
    linkText: "Book Session",
    href: "/visa-services/consultation",
  },
];

export default function VisaServices() {
  return (
    <section className="vs-section" id="visa-services">
      <div className="vs-container">
        {/* ================= Header ================= */}
        <div className="vs-header">
          <div>
            <span className="vs-pill">
              <StarCircleIcon className="vs-pill-icon" />
              Tailored Solutions
            </span>
            <h2 className="vs-title">Visa Services</h2>
          </div>
          <p className="vs-intro">
            Structured guidance designed around your travel intent, from
            straightforward leisure e-Visas to intricate long-stay permits.
          </p>
        </div>

        {/* ================= Cards ================= */}
        <div className="vs-grid">
          {services.map((s) => (
            <article
              key={s.title}
              className={`vs-card ${s.featured ? "vs-card-featured" : ""}`}
            >
              <div className="vs-card-top">
                <div className="vs-card-head">
                  <div className="vs-icon-box">
                    <s.Icon className="vs-icon" />
                  </div>
                  {s.badge && <span className="vs-badge">{s.badge}</span>}
                </div>

                <h3 className="vs-card-title">{s.title}</h3>
                <p className="vs-card-desc">{s.description}</p>

                {s.points && (
                  <ul className="vs-points">
                    {s.points.map((p) => (
                      <li key={p}>
                        <CheckCircleIcon className="vs-point-icon" />
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="vs-card-footer">
                <span className="vs-footer-label">{s.footerLabel}</span>

                {s.featured ? (
                  <Link
                    href={s.href}
                    className="vs-round-btn"
                    aria-label={`Explore ${s.title}`}
                  >
                    <ArrowIcon className="vs-round-icon" />
                  </Link>
                ) : (
                  <Link href={s.href} className="vs-link">
                    {s.linkText}
                    <ArrowIcon className="vs-link-icon" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

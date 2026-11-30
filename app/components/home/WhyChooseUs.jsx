import {
  BadgeCheckIcon,
  HeadsetIcon,  
  ListCheckIcon,
  RouteIcon,
} from "../common/Icons";

/* ---------- Features ka data ---------- */
const features = [
  {
    number: "01",
    title: "Expert Visa Guidance",
    description: "Direct access to consular specialists and up-to-date embassy guidelines to ensure complete application readiness.",
    tag: "Consular Specialists",
    Icon: BadgeCheckIcon,
  },
  {
    number: "02",
    title: "Document Preparation Support",
    description: "Pre-submission verification, dossier audit, and checklist accuracy to eliminate omissions before appointment day.",
    tag: "Zero Omission Guarantee",
    Icon: ListCheckIcon,
  },
  {
    number: "03",
    title: "Step-by-Step Application Assistance",
    description: "Structured workflow navigating eligibility requirements, official forms, certified translations, and biometric scheduling.",
    tag: "Real-Time Updates",
    Icon: RouteIcon,
  },
  {
    number: "04",
    title: "Dedicated Customer Support",
    description: "Proactive milestone updates and multi-channel assistance for all your visa queries via phone, WhatsApp, and priority email.",
    tag: "Dedicated Desk Advisor",
    Icon: HeadsetIcon,
  },
];

/* ---------- Stats ka data ---------- */
const stats = [
  { value: "98.4%", label: "Application Acceptance Rate" },
  { value: "120,000+", label: "Visas Processed Worldwide" },
  { value: "84+", label: "Consular Jurisdictions" },
  { value: "4.9 / 5.0", label: "Client Satisfaction Score" },
];

export default function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="why-container">
        {/* ================= Header ================= */}
        <div className="why-header">
          <span className="why-pill">
            <span className="why-pill-dot" aria-hidden="true" />
            Our Commitment
          </span>
          <h2 className="why-title">Why Choose The Visa Hub?</h2>
          <p className="why-intro">
            Your international journey deserves reliable guidance, transparent
            processes, and dedicated assistance at every step.
          </p>
        </div>

        {/* ================= Feature cards ================= */}
        <div className="why-grid">
          {features.map(({ number, title, description, tag, Icon }) => (
            <article key={number} className="why-card">
              <div>
                <div className="why-card-head">
                  <div className="why-icon-box">
                    <Icon className="why-icon" />
                  </div>
                  <span className="why-number" aria-hidden="true">
                    {number}
                  </span>
                </div>
                <h3 className="why-card-title">{title}</h3>
                <p className="why-card-desc">{description}</p>
              </div>

              <div className="why-card-footer">
                <BadgeCheckIcon className="why-tag-icon" />
                {tag}
              </div>
            </article>
          ))}
        </div>

        {/* ================= Stats ================= */}
        <dl className="why-stats">
          {stats.map((s) => (
            <div key={s.label} className="why-stat">
              <dt className="why-stat-label">{s.label}</dt>
              <dd className="why-stat-value">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

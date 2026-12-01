import {
  BadgeCheckIcon,
  HeadsetIcon,
  ListCheckIcon,
  RouteIcon,
} from "../common/Icons";

/* Feature card data */
const features = [
  {
    number: "01",
    title: "Expert Visa Guidance",
    description:
      "Get guidance on visa requirements, application procedures, and relevant embassy guidelines to help prepare your application.",
    tag: "Visa Guidance",
    Icon: BadgeCheckIcon,
  },
  {
    number: "02",
    title: "Document Preparation Support",
    description:
      "Get assistance with document preparation, application checklists, and reviewing your documents before submission.",
    tag: "Document Assistance",
    Icon: ListCheckIcon,
  },
  {
    number: "03",
    title: "Step-by-Step Application Assistance",
    description:
      "Understand the application process, eligibility requirements, official forms, and appointment procedures.",
    tag: "Application Support",
    Icon: RouteIcon,
  },
  {
    number: "04",
    title: "Dedicated Customer Support",
    description:
      "Get assistance with your visa-related queries through available support channels, including phone and email.",
    tag: "Customer Support",
    Icon: HeadsetIcon,
  },
];

/* Statistics data */
const stats = [
  { value: "98.4%", label: "Application Acceptance Rate" },
  { value: "120,000+", label: "Visas Processed Worldwide" },
  { value: "84+", label: "Consular Jurisdictions" },
  { value: "4.9 / 5.0", label: "Client Satisfaction Score" },
];

export default function WhyChooseUs() {
  return (
    <section className="why-section" aria-labelledby="why-title">
      <div className="why-container">
        {/* Section header */}
        <div className="why-header">
          <span className="why-pill">
            <span className="why-pill-dot" aria-hidden="true" />
            Our Commitment
          </span>

          <h2 id="why-title" className="why-title">
            Why Choose The Visa Hub?
          </h2>

          <p className="why-intro">
            Your international journey deserves reliable guidance, transparent
            processes, and dedicated assistance at every step.
          </p>
        </div>

        {/* Feature cards */}
        <div className="why-grid">
          {features.map(({ number, title, description, tag, Icon }) => (
            <article key={number} className="why-card">
              <div>
                <div className="why-card-head">
                  <div className="why-icon-box">
                    <Icon className="why-icon" aria-hidden="true" />
                  </div>

                  <span className="why-number" aria-hidden="true">
                    {number}
                  </span>
                </div>

                <h3 className="why-card-title">{title}</h3>

                <p className="why-card-desc">{description}</p>
              </div>

              <div className="why-card-footer">
                <BadgeCheckIcon className="why-tag-icon" aria-hidden="true" />
                <span>{tag}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Statistics */}
        <dl className="why-stats">
          {stats.map(({ value, label }) => (
            <div key={label} className="why-stat">
              <dt className="why-stat-label">{label}</dt>
              <dd className="why-stat-value">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

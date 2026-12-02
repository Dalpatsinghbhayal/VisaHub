import Link from "next/link";
import { getPrefetchSetting } from "../../lib/routes";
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

// Define the available visa services.
const services = [
  {
    title: "Tourist Visa",
    description:
      "Guidance for tourism and family visit applications, including itinerary preparation, accommodation documentation, and appointment information.",
    Icon: LuggageIcon,
    featured: true,
    badge: "Most Requested",
    points: ["Schengen, UK, US, Japan & more", "Itinerary preparation support"],
    footerLabel: "Standard & e-Visa Guidance",
    href: "/visa-services/tourist",
  },
  {
    title: "Business Visa",
    description:
      "Application guidance for business visits, trade delegations, international conferences, invitation letters, and client meetings.",
    Icon: BriefcaseIcon,
    featured: true,
    badge: "Corporate Services",
    points: [
      "Corporate invitation document guidance",
      "Business application assistance",
    ],
    footerLabel: "Business Visa Guidance",
    href: "/visa-services/business",
  },
  {
    title: "Student Visa",
    description:
      "Guidance on university admission documents, financial evidence, tuition receipts, and student visa application preparation.",
    Icon: GraduationIcon,
    footerLabel: "Undergrad & Postgrad",
    linkText: "Learn More",
    href: "/visa-services/student",
  },
  {
    title: "Work Visa",
    description:
      "Information and application guidance for employment permits, skilled migration requirements, and international work opportunities.",
    Icon: BadgeIdIcon,
    footerLabel: "Permits & Authorizations",
    linkText: "Learn More",
    href: "/visa-services/work",
  },
  {
    title: "Transit Visa",
    description:
      "Guidance for airport transit, terminal changes, and short stopovers based on destination-specific transit requirements.",
    Icon: PlaneConnectIcon,
    footerLabel: "Transit Visa Guidance",
    linkText: "Learn More",
    href: "/visa-services/transit",
  },
  {
    title: "Visa Consultation",
    description:
      "Personalized consultation to discuss previous refusals, application timelines, and complex international travel plans.",
    Icon: QuestionBubbleIcon,
    footerLabel: "Confidential 1-on-1",
    linkText: "Book Session",
    href: "/visa-services/consultation",
  },
];

export default function VisaServices() {
  return (
    <section
      className="vs-section"
      id="visa-services"
      aria-labelledby="vs-title"
    >
      <div className="vs-container">
        {/* Header */}
        <div className="vs-header">
          <div>
            <span className="vs-pill">
              <StarCircleIcon className="vs-pill-icon" aria-hidden="true" />
              Tailored Solutions
            </span>

            <h2 className="vs-title" id="vs-title">
              Visa Services
            </h2>
          </div>

          <p className="vs-intro">
            Explore visa guidance based on your travel purpose, from short-term
            tourism to student and work visa applications.
          </p>
        </div>

        {/* Service Cards */}
        <div className="vs-grid">
          {services.map((service) => {
            const ServiceIcon = service.Icon;

            return (
              <article
                key={service.title}
                className={`vs-card ${
                  service.featured ? "vs-card-featured" : ""
                }`}
              >
                <div className="vs-card-top">
                  <div className="vs-card-head">
                    <div className="vs-icon-box">
                      <ServiceIcon className="vs-icon" aria-hidden="true" />
                    </div>

                    {service.badge && (
                      <span className="vs-badge">{service.badge}</span>
                    )}
                  </div>

                  <h3 className="vs-card-title">{service.title}</h3>

                  <p className="vs-card-desc">{service.description}</p>

                  {service.points && (
                    <ul className="vs-points">
                      {service.points.map((point) => (
                        <li key={point}>
                          <CheckCircleIcon
                            className="vs-point-icon"
                            aria-hidden="true"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="vs-card-footer">
                  <span className="vs-footer-label">{service.footerLabel}</span>

                  {service.featured ? (
                    <Link
                      href={service.href}
                      prefetch={getPrefetchSetting(service.href)}
                      className="vs-round-btn"
                      aria-label={`Explore ${service.title}`}
                    >
                      <ArrowIcon className="vs-round-icon" aria-hidden="true" />
                    </Link>
                  ) : (
                    <Link
                      href={service.href}
                      prefetch={getPrefetchSetting(service.href)}
                      className="vs-link"
                    >
                      {service.linkText}
                      <ArrowIcon className="vs-link-icon" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

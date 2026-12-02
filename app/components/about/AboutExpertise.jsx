import Link from "next/link";
import { getPrefetchSetting } from "../../lib/routes";
import {
  ArrowIcon,
  BadgeCheckIcon,
  DocumentCheckIcon,
  FileTextIcon,
  HeadsetIcon,
  ListCheckIcon,
} from "../common/Icons";

// Define the available visa guidance services
const services = [
  {
    number: "01",
    title: "Visa Information & Guidance",
    text: "Understand destination-specific visa categories, seasonal entry mandates, eligible durations of stay, and embassy interview prerequisites.",
    Icon: FileTextIcon,
  },
  {
    number: "02",
    title: "Document Preparation",
    text: "Get assistance with tailored document checklists, financial sponsorship proofs, hotel reservations, and travel insurance clearances.",
    Icon: DocumentCheckIcon,
  },
  {
    number: "03",
    title: "Application Assistance",
    text: "Receive step-by-step guidance throughout electronic and consular submissions, appointment slot scheduling, and fee lodgements.",
    Icon: ListCheckIcon,
  },
  {
    number: "04",
    title: "Personalised Support",
    text: "Get prompt answers to urgent filing questions, transit visa conditions, and consular clarifications adapted directly to your nationality.",
    Icon: HeadsetIcon,
  },
];

export default function AboutExpertise() {
  return (
    <section
      className="about-expertise"
      aria-labelledby="about-expertise-title"
    >
      <div className="about-container">
        {/* Section Introduction */}
        <p className="about-eyebrow">What We Do Best</p>

        <h2 id="about-expertise-title" className="about-h2">
          Visa Guidance That Makes Every Step Clearer.
        </h2>

        <div className="about-exp-grid">
          {/* Left Section: Service Information */}
          <div className="about-exp-panel">
            <div>
              <span className="about-exp-tag">
                <BadgeCheckIcon className="about-icon-14" aria-hidden="true" />
                Proprietary Methodology
              </span>

              <h3 className="about-exp-title">
                Structured Consular Assistance Framework
              </h3>

              <p className="about-exp-text">
                Visa applications fail most often due to misaligned document
                formatting, mismatched booking proofs, and outdated embassy
                requirement forms.
              </p>

              <p className="about-exp-text">
                Our four-tier evaluation process cross-references official
                jurisdictional mandates to ensure your application submission is
                precise, complete, and fully aligned before submission.
              </p>
            </div>

            {/* Service Accuracy and Workflow Link */}
            <div className="about-exp-bottom">
              <div>
                <p className="about-exp-number">99.4%</p>
                <p className="about-exp-number-label">
                  Pre-submission Accuracy
                </p>
              </div>

              <Link
                href="/how-it-works"
                prefetch={getPrefetchSetting("/how-it-works")}
                className="about-exp-btn"
              >
                View Workflow
                <ArrowIcon className="about-icon-14" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Section: Service Cards */}
          <div className="about-exp-cards">
            {services.map((item) => {
              const ServiceIcon = item.Icon;

              return (
                <article key={item.number} className="about-exp-card">
                  <div className="about-exp-card-top">
                    <div className="about-exp-icon">
                      <ServiceIcon
                        className="about-icon-18"
                        aria-hidden="true"
                      />
                    </div>

                    <span className="about-exp-card-number">{item.number}</span>
                  </div>

                  <h4 className="about-exp-card-title">{item.title}</h4>

                  <p className="about-exp-card-text">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

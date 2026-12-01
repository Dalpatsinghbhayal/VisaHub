import {
  ChecklistIcon,
  FileUploadIcon,
  GlobeSearchIcon,
  HeadsetIcon,
} from "../common/Icons";

// Define the steps displayed in the process section.
const steps = [
  {
    number: "01",
    title: "Select Destination",
    description:
      "Choose your travel destination and nationality to explore relevant requirements, fees, and photo guidelines.",
    Icon: GlobeSearchIcon,
  },
  {
    number: "02",
    title: "Choose Visa Type",
    description:
      "Explore tourist, business, student, or transit visa categories based on your travel purpose.",
    Icon: ChecklistIcon,
    featured: true,
  },
  {
    number: "03",
    title: "Check & Apply",
    description:
      "Review the relevant document checklist, complete the required forms, and prepare your supporting documents.",
    Icon: FileUploadIcon,
  },
  {
    number: "04",
    title: "Consular Assistance",
    description:
      "Get guidance with application preparation, biometrics appointments where applicable, and application status updates where available.",
    Icon: HeadsetIcon,
  },
];

export default function HowItWorks() {
  return (
    <section
      className="hiw-section"
      id="how-it-works"
      aria-labelledby="hiw-title"
    >
      <div className="hiw-container">
        {/* Header */}
        <div className="hiw-header">
          <span className="hiw-pill">
            <span className="hiw-pill-dot" aria-hidden="true" />
            Connected Process Flow
          </span>

          <h2 className="hiw-title" id="hiw-title">
            How It Works
          </h2>

          <p className="hiw-intro">
            Follow a clear process from selecting your destination to preparing
            your visa application.
          </p>
        </div>

        {/* Process Steps */}
        <div className="hiw-steps-wrap">
          <div className="hiw-line" aria-hidden="true" />

          <ol className="hiw-steps">
            {steps.map((step) => {
              const StepIcon = step.Icon;

              return (
                <li
                  key={step.number}
                  className={`hiw-step ${
                    step.featured ? "hiw-step-featured" : ""
                  }`}
                >
                  <div className="hiw-icon-box">
                    <StepIcon className="hiw-icon" aria-hidden="true" />
                  </div>

                  <span className="hiw-badge">Step {step.number}</span>

                  <h3 className="hiw-step-title">{step.title}</h3>

                  <p className="hiw-step-desc">{step.description}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

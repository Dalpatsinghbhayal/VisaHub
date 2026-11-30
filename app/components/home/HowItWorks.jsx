import { ChecklistIcon,  FileUploadIcon, GlobeSearchIcon, HeadsetIcon,} from "../common/Icons";

/* ---------- Steps ka data ---------- */
const steps = [
  {
    number: "01",
    title: "Select Destination",
    description:
      "Choose your travel destination and nationality to reveal exact requirements, fees, and photo guidelines.",
    Icon: GlobeSearchIcon,
  },
  {
    number: "02",
    title: "Choose Visa Type",
    description:
      "Filter between tourist, corporate business, higher education, or transit based on your itinerary.",
    Icon: ChecklistIcon,
    featured: true, // highlight this step
  },
  {
    number: "03",
    title: "Check & Apply",
    description:
      "Review your personalized document checklist, fill in standardized forms, and upload required credentials.",
    Icon: FileUploadIcon,
  },
  {
    number: "04",
    title: "Consular Assistance",
    description:
      "Receive expert pre-verification, biometrics slot scheduling assistance, and live status milestone updates.",
    Icon: HeadsetIcon,
  },
];

export default function HowItWorks() {
  return (
    <section className="hiw-section" id="how-it-works">
      <div className="hiw-container">
        {/* ================= Header ================= */}
        <div className="hiw-header">
          <span className="hiw-pill">
            <span className="hiw-pill-dot" aria-hidden="true" />
            Connected Process Flow
          </span>
          <h2 className="hiw-title">How It Works</h2>
          <p className="hiw-intro">
            From initial passport check to official consulate lodgement, every
            phase is engineered for accuracy and clarity.
          </p>
        </div>

        {/* ================= Steps ================= */}
        <div className="hiw-steps-wrap">
          <div className="hiw-line" aria-hidden="true" />

          <ol className="hiw-steps">
            {steps.map(({ number, title, description, Icon, featured }) => (
              <li
                key={number}
                className={`hiw-step ${featured ? "hiw-step-featured" : ""}`}
              >
                <div className="hiw-icon-box">
                  <Icon className="hiw-icon" />
                </div>
                <span className="hiw-badge">Step {number}</span>
                <h3 className="hiw-step-title">{title}</h3>
                <p className="hiw-step-desc">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

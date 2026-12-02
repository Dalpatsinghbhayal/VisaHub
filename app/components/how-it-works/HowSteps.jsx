import Link from "next/link";
import { getPrefetchSetting } from "../../lib/routes";
import {
  ArrowIcon,
  BriefcaseIcon,
  CheckCircleIcon,
  DoubleCheckIcon,
  FolderCogIcon,
  GlobeIcon,
  GraduationIcon,
  ListCheckIcon,
  PlaneConnectIcon,
  SendIcon,
  ShapesIcon,
  ShieldIcon,
  TrendIcon,
} from "../common/Icons";
import { steps } from "./data";

// Maps the icon name in data.js to an icon component
const icons = {
  globe: GlobeIcon,
  shapes: ShapesIcon,
  list: ListCheckIcon,
  folder: FolderCogIcon,
  send: SendIcon,
  trend: TrendIcon,
};

/* The small preview box inside each card.
   Each step shows a different mini-UI, chosen by "type". */
function StepWidget({ type }) {
  if (type === "destinations") {
    return (
      <div className="how-widget">
        <p className="how-widget-label">Top Destinations</p>
        <div className="how-chip-row">
          {["Schengen Zone", "United Kingdom", "Japan e-Visa", "UAE Entry"].map((d) => (
            <span key={d} className="how-chip">{d}</span>
          ))}
        </div>
      </div>
    );
  }

  if (type === "categories") {
    const cats = [
      { label: "Tourist", Icon: PlaneConnectIcon },
      { label: "Business", Icon: BriefcaseIcon },
      { label: "Student", Icon: GraduationIcon },
    ];
    return (
      <div className="how-widget how-cat-grid">
        {cats.map(({ label, Icon }) => (
          <span key={label} className="how-cat">
            <Icon className="how-icon-14" />
            {label}
          </span>
        ))}
      </div>
    );
  }

  if (type === "checklist") {
    const rows = [
      ["6-Mo Passport", "Valid"],
      ["Biometrics Spec", "Ready"],
      ["Financial Solvency", "Check"],
    ];
    return (
      <ul className="how-widget how-check-list">
        {rows.map(([name, state]) => (
          <li key={name}>
            <span>
              <CheckCircleIcon className="how-icon-12" />
              {name}
            </span>
            <span className="how-check-state">{state}</span>
          </li>
        ))}
      </ul>
    );
  }

  if (type === "quality") {
    return (
      <div className="how-widget how-quality">
        <ShieldIcon className="how-icon-16" />
        <span>
          <span className="how-quality-title">Dossier Quality Standard</span>
          <span className="how-quality-sub">Min. 300 DPI • Multi-page PDF/A</span>
        </span>
        <DoubleCheckIcon className="how-icon-16 how-quality-tick" />
      </div>
    );
  }

  if (type === "progress") {
    return (
      <div className="how-widget how-progress">
        <div className="how-progress-head">
          <span>Pre-Submission Check</span>
          <span className="how-progress-value">100% Passed</span>
        </div>
        <div className="how-progress-bar" role="progressbar" aria-valuenow={100} aria-valuemin={0} aria-valuemax={100} aria-label="Pre-submission check" />
      </div>
    );
  }

  // type === "status"
  return (
    <div className="how-widget how-status">
      <span>
        <span className="how-status-ref">Ref: TVH-9482-LHR</span>
        <span className="how-status-sub">Status: Under Consular Review</span>
      </span>
      <span className="how-status-badge">Active</span>
    </div>
  );
}

export default function HowSteps() {
  return (
    <section className="how-steps" id="steps" aria-labelledby="how-steps-title">
      <div className="how-container">
        <div className="how-center-head">
          <p className="how-eyebrow">Your Application Process</p>
          <h2 id="how-steps-title" className="how-h2">
            Six Steps Towards Your Next Journey
          </h2>
          <p className="how-intro">
            Understand how to move through the visa assistance process, from
            choosing your destination to following your application updates.
          </p>
        </div>

        <ol className="how-steps-grid">
          {steps.map((step) => {
            const Icon = icons[step.icon];
            return (
              <li key={step.number} className="how-step">
                <div className="how-step-top">
                  <span className="how-step-number" aria-hidden="true">{step.number}</span>
                  <span className="how-step-icon">
                    <Icon className="how-icon-16" />
                  </span>
                </div>
                <h3 className="how-step-title">{step.title}</h3>
                <p className="how-step-text">{step.text}</p>
                <StepWidget type={step.widget} />
                <Link
                  href={step.link.href}
                  prefetch={getPrefetchSetting(step.link.href)}
                  className="how-step-link"
                >
                  {step.link.label}
                  <ArrowIcon className="how-icon-12" />
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

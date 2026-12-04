import { CheckIcon, EyeIcon, InfoIcon } from "../common/Icons";

// "Your Application Journey" — 4 milestones
export default function TrackJourney({ journey, currentStep }) {
  return (
    <div className="tr-card tr-journey">
      <div className="tr-journey-head">
        <div>
          <p className="tr-eyebrow">Progression Matrix</p>
          <h3 className="tr-card-heading">Your Application Journey</h3>
        </div>
        <p className="tr-step-count">Step {currentStep + 1} of {journey.length} Active</p>
      </div>

      <ol className="tr-steps">
        {journey.map((step, i) => {
          const state = i < currentStep ? "done" : i === currentStep ? "active" : "todo";
          return (
            <li key={step.title} className={`tr-step tr-step-${state}`} aria-current={state === "active" ? "step" : undefined}>
              <span className="tr-step-box" aria-hidden="true">
                {state === "done" && <CheckIcon className="tr-icon-14" />}
                {state === "active" && <EyeIcon className="tr-icon-16" />}
                {state === "todo" && String(i + 1).padStart(2, "0")}
              </span>
              <p className="tr-step-date">{step.date}</p>
              <p className="tr-step-title">{step.title}</p>
              <p className="tr-step-text">{step.text}</p>
            </li>
          );
        })}
      </ol>

      <p className="tr-note">
        <InfoIcon className="tr-icon-14" />
        <span>
          <strong>Consular Authority Protocol Note:</strong> Timelines reflect standard
          consular service milestones. Sovereign immigration authorities and consular
          posts retain sole discretionary autonomy over issuance terms, supplemental
          interviews, and processing speed.
        </span>
      </p>
    </div>
  );
}

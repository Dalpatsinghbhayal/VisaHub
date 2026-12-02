import {
  ClipboardCheckIcon,
  FileTextIcon,
  GlobeSearchIcon,
  ListCheckIcon,
} from "../common/Icons";
import { steps } from "./data";

const stepIcons = [GlobeSearchIcon, ListCheckIcon, FileTextIcon, ClipboardCheckIcon];

export default function VsSteps() {
  return (
    <section className="svc-steps" aria-labelledby="svc-steps-title">
      <div className="svc-container">
        <div className="svc-center-head svc-center-narrow">
          <p className="svc-eyebrow">Your Application Journey</p>
          <h2 id="svc-steps-title" className="svc-h2 svc-h2-bold">
            Guidance at Every Step.
          </h2>
          <p className="svc-intro">
            A systematic consular workflow engineered to remove ambiguity and
            prevent unnecessary processing delays.
          </p>
        </div>

        <ol className="svc-steps-grid">
          {steps.map((step, i) => {
            const Icon = stepIcons[i];
            return (
              <li
                key={step.number}
                className={`svc-step ${step.highlight ? "svc-step-gold" : ""}`}
              >
                <div className="svc-step-top">
                  <span className="svc-step-number" aria-hidden="true">
                    {step.number}
                  </span>
                  <span className="svc-step-icon">
                    <Icon className="svc-icon-17" />
                  </span>
                </div>
                <h3 className="svc-step-title">{step.title}</h3>
                <p className="svc-step-text">{step.text}</p>
                <p className="svc-step-tag">{step.tag}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

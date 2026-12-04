import { CheckIcon } from "../common/Icons";
import { steps } from "./data";

// Progress bar with 6 numbered steps
export default function ApplyStepper({ current }) {
  const percent = (current / (steps.length - 1)) * 100;

  return (
    <div className="ap-stepper">
      {/* grey line + blue filled part */}
      <div className="ap-step-line" aria-hidden="true">
        <span style={{ width: `${Math.max(percent, 8)}%` }} />
      </div>
      <ol className="ap-steps">
        {steps.map((label, i) => {
          const state = i < current ? "done" : i === current ? "active" : "todo";
          return (
            <li key={label} className={`ap-step ap-step-${state}`} aria-current={i === current ? "step" : undefined}>
              <span className="ap-step-num">
                {state === "done" ? <CheckIcon className="ap-icon-14" /> : i + 1}
              </span>
              <span className="ap-step-label">{label}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

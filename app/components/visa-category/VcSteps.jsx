import { ChecklistIcon, CopyIcon, FingerprintIcon, MapPinIcon, StarCircleIcon } from "../common/Icons";

const icons = { pin: MapPinIcon, checklist: ChecklistIcon, copy: CopyIcon, fingerprint: FingerprintIcon, star: StarCircleIcon };

// "Your Tourist Visa Application in Simple Steps" — 5 cards
export default function VcSteps({ name, steps }) {
  if (steps.length === 0) return null;

  return (
    <section className="vc-steps" aria-labelledby="vc-steps-title">
      <div className="vc-container">
        <div className="vc-center-head">
          <p className="vc-eyebrow">Your Application Journey</p>
          <h2 id="vc-steps-title" className="vc-h2">Your {name} Application in Simple Steps</h2>
          <p className="vc-intro">
            A transparent, structured procedure designed to ensure consular
            compliance from preliminary check to issuance.
          </p>
        </div>

        <ol className="vc-step-grid">
          {steps.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <li key={s.title} className="vc-card vc-step">
                <p className="vc-step-label">Step {String(i + 1).padStart(2, "0")}</p>
                <h3 className="vc-card-title vc-step-title">{s.title}</h3>
                <p className="vc-card-text">{s.text}</p>
                {Icon && <Icon className="vc-icon-18 vc-step-icon" />}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

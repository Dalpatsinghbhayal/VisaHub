// "How to Apply" — 5 numbered steps
export default function DdSteps({ name, steps }) {
  if (steps.length === 0) return null;

  return (
    <section className="dd-steps" aria-labelledby="dd-steps-title">
      <div className="dd-container">
        <div className="dd-center-head">
          <p className="dd-eyebrow">Your Application Journey</p>
          <h2 id="dd-steps-title" className="dd-h2">How to Apply for a {name} Visa</h2>
          <p className="dd-intro">
            A transparent, structured workflow engineered to guide you from
            category selection to consular receipt.
          </p>
        </div>

        <ol className="dd-step-grid">
          {steps.map((step, i) => {
            const last = i === steps.length - 1;
            return (
              <li key={step.title} className="dd-card dd-step">
                <span className={`dd-step-num ${last ? "dd-step-num-gold" : ""}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="dd-card-title">{step.title}</h3>
                <p className="dd-card-text">{step.text}</p>
                <p className={`dd-step-foot ${last ? "dd-step-foot-gold" : ""}`}>
                  {last ? "Completion" : `Step ${i + 1} of ${steps.length}`}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

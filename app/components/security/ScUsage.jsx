import { usageSteps } from "./data";

// "Understanding How Your Information Is Used" — 4 numbered cards
export default function ScUsage() {
  return (
    <section className="sc-section sc-bg-light" aria-labelledby="sc-usage-title">
      <div className="sc-container">
        <div className="sc-head-split">
          <div>
            <p className="sc-eyebrow">Process &amp; Protocol</p>
            <h2 id="sc-usage-title" className="sc-h2">Understanding How Your Information Is Used.</h2>
          </div>
          <p className="sc-intro sc-intro-side">
            When you contact The Visa Hub or use its services, certain information may be provided
            to help us understand and respond to your requirements.
          </p>
        </div>

        <ol className="sc-grid-4 sc-steps">
          {usageSteps.map((step, index) => (
            <li key={step.title} className="sc-card sc-card-tall">
              <span className="sc-step-num">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="sc-card-title">{step.title}</h3>
              <p className="sc-card-text">{step.text}</p>
              <span className="sc-step-line" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

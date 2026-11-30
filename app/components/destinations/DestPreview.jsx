import {
  BadgeCheckIcon,
  ClipboardCheckIcon,
  InfoIcon,
  ListCheckIcon,
  ShapesIcon,
} from "../common/Icons";

const steps = [
  {
    title: "1. Visa Types",
    text: "Explore available visa categories for your selected destination, from short-term leisure permits to multiannual corporate credentials.",
    Icon: ShapesIcon,
  },
  {
    title: "2. Requirements",
    text: "Understand relevant consular guidelines and eligibility criteria including passport validity windows and biometric appointments.",
    Icon: BadgeCheckIcon,
  },
  {
    title: "3. Document Checklist",
    text: "Discover exact document requirements tailored to your travel category, bank statement thresholds, and formal invitation templates.",
    Icon: ListCheckIcon,
  },
  {
    title: "4. Application Guidance",
    text: "Receive structured next steps, pre-verification, and assistance from specialists prior to submitting your formal application.",
    Icon: ClipboardCheckIcon,
  },
];

export default function DestPreview() {
  return (
    <section className="dest-preview">
      <div className="dest-container-wide">
        <div className="dest-preview-head">
          <p className="dest-eyebrow dest-with-icon">
            <InfoIcon className="dest-icon-14" />
            Destination Detail Preview
          </p>
          <h2 className="dest-h2">Everything You Need to Know Before You Apply.</h2>
          <p className="dest-intro">
            Our structured visa intelligence breaks down jurisdictional
            complexity into actionable, verified stages.
          </p>
        </div>

        <div className="dest-prev-grid">
          {steps.map((s) => (
            <article key={s.title} className="dest-prev-card">
              <div className="dest-prev-icon">
                <s.Icon className="dest-icon-22" />
              </div>
              <h3 className="dest-prev-title">{s.title}</h3>
              <p className="dest-prev-text">{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

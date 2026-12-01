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
    text: "Explore available visa categories for your selected destination, including short-term tourism, business, and other travel purposes.",
    Icon: ShapesIcon,
  },
  {
    title: "2. Requirements",
    text: "Understand relevant visa guidelines and eligibility criteria, including passport validity requirements and biometric appointments where applicable.",
    Icon: BadgeCheckIcon,
  },
  {
    title: "3. Document Checklist",
    text: "Review the documents required for your travel category, such as financial evidence, supporting documents, and invitation letters where applicable.",
    Icon: ListCheckIcon,
  },
  {
    title: "4. Application Guidance",
    text: "Follow the application steps and get guidance on preparing your documents before submitting your formal application.",
    Icon: ClipboardCheckIcon,
  },
];

export default function DestPreview() {
  return (
    <section className="dest-preview" aria-labelledby="dest-preview-title">
      <div className="dest-container-wide">
        <div className="dest-preview-head">
          <p className="dest-eyebrow dest-with-icon">
            <InfoIcon className="dest-icon-14" aria-hidden="true" />
            Destination Detail Preview
          </p>

          <h2 className="dest-h2" id="dest-preview-title">
            Everything You Need to Know Before You Apply.
          </h2>

          <p className="dest-intro">
            Our structured visa guidance helps break down destination
            requirements into clear and actionable steps.
          </p>
        </div>

        <div className="dest-prev-grid">
          {steps.map((step) => {
            const StepIcon = step.Icon;

            return (
              <article key={step.title} className="dest-prev-card">
                <div className="dest-prev-icon">
                  <StepIcon className="dest-icon-22" aria-hidden="true" />
                </div>

                <h3 className="dest-prev-title">{step.title}</h3>

                <p className="dest-prev-text">{step.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

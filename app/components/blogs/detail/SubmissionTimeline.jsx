// "T-90 / T-45 / T-15" submission plan
export default function SubmissionTimeline({ title, steps }) {
  return (
    <div className="bd-timeline">
      <p className="bd-timeline-title">{title}</p>
      <ol className="bd-timeline-list">
        {steps.map((step, i) => (
          <li key={step.mark}>
            <p className="bd-timeline-head">
              <span className={`bd-mark bd-mark-${i + 1}`}>{step.mark}</span>
              {step.label}
            </p>
            <p className="bd-timeline-text">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

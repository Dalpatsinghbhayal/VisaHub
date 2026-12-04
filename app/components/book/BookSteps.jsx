import { CalendarIcon, ClipboardCheckIcon, SignalIcon } from "../common/Icons";
import { bookingSteps } from "./data";

const icons = { clipboard: ClipboardCheckIcon, calendar: CalendarIcon, signal: SignalIcon };

// "Booking Your Consultation Is Simple" — 3 steps
export default function BookSteps() {
  return (
    <section className="bk-steps" aria-labelledby="bk-steps-title">
      <div className="bk-container">
        <div className="bk-center-head">
          <p className="bk-eyebrow">Your Consultation Journey</p>
          <h2 id="bk-steps-title" className="bk-h2">Booking Your Consultation Is Simple</h2>
          <p className="bk-intro">Direct, structured guidance planned around your travel timeline and legal requirements.</p>
        </div>

        <ol className="bk-step-grid">
          {bookingSteps.map((step, i) => {
            const Icon = icons[step.icon];
            return (
              <li key={step.title} className="bk-step">
                <div className="bk-step-top">
                  <span className={`bk-step-num bk-num-${step.tone}`}>{String(i + 1).padStart(2, "0")}</span>
                  <Icon className={`bk-icon-22 bk-step-icon-${step.tone}`} />
                </div>
                <p className={`bk-step-label bk-label-${step.tone}`}>{step.label}</p>
                <h3 className="bk-card-title">{step.title}</h3>
                <p className="bk-card-text">{step.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

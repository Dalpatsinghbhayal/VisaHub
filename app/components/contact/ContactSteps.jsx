import { ArchiveIcon, EditFileIcon, PlaneIcon, QuestionBubbleIcon } from "../common/Icons";
import { stages } from "./data";

const icons = { plane: PlaneIcon, archive: ArchiveIcon, edit: EditFileIcon, question: QuestionBubbleIcon };

// "We're Here for Every Step of Your Journey." — 4 stage cards
export default function ContactSteps() {
  return (
    <section className="ct-steps" aria-labelledby="ct-steps-title">
      <div className="ct-container">
        <p className="ct-eyebrow ct-left">Timely Support</p>
        <h2 id="ct-steps-title" className="ct-h2 ct-left">We&apos;re Here for Every Step of Your Journey.</h2>
        <p className="ct-steps-text">
          Whether you are researching entry requirements months ahead or
          clarifying consular formalities before submission.
        </p>

        <ol className="ct-stage-grid">
          {stages.map((stage, i) => {
            const Icon = icons[stage.icon];
            return (
              <li key={stage.title} className="ct-card ct-stage">
                <p className="ct-stage-label">Stage {String(i + 1).padStart(2, "0")}</p>
                <span className="ct-icon-box ct-icon-box-grey">
                  <Icon className="ct-icon-16" />
                </span>
                <h3 className="ct-card-title">{stage.title}</h3>
                <p className="ct-card-text">{stage.text}</p>
                <p className="ct-stage-footer">{stage.footer}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

import { BriefcaseIcon, BuildingIcon, GraduationIcon, PlaneConnectIcon, PlaneIcon, QuestionBubbleIcon } from "../common/Icons";
import { topics } from "./data";

const icons = { plane: PlaneIcon, briefcase: BriefcaseIcon, graduation: GraduationIcon, building: BuildingIcon, transit: PlaneConnectIcon, question: QuestionBubbleIcon };

// "Consultation for Every Travel Purpose" — 6 cards
export default function BookTopics() {
  return (
    <section className="bk-topics" aria-labelledby="bk-topics-title">
      <div className="bk-container">
        <div className="bk-center-head">
          <p className="bk-eyebrow">Consultation Topics</p>
          <h2 id="bk-topics-title" className="bk-h2">Consultation for Every Travel Purpose</h2>
          <p className="bk-intro">
            Whether leisure, corporate commitments, or academic opportunities, our
            sovereign immigration specialists have you covered.
          </p>
        </div>

        <div className="bk-topic-grid">
          {topics.map((t) => {
            const Icon = icons[t.icon];
            return (
              <article key={t.title} className="bk-topic">
                <span className="bk-icon-box bk-icon-box-light bk-icon-box-lg"><Icon className="bk-icon-18" /></span>
                <h3 className="bk-card-title">{t.title}</h3>
                <p className="bk-card-text">{t.text}</p>
                <p className="bk-topic-tags">{t.tags}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

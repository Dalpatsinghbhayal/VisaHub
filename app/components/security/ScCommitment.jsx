import { EyeIcon, FolderCogIcon, ChatIcon, ScaleIcon } from "../common/Icons";
import { commitments } from "./data";

const icons = { eye: EyeIcon, folder: FolderCogIcon, chat: ChatIcon, scale: ScaleIcon };

// "Building Trust Through Responsible Practices" — 4 principle cards
export default function ScCommitment() {
  return (
    <section className="sc-section sc-bg-grey" aria-labelledby="sc-commit-title">
      <div className="sc-container">
        <div className="sc-head">
          <p className="sc-eyebrow">Our Commitment</p>
          <h2 id="sc-commit-title" className="sc-h2">Building Trust Through Responsible Practices.</h2>
          <p className="sc-intro">
            We aim to provide a transparent and responsible experience for visitors and customers
            seeking visa-related information and assistance.
          </p>
        </div>

        <div className="sc-grid-4">
          {commitments.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <article key={item.title} className="sc-card sc-card-tall">
                <span className="sc-icon-box"><Icon className="sc-icon-20" /></span>
                <h3 className="sc-card-title">{item.title}</h3>
                <p className="sc-card-text">{item.text}</p>
                <p className="sc-card-foot">Principle {String(index + 1).padStart(2, "0")}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

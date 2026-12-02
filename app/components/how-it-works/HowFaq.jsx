import { ChevronDownIcon } from "../common/Icons";
import { faqs } from "./data";

/* Native <details>/<summary> accordion:
   open/close and keyboard support come from the browser,
   so no JavaScript is shipped for this section. */
export default function HowFaq() {
  return (
    <section className="how-faq" aria-labelledby="how-faq-title">
      <div className="how-container">
        <div className="how-center-head">
          <p className="how-eyebrow">Help &amp; Clarity</p>
          <h2 id="how-faq-title" className="how-h2">Questions About the Visa Process?</h2>
          <p className="how-intro">
            Find transparent answers regarding our procedures, document
            preparation, and consular assistance.
          </p>
        </div>

        <div className="how-faq-list">
          {faqs.map((item) => (
            <details key={item.question} className="how-faq-item">
              <summary className="how-faq-question">
                {item.question}
                <ChevronDownIcon className="how-faq-icon" />
              </summary>
              <p className="how-faq-answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

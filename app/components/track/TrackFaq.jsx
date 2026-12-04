import { ChevronDownIcon } from "../common/Icons";
import { faqs } from "./data";

// Native <details>/<summary> accordion (no JavaScript)
export default function TrackFaq() {
  return (
    <section className="tr-faq" aria-labelledby="tr-faq-title">
      <div className="tr-container">
        <div className="tr-center-head">
          <p className="tr-eyebrow">Knowledge Archive</p>
          <h2 id="tr-faq-title" className="tr-h2">Tracking Questions &amp; Consular Protocol</h2>
          <p className="tr-intro">
            Answers to standard questions regarding status refreshes, document
            requests, and embassy authority guidelines.
          </p>
        </div>

        <div className="tr-faq-list">
          {faqs.map((item) => (
            <details key={item.question} className="tr-faq-item">
              <summary className="tr-faq-question">
                {item.question}
                <ChevronDownIcon className="tr-faq-icon" />
              </summary>
              <p className="tr-faq-answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

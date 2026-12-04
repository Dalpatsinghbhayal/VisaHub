import { ChevronDownIcon } from "../common/Icons";
import { faqs } from "./data";

// Native <details>/<summary> accordion (no JavaScript)
export default function ApplyFaq() {
  return (
    <section className="ap-faq" aria-labelledby="ap-faq-title">
      <div className="ap-container">
        <div className="ap-center-head">
          <p className="ap-eyebrow">Consular Knowledge Base</p>
          <h2 id="ap-faq-title" className="ap-h2">Frequently Asked Questions About Applying</h2>
          <p className="ap-intro">Clear answers to guide you through your visa filing process and sovereign entry requirements.</p>
        </div>

        <div className="ap-faq-list">
          {faqs.map((item) => (
            <details key={item.question} className="ap-faq-item">
              <summary className="ap-faq-question">
                {item.question}
                <ChevronDownIcon className="ap-faq-icon" />
              </summary>
              <p className="ap-faq-answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

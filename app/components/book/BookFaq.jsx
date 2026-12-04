import { ChevronDownIcon } from "../common/Icons";
import { faqs } from "./data";

// Native <details>/<summary> accordion (no JavaScript)
export default function BookFaq() {
  return (
    <section className="bk-faq" aria-labelledby="bk-faq-title">
      <div className="bk-container">
        <div className="bk-center-head">
          <p className="bk-eyebrow">Booking Support</p>
          <h2 id="bk-faq-title" className="bk-h2">Questions About Your Consultation?</h2>
          <p className="bk-intro">Everything you need to know about our consular advisory process, scheduling, and scope.</p>
        </div>

        <div className="bk-faq-list">
          {faqs.map((item) => (
            <details key={item.question} className="bk-faq-item">
              <summary className="bk-faq-question">
                {item.question}
                <ChevronDownIcon className="bk-faq-icon" />
              </summary>
              <p className="bk-faq-answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

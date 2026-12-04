import { ChevronDownIcon } from "../common/Icons";
import { faqs } from "./data";

/* Native <details>/<summary> accordion:
   no JavaScript, keyboard support built in. */
export default function ContactFaq() {
  return (
    <section className="ct-faq" aria-labelledby="ct-faq-title">
      <div className="ct-container">
        <div className="ct-center-head">
          <p className="ct-eyebrow">Help &amp; Support</p>
          <h2 id="ct-faq-title" className="ct-h2">Frequently Asked Questions</h2>
          <p className="ct-intro">Find answers to common questions about contacting our team.</p>
        </div>

        <div className="ct-faq-list">
          {faqs.map((item, i) => (
            <details key={item.question} className="ct-faq-item">
              <summary className="ct-faq-question">
                {i + 1}. {item.question}
                <ChevronDownIcon className="ct-faq-icon" />
              </summary>
              <p className="ct-faq-answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

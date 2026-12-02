import { PlusIcon } from "../common/Icons";
import { faqs } from "./data";

/* FAQ accordion built with the native <details>/<summary> elements.
   The browser handles open/close and keyboard support,
   so this component needs no JavaScript and no "use client". */
export default function VsFaq() {
  return (
    <section className="svc-faq" aria-labelledby="svc-faq-title">
      <div className="svc-container">
        <div className="svc-center-head">
          <p className="svc-eyebrow">Frequently Asked Questions</p>
          <h2 id="svc-faq-title" className="svc-h2 svc-h2-bold">
            Visa Services &amp; Requirements FAQ
          </h2>
          <p className="svc-intro">
            Everything you need to know about our service categories,
            requirements, and consular assistance.
          </p>
        </div>

        <div className="svc-faq-list">
          {faqs.map((item) => (
            <details key={item.question} className="svc-faq-item">
              <summary className="svc-faq-question">
                {item.question}
                <PlusIcon className="svc-faq-icon" />
              </summary>
              <p className="svc-faq-answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ChevronDownIcon } from "../common/Icons";

/* Native <details>/<summary> accordion:
   no JavaScript, keyboard support built in. */
export default function DdFaq({ title, faqs }) {
  if (faqs.length === 0) return null;

  return (
    <section className="dd-faq" aria-labelledby="dd-faq-title">
      <div className="dd-container">
        <div className="dd-center-head dd-faq-head">
          <p className="dd-eyebrow">Destination Visa FAQs</p>
          <h2 id="dd-faq-title" className="dd-h2">{title}</h2>
          <p className="dd-intro">
            Authoritative clarity on common consular queries, stay durations,
            and financial requirements.
          </p>
        </div>

        <div className="dd-faq-list">
          {faqs.map((item) => (
            <details key={item.question} className="dd-faq-item">
              <summary className="dd-faq-question">
                {item.question}
                <ChevronDownIcon className="dd-faq-icon" />
              </summary>
              <p className="dd-faq-answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ChevronDownIcon } from "../common/Icons";

/* Native <details>/<summary> accordion (no JavaScript).
   The first question starts open, like the design. */
export default function VcFaq({ title, faqs }) {
  if (faqs.length === 0) return null;

  return (
    <section className="vc-faq" aria-labelledby="vc-faq-title">
      <div className="vc-container">
        <div className="vc-center-head vc-faq-head">
          <p className="vc-eyebrow">Help &amp; Clarity</p>
          <h2 id="vc-faq-title" className="vc-h2">{title}</h2>
          <p className="vc-intro">
            Find straightforward answers regarding tourist entry clearance,
            paperwork validity, and lodgement protocols.
          </p>
        </div>

        <div className="vc-faq-list">
          {faqs.map((item, i) => (
            <details key={item.question} className="vc-faq-item" open={i === 0}>
              <summary className="vc-faq-question">
                {item.question}
                <ChevronDownIcon className="vc-faq-icon" />
              </summary>
              <p className="vc-faq-answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

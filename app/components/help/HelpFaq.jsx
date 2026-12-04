import Link from "next/link";
import { ChevronDownIcon } from "../common/Icons";
import { topics, filterFaqs, helpHref } from "./data";

// FAQ with topic tabs. Tabs are plain links (?topic=...), the list is
// filtered on the server, and each answer uses native <details>.
export default function HelpFaq({ topic = "all", query = "" }) {
  const list = filterFaqs(topic, query);

  return (
    <section id="faq" className="hc-faq" aria-labelledby="hc-faq-title">
      <div className="hc-container">
        <div className="hc-faq-head">
          <div>
            <p className="hc-eyebrow">Popular Questions</p>
            <h2 id="hc-faq-title" className="hc-h2">Frequently Asked Questions</h2>
          </div>
          <p className="hc-faq-intro">
            Explore answers to common questions about visa services, bureaucratic
            procedures, and application preparation.
          </p>
        </div>

        <nav className="hc-tabs" aria-label="FAQ topics">
          {topics.map((t) => (
            <Link
              key={t.id}
              href={helpHref({ topic: t.id, query })}
              className={t.id === topic ? "hc-tab hc-tab-active" : "hc-tab"}
              aria-current={t.id === topic ? "page" : undefined}
            >
              {t.label}
            </Link>
          ))}
        </nav>

        {query && (
          <p className="hc-result" role="status">
            {list.length} {list.length === 1 ? "result" : "results"} for “{query}”
            <Link href={helpHref({ topic })} className="hc-clear">Clear search</Link>
          </p>
        )}

        {list.length > 0 ? (
          <div className="hc-faq-list">
            {list.map((item) => (
              <details key={item.code} className="hc-faq-item">
                <summary className="hc-faq-question">
                  <span className="hc-code">{item.code}</span>
                  <span className="hc-faq-text">{item.question}</span>
                  <span className="hc-faq-toggle" aria-hidden="true">
                    <ChevronDownIcon className="hc-icon-14" />
                  </span>
                </summary>
                <p className="hc-faq-answer">{item.answer}</p>
              </details>
            ))}
          </div>
        ) : (
          <div className="hc-empty">
            <p>No questions match your search. Try other words, or ask our team directly.</p>
            <Link href="/contact" className="hc-btn hc-btn-yellow">Contact Our Team</Link>
          </div>
        )}
      </div>
    </section>
  );
}

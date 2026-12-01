
"use client";

import { useState } from "react";
import { ChevronDownIcon } from "../common/Icons";

// Replace sample answers with approved content from the team or client.
const faqs = [
  {
    question: "How long does the visa application process usually take?",
    answer:
      "It depends on the destination and visa type. Many e-Visas are decided within a few working days, while embassy-processed visas that need a biometrics appointment can take several weeks. We share the current estimate for your route during the checklist review.",
  },
  {
    question: "What basic documents do I need before applying?",
    answer:
      "Most applications need a valid passport (usually with at least six months of validity and blank pages), recent photographs in the required format, travel bookings or an itinerary, and proof of funds. Purpose-specific documents such as an invitation, admission or employment letter are added based on your visa type.",
  },
  {
    question: "What is an e-Visa and how does it differ from a sticker visa?",
    answer:
      "An e-Visa is issued online and linked electronically to your passport, so you simply carry a printed or digital copy. A sticker visa is physically placed in your passport by the embassy or consulate, usually after a biometrics appointment and passport submission.",
  },
  {
    question: "Can The Visa Hub guarantee my visa approval?",
    answer:
      "No. Every visa decision is made solely by the embassy or consulate. We help you submit a complete, accurate application to avoid preventable mistakes, but no agency can guarantee approval.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-title">
      <div className="faq-container">
        <div className="faq-header">
          <span className="faq-pill">
            <span className="faq-pill-dot" aria-hidden="true" />
            Help &amp; Clarity
          </span>

          <h2 className="faq-title" id="faq-title">
            Frequently Asked Questions
          </h2>

          <p className="faq-intro">
            Everything you need to know about timelines, prerequisites, and
            visa formats.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-q-${index}`;
            const panelId = `faq-a-${index}`;

            return (
              <div
                key={item.question}
                className={`faq-item ${isOpen ? "faq-item-open" : ""}`}
              >
                <h3 className="faq-question-heading">
                  <button
                    type="button"
                    id={buttonId}
                    className="faq-question"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(index)}
                  >
                    <span>{item.question}</span>

                    <ChevronDownIcon
                      className="faq-chevron"
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className="faq-answer-wrap"
                  hidden={!isOpen}
                >
                  <div className="faq-answer-inner">
                    <p className="faq-answer">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

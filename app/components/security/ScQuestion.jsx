import Link from "next/link";
import { QuestionBubbleIcon, MailIcon, PhoneIcon } from "../common/Icons";
import { contactInfo } from "./data";

// White "Have a Security or Privacy Question?" card
export default function ScQuestion() {
  return (
    <section className="sc-question-section" aria-labelledby="sc-question-title">
      <div className="sc-container">
        <div className="sc-question">
          <div>
            <p className="sc-eyebrow sc-eyebrow-icon">
              <QuestionBubbleIcon className="sc-icon-16" />
              Direct Assistance
            </p>
            <h2 id="sc-question-title" className="sc-h2">Have a Security or Privacy Question?</h2>
            <p className="sc-intro">
              If you have a question about privacy, information handling or our operational
              policies, contact our team for assistance.
            </p>
            <p className="sc-question-links">
              <a href={`mailto:${contactInfo.email}`}><MailIcon className="sc-icon-14" />{contactInfo.email}</a>
              <a href={contactInfo.phoneHref}><PhoneIcon className="sc-icon-14" />{contactInfo.phone}</a>
            </p>
          </div>
          <Link href="/contact" className="sc-btn sc-btn-navy sc-btn-wide">Contact Our Team</Link>
        </div>
      </div>
    </section>
  );
}

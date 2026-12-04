import Image from "next/image";
import Link from "next/link";
import { CheckCircleIcon, MailIcon, ChatIcon, StarIcon } from "../common/Icons";
import { supportPoints } from "./data";

// "Still Have Questions?" white card with photo
export default function HelpSupport() {
  return (
    <section className="hc-support" aria-labelledby="hc-support-title">
      <div className="hc-container">
        <div className="hc-support-card">
          <div>
            <p className="hc-pill hc-pill-small">
              <span className="hc-pill-dot hc-dot-gold" aria-hidden="true" />
              Personalised Support
            </p>
            <h2 id="hc-support-title" className="hc-h2">Still Have Questions?</h2>
            <p className="hc-support-text">
              If you couldn&apos;t find the answer you were looking for, our team is here
              to help you understand your visa options and next steps with consular precision.
            </p>

            <ul className="hc-support-list">
              {supportPoints.map((point) => (
                <li key={point.text}>
                  <CheckCircleIcon className="hc-icon-18 hc-green" />
                  <span>
                    {point.strong && <strong>{point.strong} </strong>}
                    {point.text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="hc-buttons">
              <Link href="/contact" className="hc-btn hc-btn-yellow">
                Contact Our Team
                <MailIcon className="hc-icon-16" />
              </Link>
              <Link href="/book-consultation" className="hc-btn hc-btn-grey">
                Speak to a Specialist
                <ChatIcon className="hc-icon-16" />
              </Link>
            </div>
          </div>

          <div className="hc-support-photo">
            <Image
              src="/img/help-center/support.jpg"
              alt="Advisor checking a passport and documents"
              fill
              sizes="(max-width: 1024px) 100vw, 423px"
              className="hc-cover"
              loading="eager"
            />
            <p className="hc-support-badge">
              <StarIcon className="hc-icon-16 hc-star" />
              98.4% Document Precision Rate
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowIcon, CheckIcon, HeadsetIcon, LockIcon } from "../common/Icons";

export default function AboutCTA() {
  return (
    <section className="about-cta">
      <div className="about-container">
        <div className="about-cta-card">
          <p className="about-cta-eyebrow">Next Steps</p>
          <h2 className="about-cta-title">Ready to Take Your Next Step?</h2>
          <p className="about-cta-text">
            Explore eligible visa options, understand your consular
            requirements, and let our dedicated team help you prepare for your
            next international journey.
          </p>

          <div className="about-cta-buttons">
            <Link href="/visa-services" className="about-btn-yellow about-btn-big">
              Explore Visa Options
              <ArrowIcon className="about-btn-icon" />
            </Link>
            <Link href="/contact" className="about-btn-dark">
              Speak to a Specialist
            </Link>
          </div>

          <ul className="about-cta-points">
            <li>
              <CheckIcon className="about-icon-14" />
              Transparent Checklists
            </li>
            <li>
              <LockIcon className="about-icon-14" />
              Safe &amp; Secure Lodgement
            </li>
            <li>
              <HeadsetIcon className="about-icon-14" />
              Dedicated Support Desk
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

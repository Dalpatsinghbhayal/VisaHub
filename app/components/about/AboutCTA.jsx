import Link from "next/link";
import { ArrowIcon, CheckIcon, HeadsetIcon, LockIcon } from "../common/Icons";
import { getPrefetchSetting } from "../../lib/routes";

export default function AboutCTA() {
  return (
    <section className="about-cta" aria-labelledby="about-cta-title">
      <div className="about-container">
        <div className="about-cta-card">
          {/* Section Introduction */}
          <p className="about-cta-eyebrow">Next Steps</p>

          <h2 id="about-cta-title" className="about-cta-title">
            Ready to Take Your Next Step?
          </h2>

          <p className="about-cta-text">
            Explore eligible visa options, understand your consular
            requirements, and let our dedicated team help you prepare for your
            next international journey.
          </p>

          {/* Call-to-Action Buttons */}
          <div className="about-cta-buttons">
            <Link
              href="/visa-services"
              className="about-btn-yellow about-btn-big"
            >
              Explore Visa Options
              <ArrowIcon className="about-btn-icon" aria-hidden="true" />
            </Link>

            <Link
              href="/contact"
              prefetch={getPrefetchSetting("/contact")}
              className="about-btn-dark"
            >
              Speak to a Specialist
            </Link>
          </div>

          {/* Service Benefits */}
          <ul className="about-cta-points">
            <li>
              <CheckIcon className="about-icon-14" aria-hidden="true" />
              Transparent Checklists
            </li>

            <li>
              <LockIcon className="about-icon-14" aria-hidden="true" />
              Safe &amp; Secure Lodgement
            </li>

            <li>
              <HeadsetIcon className="about-icon-14" aria-hidden="true" />
              Dedicated Support Desk
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

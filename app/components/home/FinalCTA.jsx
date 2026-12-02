import Link from "next/link";
import { ArrowIcon, HeadsetIcon } from "../common/Icons";
import { getPrefetchSetting } from "../../lib/routes";

export default function FinalCTA() {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <div className="cta-card">
        <div className="cta-glow-right" aria-hidden="true" />
        <div className="cta-glow-left" aria-hidden="true" />

        <div className="cta-content">
          <p className="cta-eyebrow">Start Today</p>

          <h2 className="cta-title" id="cta-title">
            Planning Your Next International Trip?
          </h2>

          <p className="cta-text">
            Find the right visa information and take the first step towards your
            destination.
          </p>
        </div>

        <div className="cta-actions">
          <Link href="/visa-services" className="cta-btn-primary">
            Explore Visa Options
            <ArrowIcon className="cta-btn-icon" aria-hidden="true" />
          </Link>

          <Link
            href="/contact"
            prefetch={getPrefetchSetting("/contact")}
            className="cta-btn-secondary"
          >
            <HeadsetIcon
              className="cta-btn-secondary-icon"
              aria-hidden="true"
            />
            Contact Specialist
          </Link>
        </div>
      </div>
    </section>
  );
}

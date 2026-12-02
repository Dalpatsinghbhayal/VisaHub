import Link from "next/link";
import { GlobeIcon, GlobeSearchIcon, HeadsetIcon } from "../common/Icons";
import { getPrefetchSetting } from "../../lib/routes";

export default function VsCta() {
  return (
    <section className="svc-cta" aria-labelledby="svc-cta-title">
      <div className="svc-cta-inner">
        <span className="svc-cta-pill">
          <GlobeSearchIcon className="svc-icon-14" />
          Ready for Your Next Trip?
        </span>
        <h2 id="svc-cta-title" className="svc-cta-title">
          Not Sure Which Visa You Need?
        </h2>
        <p className="svc-cta-text">
          Our team can help you understand your visa options and guide you
          towards the next step in your application journey with absolute
          precision.
        </p>
        <div className="svc-cta-buttons">
          <Link href="/destinations" className="svc-btn svc-btn-navy svc-btn-cta">
            Explore Destinations
            <GlobeIcon className="svc-icon-16" />
          </Link>
          <Link
            href="/contact"
            prefetch={getPrefetchSetting("/contact")}
            className="svc-btn svc-btn-yellow svc-btn-cta"
          >
            Contact a Specialist
            <HeadsetIcon className="svc-icon-16" />
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import Image from "next/image";
import { ArrowIcon, PlaneIcon } from "../common/Icons";
import { getPrefetchSetting } from "../../lib/routes";

export default function HowCta() {
  return (
    <section className="how-cta" aria-labelledby="how-cta-title">
      <div className="how-container how-cta-grid">
        <div>
          <p className="how-cta-eyebrow">Your Next Journey Starts Here</p>
          <h2 id="how-cta-title" className="how-cta-title">
            Ready to Begin Your Visa Journey?
          </h2>
          <p className="how-cta-text">
            Explore your destination, understand your requirements, and take the
            next step with The Visa Hub. Trusted guidance for international
            travelers, diplomatic executives, and global explorers.
          </p>
          <div className="how-cta-buttons">
            <Link href="/destinations" className="how-btn how-btn-yellow">
              Explore Destinations
              <ArrowIcon className="how-icon-12" />
            </Link>
            <Link
              href="/contact"
              prefetch={getPrefetchSetting("/contact")}
              className="how-btn how-btn-ghost"
            >
              Speak to a Specialist
            </Link>
          </div>
        </div>

        <div className="how-cta-right">
          <div className="how-cta-photo">
            <Image
              src="/img/how-it-works/cta.jpg"
              alt="Traveller holding a passport at an airport gate"
              fill
              sizes="(max-width: 1024px) 100vw, 460px"
              className="how-cover"
            />
          </div>
          <span className="how-cta-badge">
            <PlaneIcon className="how-icon-14" />
            70+ Destinations Supported
          </span>
        </div>
      </div>
    </section>
  );
}

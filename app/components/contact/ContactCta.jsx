import Link from "next/link";
import Image from "next/image";
import { ArrowIcon, BadgeCheckIcon, StarCircleIcon } from "../common/Icons";

// Dark navy CTA at the bottom
export default function ContactCta() {
  return (
    <section className="ct-cta" aria-labelledby="ct-cta-title">
      <div className="ct-container ct-cta-grid">
        <div>
          <span className="ct-cta-pill">
            <BadgeCheckIcon className="ct-icon-14" />
            Ready to Get Started?
          </span>
          <h2 id="ct-cta-title" className="ct-cta-title">
            Your Next Journey Starts with a Conversation.
          </h2>
          <p className="ct-cta-text">
            Whether you&apos;re planning an international holiday, business trip,
            overseas education or work opportunity, connect with our team and
            take the next step with confidence.
          </p>
          <div className="ct-buttons">
            <Link href="/destinations" className="ct-btn ct-btn-yellow ct-btn-tall">
              Explore Destinations
              <ArrowIcon className="ct-icon-12" />
            </Link>
            <Link href="/visa-services" className="ct-btn ct-btn-ghost ct-btn-tall">
              Explore Visa Services
            </Link>
          </div>
        </div>

        <div className="ct-photo-wrap">
          <div className="ct-photo ct-cta-photo">
            <Image
              src="/img/contact/cta.jpg"
              alt="Traveller speaking with a visa advisor"
              fill
              sizes="(max-width: 1024px) 100vw, 462px"
              className="ct-cover"
            />
          </div>
          <span className="ct-cta-badge">
            <StarCircleIcon className="ct-icon-16 ct-gold" />
            <span>
              Priority Concierge Desk
              <br />
              Dedicated Case Management
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { GlobeSearchIcon } from "../common/Icons";

// Dark CTA at the bottom
export default function BookCta() {
  return (
    <section className="bk-cta" aria-labelledby="bk-cta-title">
      <div className="bk-container bk-cta-grid">
        <div>
          <span className="bk-cta-pill">Take the Next Step</span>
          <h2 id="bk-cta-title" className="bk-cta-title">Your Visa Questions Deserve Clear Answers</h2>
          <p className="bk-cta-text">
            Connect with The Visa Hub advisory specialists to understand your entry
            options and prepare with confidence for your next international journey.
          </p>
          <div className="bk-buttons">
            <a href="#book-form" className="bk-btn bk-btn-yellow bk-btn-tall bk-btn-wide">Book a Consultation</a>
            <Link href="/destinations" className="bk-btn bk-btn-ghost bk-btn-tall">
              Explore Destinations
              <GlobeSearchIcon className="bk-icon-16" />
            </Link>
          </div>
        </div>

        <div className="bk-cta-photo">
          <Image src="/img/auth/lounge.jpg" alt="Private consular lounge" fill sizes="(max-width: 1024px) 100vw, 461px" className="bk-cover" />
          <p className="bk-cta-caption">
            <span>Private Consular Lounge</span>
            <span className="bk-gold">Global Assistance</span>
          </p>
        </div>
      </div>
    </section>
  );
}

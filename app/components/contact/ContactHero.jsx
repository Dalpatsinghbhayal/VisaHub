import Link from "next/link";
import Image from "next/image";
import { ArrowIcon, BadgeCheckIcon, CheckCircleIcon, HeadsetIcon } from "../common/Icons";

export default function ContactHero() {
  return (
    <section className="ct-hero">
      <div className="ct-container ct-hero-grid">
        {/* ---------- Left: text ---------- */}
        <div>
          <span className="ct-pill">
            <HeadsetIcon className="ct-icon-12" />
            We&apos;re Here to Help
          </span>
          <h1 className="ct-hero-title">Let’s Make Your Visa Journey Easier.</h1>
          <p className="ct-hero-text">
            Have questions about visa requirements, destinations or application
            procedures? Our team is here to help you understand your options
            and guide you towards the next step.
          </p>
          <div className="ct-buttons">
            <Link href="#enquiry" className="ct-btn ct-btn-yellow">
              Send an Enquiry
              <ArrowIcon className="ct-icon-12" />
            </Link>
            <Link href="/destinations" className="ct-btn ct-btn-white">
              Explore Destinations
            </Link>
          </div>
          <p className="ct-hero-note">
            <CheckCircleIcon className="ct-icon-14 ct-gold" />
            Your questions matter. Let&apos;s find the right guidance together.
          </p>
        </div>

        {/* ---------- Right: photo + floating card ---------- */}
        <div className="ct-photo-wrap">
          <div className="ct-photo ct-hero-photo">
            {/* priority: first big image on the page */}
            <Image
              src="/img/contact/hero.jpg"
              alt="Visa specialist helping a client"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 462px"
              className="ct-cover"
            />
          </div>
          <div className="ct-float ct-hero-float">
            <span className="ct-float-icon">
              <BadgeCheckIcon className="ct-icon-18" />
            </span>
            <span>
              <span className="ct-float-title">1-on-1 Consular Guidance</span>
              <span className="ct-float-text">
                Personalized assistance for 70+ sovereign destinations worldwide.
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

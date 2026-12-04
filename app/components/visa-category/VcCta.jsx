import Link from "next/link";
import Image from "next/image";
import { ArrowIcon, BadgeCheckIcon, LockIcon } from "../common/Icons";

// Dark navy CTA at the bottom
export default function VcCta({ cta, applyLabel }) {
  return (
    <section className="vc-cta" aria-labelledby="vc-cta-title">
      <div className="vc-container vc-cta-grid">
        <div>
          <span className="vc-cta-pill">
            <span className="vc-pill-dot" aria-hidden="true" />
            Ready for Your Next Journey?
          </span>
          <h2 id="vc-cta-title" className="vc-cta-title">{cta.title}</h2>
          <p className="vc-cta-text">{cta.text}</p>
          <div className="vc-buttons">
            <Link href="/apply" className="vc-btn vc-btn-yellow vc-btn-tall">
              {applyLabel}
              <ArrowIcon className="vc-icon-12" />
            </Link>
            <Link href="/contact" className="vc-btn vc-btn-outline vc-btn-tall">Speak to a Specialist</Link>
          </div>
          <p className="vc-cta-badges">
            <span><BadgeCheckIcon className="vc-icon-14 vc-gold" /> Consular Protocol Compliance</span>
            <span><LockIcon className="vc-icon-14 vc-gold" /> Encrypted Biometric Handling</span>
          </p>
        </div>

        {cta.image && (
          <div className="vc-cta-photo">
            <Image src={cta.image} alt={cta.imageAlt} fill sizes="(max-width: 1024px) 100vw, 462px" className="vc-cover" />
          </div>
        )}
      </div>
    </section>
  );
}

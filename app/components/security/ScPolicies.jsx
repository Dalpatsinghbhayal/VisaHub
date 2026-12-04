import Link from "next/link";
import { ArrowIcon, GavelIcon, FileTextIcon, SlidersIcon, HeadsetIcon } from "../common/Icons";
import { policies } from "./data";

const icons = { gavel: GavelIcon, file: FileTextIcon, sliders: SlidersIcon, headset: HeadsetIcon };

// "Explore Our Policies" — the whole card is one link
export default function ScPolicies() {
  return (
    <section id="policies" className="sc-section sc-bg-grey sc-anchor" aria-labelledby="sc-policies-title">
      <div className="sc-container">
        <div className="sc-head">
          <p className="sc-eyebrow">Policy Governance</p>
          <h2 id="sc-policies-title" className="sc-h2">Explore Our Policies.</h2>
          <p className="sc-intro">
            Review our full legal agreements, rights documentation, and operational protocols.
          </p>
        </div>

        <div className="sc-grid-4">
          {policies.map((item) => {
            const Icon = icons[item.icon];
            return (
              <Link key={item.href} href={item.href} className="sc-card sc-policy">
                <span className="sc-policy-top">
                  <Icon className="sc-icon-20 sc-navy" />
                  <ArrowIcon className="sc-icon-14 sc-policy-arrow" />
                </span>
                <span className="sc-card-title">{item.title}</span>
                <span className="sc-card-text">{item.text}</span>
                <span className="sc-policy-link">{item.link}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

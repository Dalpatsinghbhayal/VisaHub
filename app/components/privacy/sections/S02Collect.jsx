import PpSection from "../PpSection";
import { CheckCircleIcon } from "../../common/Icons";
import { providedInfo } from "../data";

export default function S02Collect() {
  return (
    <PpSection id="information-we-collect" number={2} title="Information We Collect">
      <p className="pp-lead">
        To provide tailored consular mobility assessments and prepare valid visa applications, we
        categorize collected information across three core operational tiers:
      </p>

      <div className="pp-box">
        <h3 className="pp-h3"><span className="pp-dot pp-dot-gold" aria-hidden="true" />a) Information You Voluntarily Provide</h3>
        <p className="pp-small">
          When submitting visa qualification inquiries, registering for case reviews, or booking
          consular consultations:
        </p>
        <ul className="pp-check-grid">
          {providedInfo.map((item) => (
            <li key={item}>
              <CheckCircleIcon className="pp-icon-14" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="pp-box">
        <h3 className="pp-h3"><span className="pp-dot" aria-hidden="true" />b) Information Collected Automatically via Website Use</h3>
        <p className="pp-small">
          Whenever you navigate <a href="https://thevisahub.com" className="pp-link">thevisahub.com</a>,
          our security appliances and diagnostic tools log standard server telemetry. This
          includes your Internet Protocol (IP) address, approximate geographic region, browser
          user-agent string, device telemetry parameters, operational operating system, referring
          URL sequences, timestamps of entry, and essential diagnostic session markers. This data
          is strictly utilized for load balance maintenance, cross-site forgery mitigation, and
          denial-of-service prevention.
        </p>
      </div>

      <div className="pp-box">
        <h3 className="pp-h3"><span className="pp-dot pp-dot-navy" aria-hidden="true" />c) Sensitive &amp; Visa-Related Supporting Documentation</h3>
        <p className="pp-small pp-relaxed">
          During formal case processing, sovereign consular mandates necessitate high-scrutiny
          supporting materials. These may include unredacted passport bio-data pages, national
          civil identification cards, sponsor or host corporate invitation letters, proof of
          financial solvency, travel itinerary confirmations, and biometric confirmation tokens.
          Supporting documentation is <strong>never gathered casually</strong>; it is collected
          exclusively through authenticated, TLS-encrypted uploads after formal consultation intake.
        </p>
      </div>
    </PpSection>
  );
}

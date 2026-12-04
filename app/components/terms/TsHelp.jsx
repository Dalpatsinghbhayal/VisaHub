import Link from "next/link";
import { MailIcon, HeadsetIcon } from "../common/Icons";
import { termsInfo } from "./data";

// "Need Help Understanding These Terms?" box at the bottom
export default function TsHelp() {
  return (
    <section className="ts-help-section" aria-labelledby="ts-help-title">
      <div className="ts-container">
        <div className="ts-help">
          <div>
            <p className="ts-label">Advisory Compliance Inquiries</p>
            <h2 id="ts-help-title" className="ts-help-title">Need Help Understanding These Terms?</h2>
            <p className="ts-help-text">
              Our compliance and advisory specialists are available to explain any clause,
              statutory disclosure, or procedural guideline regarding our visa preparation and
              dossier auditing services.
            </p>
          </div>
          <div className="ts-help-buttons">
            <a href={`mailto:${termsInfo.supportEmail}`} className="ts-btn ts-btn-white">
              <MailIcon className="ts-icon-16" />
              Email Support
            </a>
            <Link href="/contact" className="ts-btn ts-btn-gold">
              Contact Consular Desk
              <HeadsetIcon className="ts-icon-16" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

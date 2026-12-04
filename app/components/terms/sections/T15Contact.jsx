import Link from "next/link";
import TsSection from "../TsSection";
import { ArrowIcon } from "../../common/Icons";
import { termsInfo } from "../data";

export default function T15Contact() {
  return (
    <TsSection id="contact" number={15} title="Contact Information & Legal Notices">
      <div className="ts-box ts-contact">
        <h3 className="ts-h3 ts-h3-lg">Questions About These Terms?</h3>
        <p className="ts-p">
          If you require clarification regarding these terms, need to submit an official legal
          notice, or wish to review our consular representation protocols, please contact our
          legal desk:
        </p>
        <div className="ts-contact-grid">
          <div>
            <p className="ts-contact-label">Official Legal Desk</p>
            <a href={`mailto:${termsInfo.legalEmail}`} className="ts-contact-strong">{termsInfo.legalEmail}</a>
            <a href={`mailto:${termsInfo.supportEmail}`} className="ts-contact-plain">{termsInfo.supportEmail}</a>
          </div>
          <div>
            <p className="ts-contact-label">International Telephone Desk</p>
            <a href={termsInfo.phoneHref} className="ts-contact-strong">{termsInfo.phone}</a>
            <span className="ts-contact-plain">Mon – Fri 9:00 AM – 6:00 PM EST</span>
          </div>
        </div>
        <Link href="/contact" className="ts-btn ts-btn-navy">
          Contact Legal &amp; Consular Team
          <ArrowIcon className="ts-icon-14" />
        </Link>
      </div>
    </TsSection>
  );
}

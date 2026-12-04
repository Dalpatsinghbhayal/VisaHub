import Link from "next/link";
import PpSection from "../PpSection";
import { MailIcon, PhoneIcon, ClockIcon, ArrowIcon } from "../../common/Icons";
import { policyInfo } from "../data";

export default function S13Contact() {
  return (
    <PpSection id="contact" number={13} title="Questions About Your Privacy?">
      <p className="pp-lead">
        If you have inquiries, require clarification concerning this Privacy Policy, or wish to
        exercise your legal data subject rights, please direct your communication to our
        dedicated consular compliance division:
      </p>
      <div className="pp-box pp-contact">
        <ul className="pp-contact-list">
          <li>
            <MailIcon className="pp-icon-16" />
            Official Support:{" "}
            <a href={`mailto:${policyInfo.email}`} className="pp-contact-link">{policyInfo.email}</a>
          </li>
          <li>
            <PhoneIcon className="pp-icon-16" />
            International Desk:{" "}
            <a href={policyInfo.phoneHref} className="pp-contact-phone">{policyInfo.phone}</a>
          </li>
          <li>
            <ClockIcon className="pp-icon-16" />
            Operating Hours: Mon – Fri 9:00 AM – 6:00 PM EST
          </li>
        </ul>
        <Link href="/contact" className="pp-btn">
          Contact Our Privacy Team
          <ArrowIcon className="pp-icon-14" />
        </Link>
      </div>
    </PpSection>
  );
}

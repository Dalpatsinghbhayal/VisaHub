import Link from "next/link";
import { MailIcon, MessageIcon, PhoneIcon } from "../common/Icons";

/* "Need help with your filing?" links (bottom of the summary box).
   Server Component: passed into the wizard as a prop, so it adds
   no client JavaScript. */
export default function ApplyHelp() {
  return (
    <div className="ap-help">
      <p className="ap-help-title">Need Help With Your Filing?</p>
      <ul className="ap-help-list">
        <li>
          <Link href="/contact" className="ap-help-item ap-help-chat">
            <MessageIcon className="ap-icon-16" />
            Live Consular Specialist Chat
            <span className="ap-online" aria-label="Online" />
          </Link>
        </li>
        <li>
          <a href="tel:+18008472482" className="ap-help-item">
            <PhoneIcon className="ap-icon-16" />
            Desk: +1 (800) 847-2482
          </a>
        </li>
        <li>
          <a href="mailto:support@thevisahub.com" className="ap-help-item">
            <MailIcon className="ap-icon-16" />
            support@thevisahub.com
          </a>
        </li>
      </ul>
      <p className="ap-help-links">
        <Link href="/how-it-works">How It Works →</Link>
        <Link href="/visa-services">Explore All Services →</Link>
      </p>
    </div>
  );
}

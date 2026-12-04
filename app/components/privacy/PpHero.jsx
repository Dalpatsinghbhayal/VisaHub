import { ShieldIcon, CalendarIcon, RefreshIcon, BadgeCheckIcon } from "../common/Icons";
import { policyInfo } from "./data";

// Top area: title, dates and the core commitment box
export default function PpHero() {
  return (
    <section className="pp-hero" aria-labelledby="pp-title">
      <div className="pp-container">
        <div className="pp-hero-inner">
          <p className="pp-pill">
            <ShieldIcon className="pp-icon-14" />
            Legal Information • Transparency &amp; Governance
          </p>
          <h1 id="pp-title" className="pp-title">Privacy Policy</h1>
          <p className="pp-hero-text">
            Your privacy matters to us. Learn how The Visa Hub handles your personal information
            when you visit our website, submit an enquiry, or utilize our specialized consular
            mobility assistance services.
          </p>

          <div className="pp-meta">
            <ul className="pp-meta-list">
              <li>
                <CalendarIcon className="pp-icon-14" />
                Effective Date: <strong>{policyInfo.effective}</strong>
              </li>
              <li>
                <RefreshIcon className="pp-icon-14" />
                Last Updated: <strong>{policyInfo.updated}</strong>
              </li>
              <li>
                <BadgeCheckIcon className="pp-icon-14" />
                Version: <strong>{policyInfo.version}</strong>
              </li>
            </ul>
            <p className="pp-meta-status">
              <span className="pp-green-dot" aria-hidden="true" />
              Standard Jurisdictional Status Active
            </p>
          </div>

          <div className="pp-commit">
            <span className="pp-commit-icon"><ShieldIcon className="pp-icon-16" /></span>
            <p>
              <strong>Core Privacy Commitment:</strong> At The Visa Hub, we are committed to
              safeguarding personal information across international travel jurisdictions. We
              collect only what is strictly required to provide visa guidance, verify
              documentation prerequisites, and maintain secure consular communications.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

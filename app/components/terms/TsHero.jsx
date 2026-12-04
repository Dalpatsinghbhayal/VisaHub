import { CalendarIcon, RefreshIcon, ShieldIcon, GavelIcon } from "../common/Icons";
import { termsInfo } from "./data";

// Top area: breadcrumb pill, title, dates bar and binding notice
export default function TsHero() {
  return (
    <section className="ts-hero" aria-labelledby="ts-title">
      <div className="ts-container">
        <p className="ts-crumb">
          <span className="ts-crumb-pill">
            <span className="ts-dot-gold" aria-hidden="true" />
            Legal Information
          </span>
          <span className="ts-crumb-dot" aria-hidden="true" />
          Terms of Service &amp; User Agreement
        </p>

        <h1 id="ts-title" className="ts-title">Terms of Service</h1>
        <p className="ts-hero-text">
          Please review these terms carefully to understand the conditions governing your use of
          The Visa Hub website, advisory consultations, document auditing tools, and consular
          facilitation services.
        </p>

        <div className="ts-meta">
          <ul className="ts-meta-list">
            <li><CalendarIcon className="ts-icon-14" />Effective Date: <strong>{termsInfo.effective}</strong></li>
            <li><RefreshIcon className="ts-icon-14" />Last Updated: <strong>{termsInfo.updated}</strong></li>
            <li><ShieldIcon className="ts-icon-14" />Version: <strong>{termsInfo.version}</strong></li>
          </ul>
          <span className="ts-active">Active Legal Agreement</span>
        </div>

        <div className="ts-notice">
          <span className="ts-notice-icon"><GavelIcon className="ts-icon-18" /></span>
          <div>
            <p className="ts-notice-title">Binding Agreement Notice</p>
            <p className="ts-notice-text">
              By accessing <strong>thevisahub.com</strong> or engaging our advisory services, you
              acknowledge that you have read, understood, and agreed to be legally bound by these
              Terms of Service. If you do not agree with any portion of these conditions, please
              discontinue use of this platform immediately.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

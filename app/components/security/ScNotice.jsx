import { InfoIcon } from "../common/Icons";

// Light blue "Official Clarification" box
export default function ScNotice() {
  return (
    <section className="sc-notice-section" aria-labelledby="sc-notice-title">
      <div className="sc-container">
        <div className="sc-notice">
          <span className="sc-notice-icon"><InfoIcon className="sc-icon-22" /></span>
          <div>
            <p className="sc-eyebrow sc-eyebrow-navy sc-eyebrow-dot">Official Clarification</p>
            <h2 id="sc-notice-title" className="sc-notice-title">Important Information About Visa Decisions.</h2>
            <p className="sc-notice-text">
              The Visa Hub provides visa-related information, document compilation assistance, and
              submission scheduling. Visa requirements, application procedures, processing times,
              and final decisions are strictly determined by the relevant immigration authorities.
              Visa approval cannot be guaranteed by any third-party agency. Applicants should always
              review the applicable official requirements before proceeding.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

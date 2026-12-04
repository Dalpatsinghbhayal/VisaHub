import TsSection from "../TsSection";
import { ClipboardCheckIcon, BankIcon } from "../../common/Icons";
import { XCircleIcon } from "../TsIcons";

export default function T08Refunds() {
  return (
    <TsSection id="refunds" number={8} title="Cancellations & Refund Policy">
      <p className="ts-p">
        Due to the immediate mobilization of administrative labor, document scrutiny systems, and
        appointment queuing mechanisms upon order submission, our refund guidelines are strictly
        enforced:
      </p>
      <ul className="ts-rows">
        <li className="ts-box ts-box-icon">
          <ClipboardCheckIcon className="ts-icon-16 ts-navy" />
          <p className="ts-small">
            <strong>Prior to Dossier Review:</strong> If a written cancellation request is received
            within 24 hours of booking and prior to any file audit or checklist issuance, an 80%
            refund of The Visa Hub advisory fees will be issued (20% retained for banking &amp;
            intake overhead).
          </p>
        </li>
        <li className="ts-box ts-box-icon">
          <XCircleIcon className="ts-icon-16 ts-red" />
          <p className="ts-small">
            <strong>After Document Auditing or Appointment Booking:</strong> Once document
            evaluation has started, customized application forms are finalized, or biometric
            appointment slots are reserved,{" "}
            <span className="ts-red">The Visa Hub service fees become 100% non-refundable</span>.
          </p>
        </li>
        <li className="ts-box ts-box-icon">
          <BankIcon className="ts-icon-16 ts-red" />
          <p className="ts-small">
            <strong>Government &amp; Consular Fees:</strong> Statutory fees remitted to sovereign
            consular missions, national banks, or third-party biometric centers are strictly
            non-refundable under all circumstances, even in the event of visa refusal, withdrawal,
            or travel cancellation.
          </p>
        </li>
      </ul>
    </TsSection>
  );
}

import TsSection from "../TsSection";

export default function T14Law() {
  return (
    <TsSection id="governing-law" number={14} title="Governing Law & Dispute Jurisdiction">
      <p className="ts-p">
        These Terms and any non-contractual obligations or claims arising out of or in connection
        with them shall be governed by, interpreted, and construed in accordance with the laws of{" "}
        <strong>
          [Jurisdiction: English Law / Courts of England and Wales, or designated operational
          jurisdiction]
        </strong>
        , without regard to conflict of law principles.
      </p>
      <p className="ts-p">
        Any unresolved dispute, controversy, or claim arising from this user agreement shall be
        submitted to the exclusive jurisdiction of the competent commercial courts located within
        the designated jurisdiction.
      </p>
    </TsSection>
  );
}

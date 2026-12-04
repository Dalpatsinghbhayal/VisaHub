import PpSection from "../PpSection";

export default function S10Transfers() {
  return (
    <PpSection id="international-transfers" number={10} title="International Data Transfers">
      <p className="pp-lead">
        Because The Visa Hub assists global travelers crossing international frontiers across
        more than 70 sovereign jurisdictions, your information may necessarily be transferred,
        stored, or reviewed across borders outside your domestic jurisdiction.
      </p>
      <div className="pp-box">
        <p className="pp-box-label">Cross-Border Legal Mechanisms:</p>
        <p className="pp-small">
          Where cross-border transfers occur between our global operational nodes, we apply
          standard contractual clauses (SCCs) approved by competent data regulatory authorities,
          ensuring an equivalent standard of protection regardless of physical server coordinates.
        </p>
      </div>
    </PpSection>
  );
}

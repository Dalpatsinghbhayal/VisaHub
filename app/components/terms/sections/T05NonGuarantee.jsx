import TsSection from "../TsSection";
import { ShieldIcon } from "../../common/Icons";
import { authorityPowers } from "../data";

// Most important section: gold number box + gold notice
export default function T05NonGuarantee() {
  return (
    <TsSection id="non-guarantee" number={5} title="Visa Information & Advisory Assistance" gold>
      <div className="ts-warning">
        <p className="ts-warning-title">
          <ShieldIcon className="ts-icon-16" />
          Crucial Statutory Non-Guarantee Notice
        </p>
        <p className="ts-warning-text">
          While The Visa Hub applies uncompromising rigor, diplomatic quality metrics, and
          regulatory checks to every application package,{" "}
          <strong>
            The Visa Hub DOES NOT and CANNOT guarantee the approval, issuance, or physical grant
            of any visa, permit, or border clearance.
          </strong>
        </p>
      </div>
      <p className="ts-p">
        Sovereign national governments, accredited ambassadors, consular ministers, and border
        immigration officers retain{" "}
        <strong>exclusive, unfettered, and unappealable statutory authority</strong> to:
      </p>
      <ul className="ts-plain-list">
        {authorityPowers.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
      <p className="ts-p">
        The Visa Hub expressly disclaims any liability for economic losses, non-refundable hotel
        arrangements, missed business ventures, or emotional distress resulting directly or
        indirectly from a sovereign consular refusal or border exclusion.
      </p>
    </TsSection>
  );
}

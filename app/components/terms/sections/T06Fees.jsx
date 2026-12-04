import TsSection from "../TsSection";
import { BriefcaseIcon, CardIcon } from "../../common/Icons";
import { feeCategories } from "../data";

const icons = { briefcase: BriefcaseIcon, card: CardIcon };

export default function T06Fees() {
  return (
    <TsSection id="fees" number={6} title="Fees, Charges & Payment Conditions">
      <p className="ts-p">
        Applicants must distinguish clearly between the two separate fee components that arise
        during consular travel processing:
      </p>
      <div className="ts-grid-2">
        {feeCategories.map((cat) => {
          const Icon = icons[cat.icon];
          return (
            <div key={cat.tag} className="ts-box ts-box-flat">
              <p className={cat.gold ? "ts-tag ts-tag-gold" : "ts-tag"}>
                <Icon className="ts-icon-12" />
                {cat.tag}
              </p>
              <h3 className="ts-h3 ts-h3-lg">{cat.title}</h3>
              <p className="ts-small">{cat.text}</p>
            </div>
          );
        })}
      </div>
      <p className="ts-p">
        All fees quoted on our portal are denominated in USD unless explicitly stated otherwise.
        Payment must be successfully executed via our PCI-DSS compliant payment pathways prior to
        the commencement of active dossier work. The client is responsible for any applicable
        credit card processing surcharges, international bank conversion spreads, or local
        value-added taxes (VAT).
      </p>
    </TsSection>
  );
}

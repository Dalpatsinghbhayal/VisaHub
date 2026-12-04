import PpSection from "../PpSection";
import { BankIcon, ArchiveIcon, ShieldIcon } from "../../common/Icons";
import { sharingList } from "../data";

const icons = { bank: BankIcon, server: ArchiveIcon, shield: ShieldIcon };

export default function S05Sharing() {
  return (
    <PpSection id="sharing" number={5} title="Sharing of Information">
      <p className="pp-guarantee">
        <ShieldIcon className="pp-icon-18" />
        Absolute Commercial Guarantee: We do not sell, rent, monetize, or trade your personal
        records under any circumstance.
      </p>
      <p className="pp-lead">
        Disclosures are restricted exclusively to operational scenarios essential for the
        provision of contracted consular mobility logistics:
      </p>
      <ul className="pp-icon-list">
        {sharingList.map((item) => {
          const Icon = icons[item.icon];
          return (
            <li key={item.title}>
              <Icon className="pp-icon-16" />
              <p>
                <strong>{item.title}</strong> {item.text}
              </p>
            </li>
          );
        })}
      </ul>
    </PpSection>
  );
}

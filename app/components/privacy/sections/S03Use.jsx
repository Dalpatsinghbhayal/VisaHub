import PpSection from "../PpSection";
import { ClipboardCheckIcon, MessageIcon, ShieldIcon, GavelIcon } from "../../common/Icons";
import { useCards } from "../data";

const icons = { clipboard: ClipboardCheckIcon, message: MessageIcon, shield: ShieldIcon, gavel: GavelIcon };

export default function S03Use() {
  return (
    <PpSection id="how-we-use-information" number={3} title="How We Use Your Information">
      <p className="pp-lead">
        We maintain an uncompromising principle of purpose limitation. We deploy personal details
        solely for clear, specified, and legitimate international advisory activities:
      </p>
      <div className="pp-grid-2">
        {useCards.map((card) => {
          const Icon = icons[card.icon];
          return (
            <div key={card.title} className="pp-box pp-box-tight">
              <h3 className="pp-h3">
                <Icon className="pp-icon-18" />
                {card.title}
              </h3>
              <p className="pp-small">{card.text}</p>
            </div>
          );
        })}
      </div>
    </PpSection>
  );
}

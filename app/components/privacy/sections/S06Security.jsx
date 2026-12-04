import PpSection from "../PpSection";
import { LockIcon, IdCardIcon, ArchiveIcon } from "../../common/Icons";
import { securityCards } from "../data";

const icons = { lock: LockIcon, id: IdCardIcon, server: ArchiveIcon };

export default function S06Security() {
  return (
    <PpSection id="storage-security" number={6} title="Data Storage and Security">
      <p className="pp-lead">
        The Visa Hub enforces measured, layered technical and administrative safeguards
        calibrated to the sensitive nature of global identification files:
      </p>
      <div className="pp-grid-3">
        {securityCards.map((card) => {
          const Icon = icons[card.icon];
          return (
            <div key={card.title} className="pp-box pp-box-tight">
              <Icon className="pp-icon-18 pp-navy" />
              <h3 className="pp-h3 pp-h3-block">{card.title}</h3>
              <p className="pp-small">{card.text}</p>
            </div>
          );
        })}
      </div>
      <p className="pp-small pp-after">
        While we apply rigorous security protocols designed to prevent unauthorized access,
        accidental alteration, or disclosure, no electronic transmission over the global Internet
        or storage repository can be declared entirely invulnerable. Consequently, we advise
        travelers to avoid transmitting sensitive unencrypted credentials via standard open email
        channels.
      </p>
    </PpSection>
  );
}

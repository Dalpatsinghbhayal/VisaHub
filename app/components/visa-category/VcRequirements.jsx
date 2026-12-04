import { BankIcon, BedIcon, ClipboardCheckIcon, FileTextIcon, IdCardIcon, InfoIcon, ShieldPlusIcon } from "../common/Icons";

const icons = { idCard: IdCardIcon, file: FileTextIcon, bank: BankIcon, bed: BedIcon, clipboard: ClipboardCheckIcon, shieldPlus: ShieldPlusIcon };

// "Understand Requirements Before You Begin" — 6 cards + notice
export default function VcRequirements({ requirements, notice }) {
  if (requirements.length === 0) return null;

  return (
    <section className="vc-requirements" aria-labelledby="vc-req-title">
      <div className="vc-container">
        <div className="vc-center-head">
          <p className="vc-eyebrow">Before You Apply</p>
          <h2 id="vc-req-title" className="vc-h2">Understand Requirements Before You Begin</h2>
          <p className="vc-intro">
            Consular prerequisites vary according to your destination, citizenship,
            travel purpose, and applicant profile. Review standard criteria before
            assembling your dossier.
          </p>
        </div>

        <div className="vc-req-grid">
          {requirements.map((r) => {
            const Icon = icons[r.icon];
            return (
              <article key={r.title} className="vc-card vc-req">
                <span className="vc-icon-box vc-tone-blue">{Icon && <Icon className="vc-icon-16" />}</span>
                <h3 className="vc-card-title">{r.title}</h3>
                <p className="vc-card-text">{r.text}</p>
              </article>
            );
          })}
        </div>

        {notice && (
          <p className="vc-notice-bar">
            <InfoIcon className="vc-icon-14" />
            <span><strong>Consular Notice:</strong> {notice}</span>
          </p>
        )}
      </div>
    </section>
  );
}

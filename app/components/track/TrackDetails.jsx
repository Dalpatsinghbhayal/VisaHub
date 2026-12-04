import { BankIcon, CheckCircleIcon, ClipboardCheckIcon, HourglassIcon, InfoIcon } from "../common/Icons";

// Status text -> chip colour + icon
const statusStyle = {
  Verified: "green",
  Lodged: "green",
  Validated: "green",
  "Under Review": "gold",
  "Action Required": "red",
};

// Lodgement particulars (left) + document checklist (right)
export default function TrackDetails({ record }) {
  // 6 small bars: filled ones = progress
  const bars = 6;
  const filled = Math.round((record.velocity / 100) * bars);

  return (
    <div className="tr-details">
      <div className="tr-card tr-detail-card">
        <h3 className="tr-detail-title">
          <BankIcon className="tr-icon-18" />
          Consular Lodgement Particulars
        </h3>
        <dl className="tr-particulars">
          {record.particulars.map((p) => (
            <div key={p.label}>
              <dt>{p.label}</dt>
              <dd className={`${p.mono ? "tr-mono" : ""} ${p.highlight ? "tr-navy" : ""}`}>{p.value}</dd>
            </div>
          ))}
        </dl>
        <div className="tr-velocity">
          <p>
            <span className="tr-velocity-label">Verification Velocity</span>
            <span className="tr-velocity-value">{record.velocity}% Milestones Completed</span>
          </p>
          <span className="tr-bars" aria-hidden="true">
            {Array.from({ length: bars }, (_, i) => (
              <span key={i} className={i < filled ? "tr-bar-on" : ""} style={{ height: `${22 - i * 2}px` }} />
            ))}
          </span>
        </div>
      </div>

      <div className="tr-card tr-detail-card">
        <h3 className="tr-detail-title">
          <ClipboardCheckIcon className="tr-icon-18" />
          Document Verification Status
        </h3>
        <ul className="tr-docs">
          {record.documents.map((d) => {
            const tone = statusStyle[d.status] ?? "gold";
            const Icon = tone === "green" ? CheckCircleIcon : tone === "red" ? InfoIcon : HourglassIcon;
            return (
              <li key={d.name}>
                <Icon className={`tr-icon-16 tr-doc-icon-${tone}`} />
                <span className="tr-doc-name">{d.name}</span>
                <span className={`tr-chip tr-chip-${tone}`}>{d.status}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

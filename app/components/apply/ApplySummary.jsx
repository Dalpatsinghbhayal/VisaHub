import { CalendarIcon, InfoIcon, MapPinIcon, ShapesIcon, ShieldIcon, UserIcon, UsersIcon } from "../common/Icons";

// Live summary box (updates while the user fills Step 1)
export default function ApplySummary({ rows }) {
  const items = [
    { icon: MapPinIcon, label: "Destination:", value: rows.destination },
    { icon: ShapesIcon, label: "Visa Type:", value: rows.visaType },
    { icon: UserIcon, label: "Applicant:", value: rows.applicant },
    { icon: CalendarIcon, label: "Travel Window:", value: rows.travelWindow },
    { icon: UsersIcon, label: "Travellers:", value: rows.travellers },
    { icon: ShieldIcon, label: "Security Protocol:", value: "Tier-1 Consular" },
  ];

  return (
    <div className="ap-summary" aria-live="polite">
      <div className="ap-summary-head">
        <div>
          <p className="ap-summary-title">Application Summary</p>
          <p className="ap-summary-sub">Real-Time Dossier Index</p>
        </div>
        <span className="ap-drafting">
          <span className="ap-drafting-dot" aria-hidden="true" />
          Drafting
        </span>
      </div>

      <dl className="ap-summary-list">
        {items.map(({ icon: Icon, label, value }) => (
          <div key={label}>
            <dt>
              <Icon className="ap-icon-14" />
              {label}
            </dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <p className="ap-summary-note">
        <InfoIcon className="ap-icon-14" />
        Requirements &amp; mandatory interview appointment windows depend strictly
        on consular slot availability in your home jurisdiction.
      </p>
    </div>
  );
}

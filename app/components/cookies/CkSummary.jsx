import { ChecklistIcon, CheckCircleIcon, InfoIcon } from "../common/Icons";
import { categories } from "./data";

// Right panel: what is on/off right now + saved status
export default function CkSummary({ prefs, status }) {
  const statusInfo = {
    unsaved: { text: "Preferences not yet saved", cls: "ck-status ck-status-warn" },
    changed: { text: "You have unsaved changes", cls: "ck-status ck-status-warn" },
    saving: { text: "Saving your preferences…", cls: "ck-status ck-status-warn" },
    saved: { text: "Preferences saved", cls: "ck-status ck-status-ok" },
  }[status];

  return (
    <aside className="ck-summary" aria-labelledby="ck-summary-title">
      <div className="ck-summary-head">
        <h2 id="ck-summary-title" className="ck-summary-title">Your Current Preferences</h2>
        <ChecklistIcon className="ck-icon-18 ck-navy" />
      </div>

      {/* aria-live: screen readers hear when the status changes */}
      <p className={statusInfo.cls} role="status" aria-live="polite">
        {status === "saved" ? <CheckCircleIcon className="ck-icon-14" /> : <InfoIcon className="ck-icon-14" />}
        {statusInfo.text}
      </p>

      <ul className="ck-summary-list">
        {categories.map((cat) => {
          const on = cat.alwaysActive || prefs[cat.key];
          return (
            <li key={cat.key}>
              <span>{cat.summaryLabel}</span>
              <span className={cat.alwaysActive ? "ck-sum-state ck-sum-always" : on ? "ck-sum-state ck-sum-on" : "ck-sum-state"}>
                {cat.alwaysActive ? "Always Active" : on ? "Enabled" : "Disabled"}
              </span>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

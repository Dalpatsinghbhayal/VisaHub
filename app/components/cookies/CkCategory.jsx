import {
  LockIcon, ChevronDownIcon, GlobeIcon, SlidersIcon, SparkleIcon,
  SignalIcon, EyeIcon, BoltIcon, SendIcon, TrendIcon, BookmarkIcon,
} from "../common/Icons";
import { optionalDetail } from "./data";

const icons = {
  globe: GlobeIcon, sliders: SlidersIcon, sparkle: SparkleIcon, signal: SignalIcon,
  eye: EyeIcon, bolt: BoltIcon, send: SendIcon, trend: TrendIcon, bookmark: BookmarkIcon,
};

// One grey category box with its on/off switch and "View Details"
export default function CkCategory({ category, number, checked, onToggle, disabled }) {
  const switchId = `ck-switch-${category.key}`;

  return (
    <article className="ck-category" aria-labelledby={`${switchId}-title`}>
      <div className="ck-cat-top">
        <div>
          <p className="ck-cat-num">Category {String(number).padStart(2, "0")}</p>
          <h3 id={`${switchId}-title`} className="ck-cat-title">{category.title}</h3>
        </div>

        <div className="ck-switch-wrap">
          {category.alwaysActive ? (
            <span className="ck-badge">Always Active</span>
          ) : (
            <span className={checked ? "ck-state ck-state-on" : "ck-state"}>{checked ? "Enabled" : "Disabled"}</span>
          )}
          {/* real checkbox with role="switch": works with keyboard + screen readers */}
          <input
            id={switchId}
            type="checkbox"
            role="switch"
            className="ck-switch"
            checked={category.alwaysActive ? true : checked}
            disabled={category.alwaysActive || disabled}
            onChange={category.alwaysActive ? undefined : () => onToggle(category.key)}
            aria-label={`${category.title}: ${category.alwaysActive ? "always active" : checked ? "on" : "off"}`}
          />
        </div>
      </div>

      <p className="ck-cat-text">{category.text}</p>

      {category.note && (
        <p className="ck-note">
          <LockIcon className="ck-icon-12" />
          {category.note}
        </p>
      )}

      {category.tags.length > 0 && (
        <ul className="ck-tags">
          {category.tags.map((tag) => {
            const Icon = icons[tag.icon];
            return (
              <li key={tag.label}>
                <Icon className="ck-icon-12" />
                {tag.label}
              </li>
            );
          })}
        </ul>
      )}

      <details className="ck-details">
        <summary>
          View Details
          <ChevronDownIcon className="ck-icon-12 ck-details-icon" />
        </summary>
        {category.details ? (
          <table className="ck-table">
            <thead>
              <tr>
                <th scope="col">Cookie</th>
                <th scope="col">Purpose</th>
                <th scope="col">Duration</th>
              </tr>
            </thead>
            <tbody>
              {category.details.map((row) => (
                <tr key={row.name}>
                  <th scope="row"><code>{row.name}</code></th>
                  <td>{row.purpose}</td>
                  <td>{row.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="ck-details-text">{optionalDetail}</p>
        )}
      </details>
    </article>
  );
}

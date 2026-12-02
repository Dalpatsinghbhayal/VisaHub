import { BadgeCheckIcon, CheckIcon, ClockIcon, HourglassIcon, SearchIcon } from "../common/Icons";
import { trackerStages } from "./data";

const stageIcons = { done: CheckIcon, active: HourglassIcon, upcoming: ClockIcon };

/* The tracker form is a plain HTML GET form:
   submitting it opens /track?ref=TVH-XXXX-XXXX.
   - No JavaScript is needed, so this stays a Server Component.
   - "pattern" + "maxLength" make the browser reject bad input
     before it is sent. The /track page must still validate the
     value again on the server — never trust input from the browser. */
export default function HowTracker() {
  return (
    <section className="how-track" id="tracker" aria-labelledby="how-track-title">
      <div className="how-container how-track-grid">
        {/* ---------- Left: form ---------- */}
        <div>
          <span className="how-track-pill">
            <span className="how-track-dot" aria-hidden="true" />
            Application Updates
          </span>
          <h2 id="how-track-title" className="how-track-title">
            Keep Track of Your Visa Journey
          </h2>
          <p className="how-track-text">
            Have an active reference number? Use our live tracker to monitor
            application lodging status, biometric validation stages, and
            consular dispatch notifications.
          </p>

          <form action="/track" method="get" className="how-track-form">
            <label htmlFor="how-ref" className="how-sr-only">
              Reference number
            </label>
            <input
              id="how-ref"
              name="ref"
              type="text"
              className="how-track-input"
              placeholder="TVH-8820-8192"
              required
              maxLength={32}
              pattern="[A-Za-z0-9-]{4,32}"
              title="Use letters, numbers, and hyphens (e.g. TVH-8820-8192)"
              autoComplete="off"
              spellCheck={false}
            />
            <button type="submit" className="how-track-btn">
              Track File
              <SearchIcon className="how-icon-14" />
            </button>
          </form>

          <p className="how-track-hint">
            Reference numbers are issued upon dossier receipt (e.g.
            TVH-XXXX-XXXX). Illustrative representation.
          </p>
        </div>

        {/* ---------- Right: sample status card ---------- */}
        <div className="how-file" aria-label="Sample application status">
          <div className="how-file-ref">
            <p className="how-file-label">Active File Reference</p>
            <p className="how-file-id">TVH-8820-8192</p>
            <span className="how-file-chip">Schengen Visitor (C)</span>
            <p className="how-file-place">Jurisdiction: France / Paris Consular</p>
          </div>

          <ol className="how-timeline">
            {trackerStages.map((stage) => {
              const Icon = stageIcons[stage.status];
              return (
                <li key={stage.title} className={`how-stage how-stage-${stage.status}`}>
                  <span className="how-stage-dot">
                    <Icon className="how-icon-10" />
                  </span>
                  <div className="how-stage-body">
                    <div className="how-stage-head">
                      <span className="how-stage-title">{stage.title}</span>
                      <span className="how-stage-label">{stage.label}</span>
                    </div>
                    <p className="how-stage-text">{stage.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="how-file-footer">
            <BadgeCheckIcon className="how-icon-14" />
            Encrypted SSL Consular Gateway • Verified with Diplomatic Records
          </p>
        </div>
      </div>
    </section>
  );
}

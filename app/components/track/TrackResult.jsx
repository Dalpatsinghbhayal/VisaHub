"use client";

import { DownloadIcon } from "../common/Icons";

/* Record header + facts strip.
   Client Component only because "Dossier Receipt" uses window.print(). */
export default function TrackResult({ record, verified }) {
  return (
    <>
      <div className="tr-card tr-record-head">
        <div>
          <p className="tr-record-ref">
            {record.reference}
            <span className="tr-record-tag">{verified ? "Verified Record" : "Demonstration Record"}</span>
          </p>
          <p className="tr-record-mission">
            Target Mission: <strong>{record.mission}</strong>
          </p>
        </div>
        <div className="tr-record-actions">
          <span className={`tr-status tr-status-${record.status.tone}`}>
            <span className="tr-status-dot" aria-hidden="true" />
            {record.status.label}
          </span>
          <button type="button" className="tr-receipt" onClick={() => window.print()}>
            <DownloadIcon className="tr-icon-14" />
            Dossier Receipt
          </button>
        </div>
      </div>

      {record.action && (
        <p className="tr-action-box" role="alert">
          <strong>Action required:</strong> {record.action}
        </p>
      )}

      <dl className="tr-facts">
        {record.facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>
              {f.value}
              <span>{f.sub}</span>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

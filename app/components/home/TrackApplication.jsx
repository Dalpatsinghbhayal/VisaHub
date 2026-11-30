"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckIcon,
  ClockIcon,
  IdCardIcon,
  InfoIcon,
  LockIcon,
  RefreshIcon,
  SearchIcon,
} from "../common/Icons";

/* ---------- Sample pipeline  data ---------- */
const stages = [
  {
    title: "Stage 1: Application Received",
    description: "Dossier registered into intake portal & client checklist initialized.",
    status: "completed",
    label: "Completed",
    Icon: CheckIcon,
  },
  {
    title: "Stage 2: Under Review",
    description:
      "Consular pre-verification, invitation checks & biometric scheduling active.",
    status: "active",
    label: "In Progress",
    Icon: RefreshIcon,
  },
  {
    title: "Stage 3: Decision Updated",
    description:
      "Embassy determination issued, sticker / e-Visa generated & passport dispatched.",
    status: "upcoming",
    label: "Upcoming",
    Icon: ClockIcon,
  },
];

export default function TrackApplication() {
  const router = useRouter();
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = reference.trim();

    if (!value) {
      setError("Please enter your reference number.");
      return;
    }

    setError("");
    router.push(`/track?ref=${encodeURIComponent(value)}`);
  };

  return (
    <section className="trk-section" id="track">
      <div className="trk-card">
        <div className="trk-glow-top" aria-hidden="true" />

        <div className="trk-grid">
          {/* ================= Left: form ================= */}
          <div className="trk-left">
            <span className="trk-pill">
              <RefreshIcon className="trk-pill-icon" />
              Application Status
            </span>

            <h2 className="trk-title">Track Your Visa Application</h2>
            <p className="trk-intro">
              Enter your official reference number to check the current stage
              of your consular dossier review and dispatch.
            </p>

            <form className="trk-form" onSubmit={handleSubmit} noValidate>
              <div className="trk-input-wrap">
                <label htmlFor="trk-reference" className="trk-sr-only">
                  Reference number
                </label>
                <IdCardIcon className="trk-input-icon" />
                <input
                  id="trk-reference"
                  type="text"
                  className="trk-input"
                  placeholder="e.g. TVH-8820-4192"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  aria-invalid={error ? "true" : undefined}
                  aria-describedby={error ? "trk-error" : undefined}
                  autoComplete="off"
                />
              </div>
              <button type="submit" className="trk-btn">
                <SearchIcon className="trk-btn-icon" />
                Track Application
              </button>
            </form>

            {error && (
              <p id="trk-error" className="trk-error" role="alert">
                {error}
              </p>
            )}

            <div className="trk-note">
              <LockIcon className="trk-note-icon" />
              <p>
                Consular data is protected with 256-bit encryption. Lookup does
                not expose sensitive personal identity information.
              </p>
            </div>
          </div>

          {/* ================= Right: sample pipeline ================= */}
          <div className="trk-panel">
            <div className="trk-panel-glow" aria-hidden="true" />

            <div className="trk-panel-head">
              <div className="trk-panel-title-wrap">
                <span className="trk-dot" aria-hidden="true" />
                <h3 className="trk-panel-title">Illustrative Status Pipeline</h3>
              </div>
              <span className="trk-sample-badge">Sample Workflow</span>
            </div>

            <ol className="trk-stages">
              {stages.map(({ title, description, status, label, Icon }) => (
                <li key={title} className={`trk-stage trk-stage-${status}`}>
                  <div className="trk-stage-icon-box">
                    <Icon className="trk-stage-icon" />
                  </div>
                  <div className="trk-stage-body">
                    <div className="trk-stage-head">
                      <h4 className="trk-stage-title">{title}</h4>
                      <span className="trk-stage-tag">{label}</span>
                    </div>
                    <p className="trk-stage-desc">{description}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="trk-panel-footer">
              <InfoIcon className="trk-panel-footer-icon" />
              <p>
                Illustrative representation. Real-time updates reflect actual
                consulate submission stages.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

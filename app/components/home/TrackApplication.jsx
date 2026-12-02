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

// Sample application tracking stages.
const stages = [
  {
    title: "Stage 1: Application Received",
    description:
      "Application details are received and the initial checklist is prepared.",
    status: "completed",
    label: "Completed",
    Icon: CheckIcon,
  },
  {
    title: "Stage 2: Under Review",
    description:
      "Application documents and supporting information are being reviewed.",
    status: "active",
    label: "In Progress",
    Icon: RefreshIcon,
  },
  {
    title: "Stage 3: Decision Updated",
    description:
      "The application decision is updated when information becomes available.",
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

    if (value.length > 100) {
      setError("Reference number must not exceed 100 characters.");
      return;
    }

    if (!/^[A-Za-z0-9-]+$/.test(value)) {
      setError(
        "Reference number may only contain letters, numbers, and hyphens."
      );
      return;
    }

    setError("");

    router.push(`/track?ref=${encodeURIComponent(value)}`);
  };

  const handleReferenceChange = (e) => {
    setReference(e.target.value);

    if (error) {
      setError("");
    }
  };

  return (
    <section className="trk-section" id="track" aria-labelledby="trk-title">
      <div className="trk-card">
        <div className="trk-glow-top" aria-hidden="true" />

        <div className="trk-grid">
          {/* Left: Tracking Form */}
          <div className="trk-left">
            <span className="trk-pill">
              <RefreshIcon className="trk-pill-icon" aria-hidden="true" />
              Application Status
            </span>

            <h2 className="trk-title" id="trk-title">
              Track Your Visa Application
            </h2>

            <p className="trk-intro">
              Enter your reference number to check your application status, if
              tracking is available for your application.
            </p>

            <form className="trk-form" onSubmit={handleSubmit} noValidate>
              <div className="trk-input-wrap">
                <label htmlFor="trk-reference" className="trk-sr-only">
                  Reference number
                </label>

                <IdCardIcon className="trk-input-icon" aria-hidden="true" />

                <input
                  id="trk-reference"
                  name="reference"
                  type="text"
                  className="trk-input"
                  placeholder="e.g. TVH-8820-4192"
                  value={reference}
                  onChange={handleReferenceChange}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "trk-error" : undefined}
                  autoComplete="off"
                  maxLength={100}
                  required
                />
              </div>

              <button type="submit" className="trk-btn">
                <SearchIcon className="trk-btn-icon" aria-hidden="true" />
                Track Application
              </button>
            </form>

            {error && (
              <p id="trk-error" className="trk-error" role="alert">
                {error}
              </p>
            )}

            <div className="trk-note">
              <LockIcon className="trk-note-icon" aria-hidden="true" />

              <p>
                Your reference number is used to identify your tracking request.
                Avoid sharing it publicly.
              </p>
            </div>
          </div>

          {/* Right: Sample Status Pipeline */}
          <div className="trk-panel">
            <div className="trk-panel-glow" aria-hidden="true" />

            <div className="trk-panel-head">
              <div className="trk-panel-title-wrap">
                <span className="trk-dot" aria-hidden="true" />

                <h3 className="trk-panel-title">
                  Illustrative Status Pipeline
                </h3>
              </div>

              <span className="trk-sample-badge">Sample Workflow</span>
            </div>

            <ol className="trk-stages">
              {stages.map((stage) => {
                const StageIcon = stage.Icon;

                return (
                  <li
                    key={stage.title}
                    className={`trk-stage trk-stage-${stage.status}`}
                  >
                    <div className="trk-stage-icon-box">
                      <StageIcon
                        className="trk-stage-icon"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="trk-stage-body">
                      <div className="trk-stage-head">
                        <h4 className="trk-stage-title">{stage.title}</h4>

                        <span className="trk-stage-tag">{stage.label}</span>
                      </div>

                      <p className="trk-stage-desc">{stage.description}</p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="trk-panel-footer">
              <InfoIcon className="trk-panel-footer-icon" aria-hidden="true" />

              <p>
                This is an illustrative workflow, not an actual application
                status. Real tracking updates require verified application data.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

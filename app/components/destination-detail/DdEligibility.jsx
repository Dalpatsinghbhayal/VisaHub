"use client";

/* Eligibility checker.
   Runs fully in the browser (no server call): picks a result from
   the nationality + purpose lists in data.js.
   Client Component because the result changes when "Check Rules" is clicked. */

import { useState } from "react";
import { ArrowIcon, BadgeCheckIcon, InfoIcon } from "../common/Icons";

// Turns the 2 choices into the text shown in the result box
function getResult(nationality, purpose) {
  if (purpose.stay === "long") {
    return {
      title: "Long-Stay National Visa (Type D) Required",
      text: "Stays over 90 days need a national visa, applied for at the French consulate or its visa centre.",
      validity: "Up to 1 Year",
      fee: "€99",
    };
  }
  if (purpose.stay === "transit") {
    return nationality.visaFree
      ? { title: "No Transit Visa Needed", text: "You can change flights airside without a transit visa.", validity: "Airside Only", fee: "None" }
      : { title: "Airport Transit Visa (Type A) May Be Required", text: "Depends on your nationality and connecting itinerary — confirm before booking your flights.", validity: "Airside Only", fee: "€90" };
  }
  return nationality.visaFree
    ? { title: "No Visa Needed for Short Stays", text: "You can visit for up to 90 days in any 180-day period with a valid passport.", validity: "90 / 180 Days", fee: "None" }
    : { title: "Biometric Schengen Visa (Type C) Required", text: "Mandatory in-person biometrics at authorized TLScontact or VFS Global center.", validity: "90 Days", fee: "€90" };
}

export default function DdEligibility({ eligibility }) {
  const { nationalities, purposes } = eligibility;
  const [nationality, setNationality] = useState(nationalities[0].value);
  const [purpose, setPurpose] = useState(purposes[0].value);
  // The result only changes when "Check Rules" is pressed
  const [checked, setChecked] = useState({ nationality: nationalities[0].value, purpose: purposes[0].value });

  const result = getResult(
    nationalities.find((n) => n.value === checked.nationality),
    purposes.find((p) => p.value === checked.purpose)
  );

  function handleSubmit(e) {
    e.preventDefault(); // stay on the page, just update the result
    setChecked({ nationality, purpose });
  }

  return (
    <section className="dd-eligibility" aria-labelledby="dd-elig-title">
      <div className="dd-container">
        <div className="dd-card dd-elig-card">
          <p className="dd-eyebrow">Check Your Eligibility</p>
          <h2 id="dd-elig-title" className="dd-h2 dd-elig-title">Visa Requirements Depend on Your Nationality</h2>
          <p className="dd-elig-text">
            Visa rules, processing channels, and biometric requirements differ
            based on your passport, legal residency, and travel purpose.
          </p>

          <form className="dd-elig-form" onSubmit={handleSubmit}>
            <div className="dd-field">
              <label htmlFor="dd-nationality">Select Your Nationality / Passport</label>
              <select id="dd-nationality" value={nationality} onChange={(e) => setNationality(e.target.value)}>
                {nationalities.map((n) => (
                  <option key={n.value} value={n.value}>{n.label}</option>
                ))}
              </select>
            </div>
            <div className="dd-field">
              <label htmlFor="dd-purpose">Select Travel Purpose</label>
              <select id="dd-purpose" value={purpose} onChange={(e) => setPurpose(e.target.value)}>
                {purposes.map((p) => (
                  <option key={p.value} value={p.value}>{p.label}</option>
                ))}
              </select>
            </div>
            <div className="dd-field dd-field-small">
              <label htmlFor="dd-destination">Destination Country</label>
              <input id="dd-destination" value={eligibility.destinationLabel} readOnly />
            </div>
            <button type="submit" className="dd-btn dd-btn-yellow dd-check-btn">
              Check Rules
              <ArrowIcon className="dd-icon-12" />
            </button>
          </form>

          {/* aria-live: screen readers read the new result */}
          <div className="dd-result" aria-live="polite">
            <span className="dd-result-icon">
              <BadgeCheckIcon className="dd-icon-20" />
            </span>
            <div className="dd-result-body">
              <p className="dd-result-label">Verified Requirement Specification</p>
              <p className="dd-result-title">{result.title}</p>
              <p className="dd-result-text">{result.text}</p>
            </div>
            <div className="dd-result-tags">
              <span className="dd-badge dd-badge-blue">Validity: {result.validity}</span>
              <span className="dd-badge dd-badge-gold">Standard Fee: {result.fee}</span>
            </div>
          </div>

          <p className="dd-notice">
            <InfoIcon className="dd-icon-14" />
            {eligibility.notice}
          </p>
        </div>
      </div>
    </section>
  );
}

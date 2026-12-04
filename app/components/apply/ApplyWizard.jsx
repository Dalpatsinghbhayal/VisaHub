"use client";

/* Application wizard (Step 1 = Destination).
   Client Component because the summary updates live while typing,
   and the purpose tiles / traveller counter need state.
   The server checks everything again in app/apply/actions.js. */

import { useActionState, useState } from "react";
import {
  ArrowIcon,
  ArrowLeftIcon,
  BriefcaseIcon,
  CalendarIcon,
  ChevronDownIcon,
  CompassIcon,
  FlagIcon,
  GlobeSearchIcon,
  GraduationIcon,
  HeadsetIcon,
  IdCardIcon,
  MapPinIcon,
  MinusIcon,
  PlaneConnectIcon,
  PlusIcon,
  UsersIcon,
} from "../common/Icons";
import { saveDestinationStep } from "../../apply/actions";
import ApplyStepper from "./ApplyStepper";
import ApplySummary from "./ApplySummary";
import { destinations, MAX_TRAVELLERS, nationalities, purposes, residences, steps } from "./data";

const purposeIcons = {
  compass: CompassIcon,
  briefcase: BriefcaseIcon,
  graduation: GraduationIcon,
  idCard: IdCardIcon,
  transit: PlaneConnectIcon,
  headset: HeadsetIcon,
};

// "2025-11-15" -> "Nov 15, 2025" (fixed format, same on server and browser)
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function formatDate(value) {
  const [y, m, d] = value.split("-").map(Number);
  return y && m && d ? `${MONTHS[m - 1]} ${d}, ${y}` : "";
}

// A <select> with an icon on the left and a chevron on the right
function SelectField({ id, name, label, icon: Icon, value, onChange, options, error, note }) {
  return (
    <div className="ap-field">
      <div className="ap-label-row">
        <label htmlFor={id} className="ap-label">
          {label} <span className="ap-required" aria-hidden="true">*</span>
        </label>
        {note && <span className="ap-note">{note}</span>}
      </div>
      <div className="ap-select">
        <Icon className="ap-icon-16 ap-field-icon" />
        <select id={id} name={name} value={value} onChange={(e) => onChange(e.target.value)} required
          aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <ChevronDownIcon className="ap-icon-12 ap-chevron" />
      </div>
      {error && <span id={`${id}-error`} className="ap-error">{error}</span>}
    </div>
  );
}

export default function ApplyWizard({ helpSlot, promoSlot }) {
  const [state, formAction, pending] = useActionState(saveDestinationStep, { ok: false, errors: {} });
  // Remembers the server result the user went "Back" from
  const [dismissed, setDismissed] = useState(null);
  const [form, setForm] = useState({
    destination: destinations[0].value,
    nationality: nationalities[1].value,
    residence: residences[1].value,
    purpose: purposes[0].value,
    departure: "",
    travellers: 1,
  });
  const errors = state.errors ?? {};

  // Server said "ok" -> show Step 2 (until the user clicks Back)
  const step = state.ok && dismissed !== state ? 1 : 0;

  const update = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));
  const changeTravellers = (diff) =>
    setForm((f) => ({ ...f, travellers: Math.min(MAX_TRAVELLERS, Math.max(1, f.travellers + diff)) }));

  // Text for the live summary
  const summary = {
    destination: destinations.find((d) => d.value === form.destination)?.short,
    visaType: purposes.find((p) => p.value === form.purpose)?.visa,
    applicant: "Added in Step 4",
    travelWindow: form.departure ? `From ${formatDate(form.departure)}` : "Not selected",
    travellers: form.travellers === 1 ? "1 Adult" : `${form.travellers} Travellers`,
  };

  return (
    <div className="ap-card">
      <ApplyStepper current={step} />

      <div className="ap-layout">
        <div className="ap-main">
          {step === 0 ? (
            <form action={formAction}>
              <p className="ap-phase">
                <span className="ap-phase-chip">Phase 01</span>
                Origin &amp; Route Protocol
              </p>
              <h2 className="ap-title">Where Are You Planning to Travel?</h2>
              <p className="ap-subtitle">Choose your destination and jurisdiction profile to explore relevant visa assistance.</p>

              <SelectField id="ap-destination" name="destination" label="Destination Country / Territory"
                icon={GlobeSearchIcon} value={form.destination} onChange={update("destination")}
                options={destinations} error={errors.destination} note="70+ destinations supported" />

              <div className="ap-grid-2">
                <SelectField id="ap-nationality" name="nationality" label="Passport Nationality"
                  icon={FlagIcon} value={form.nationality} onChange={update("nationality")}
                  options={nationalities} error={errors.nationality} />
                <SelectField id="ap-residence" name="residence" label="Country of Residence"
                  icon={MapPinIcon} value={form.residence} onChange={update("residence")}
                  options={residences} error={errors.residence} />
              </div>

              {/* Purpose tiles = radio buttons (keyboard + screen reader friendly) */}
              <fieldset className="ap-field ap-fieldset">
                <legend className="ap-label">
                  Travel Purpose Category <span className="ap-required" aria-hidden="true">*</span>
                </legend>
                <div className="ap-purposes">
                  {purposes.map((p) => {
                    const Icon = purposeIcons[p.icon];
                    return (
                      <label key={p.value} className={`ap-purpose ${form.purpose === p.value ? "ap-purpose-active" : ""}`}>
                        <input type="radio" name="purpose" value={p.value}
                          checked={form.purpose === p.value} onChange={() => update("purpose")(p.value)} />
                        <Icon className="ap-icon-16" />
                        {p.label}
                      </label>
                    );
                  })}
                </div>
                {errors.purpose && <span className="ap-error">{errors.purpose}</span>}
              </fieldset>

              <div className="ap-grid-2">
                <div className="ap-field">
                  <label htmlFor="ap-departure" className="ap-label">
                    Intended Departure Date <span className="ap-required" aria-hidden="true">*</span>
                  </label>
                  <div className="ap-select ap-date">
                    <CalendarIcon className="ap-icon-16 ap-field-icon" />
                    <input id="ap-departure" name="departure" type="date" required
                      value={form.departure} onChange={(e) => update("departure")(e.target.value)}
                      aria-invalid={errors.departure ? true : undefined}
                      aria-describedby={errors.departure ? "ap-departure-error" : undefined} />
                  </div>
                  {errors.departure && <span id="ap-departure-error" className="ap-error">{errors.departure}</span>}
                </div>

                <div className="ap-field">
                  <span className="ap-label" id="ap-travellers-label">Number of Travellers</span>
                  <div className="ap-select ap-counter">
                    <UsersIcon className="ap-icon-16 ap-field-icon" />
                    <span className="ap-counter-text">
                      {form.travellers} {form.travellers === 1 ? "Adult (Primary)" : "Travellers"}
                    </span>
                    <button type="button" className="ap-count-btn" onClick={() => changeTravellers(-1)}
                      disabled={form.travellers <= 1} aria-label="Remove a traveller">
                      <MinusIcon className="ap-icon-14" />
                    </button>
                    <output className="ap-count" aria-labelledby="ap-travellers-label">{form.travellers}</output>
                    <button type="button" className="ap-count-btn" onClick={() => changeTravellers(1)}
                      disabled={form.travellers >= MAX_TRAVELLERS} aria-label="Add a traveller">
                      <PlusIcon className="ap-icon-14" />
                    </button>
                    <input type="hidden" name="travellers" value={form.travellers} />
                  </div>
                  {errors.travellers && <span className="ap-error">{errors.travellers}</span>}
                </div>
              </div>

              <div className="ap-actions">
                <button type="submit" className="ap-btn ap-btn-yellow" disabled={pending}>
                  {pending ? "Checking..." : "Continue to Visa Category"}
                  <ArrowIcon className="ap-icon-14" />
                </button>
              </div>
            </form>
          ) : (
            /* Steps 2-6: design not ready yet */
            <div className="ap-next">
              <p className="ap-phase">
                <span className="ap-phase-chip">Phase {String(step + 1).padStart(2, "0")}</span>
                {steps[step]}
              </p>
              <h2 className="ap-title">Step 1 saved — {steps[step]} is next.</h2>
              <p className="ap-subtitle">
                Your destination details have been checked. The {steps[step].toLowerCase()} step
                will be added as soon as its design is ready.
              </p>
              <div className="ap-actions ap-actions-left">
                <button type="button" className="ap-btn ap-btn-grey" onClick={() => setDismissed(state)}>
                  <ArrowLeftIcon className="ap-icon-14" />
                  Back to Destination
                </button>
              </div>
            </div>
          )}
        </div>

        <aside className="ap-side" aria-label="Application summary and help">
          {/* one grey box: live summary + help links */}
          <div className="ap-side-box">
            <ApplySummary rows={summary} />
            {helpSlot}
          </div>
          {promoSlot}
        </aside>
      </div>
    </div>
  );
}

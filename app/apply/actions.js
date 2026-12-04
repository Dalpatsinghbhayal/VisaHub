"use server";

/* =====================================================
   APPLY — Step 1 Server Action
   ===================================================== */

import { destinations, MAX_TRAVELLERS, nationalities, purposes, residences } from "../components/apply/data";
import { parseUtcDate, readField } from "../lib/security";

const has = (list, value) => list.some((item) => item.value === value);

export async function saveDestinationStep(prevState, formData) {
  const values = {
    destination: readField(formData, "destination", 40),
    nationality: readField(formData, "nationality", 40),
    residence: readField(formData, "residence", 40),
    purpose: readField(formData, "purpose", 40),
    departure: readField(formData, "departure", 10),
    travellers: Number(readField(formData, "travellers", 2)),
  };

  const errors = {};
  if (!has(destinations, values.destination)) errors.destination = "Please choose a destination.";
  if (!has(nationalities, values.nationality)) errors.nationality = "Please choose your passport nationality.";
  if (!has(residences, values.residence)) errors.residence = "Please choose your country of residence.";
  if (!has(purposes, values.purpose)) errors.purpose = "Please choose a travel purpose.";

  const parsedDate = parseUtcDate(values.departure);
  if (!parsedDate) {
    errors.departure = "Please choose your departure date.";
  } else {
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    const twoYears = new Date(today);
    twoYears.setUTCFullYear(today.getUTCFullYear() + 2);
    if (parsedDate < today) errors.departure = "The departure date cannot be in the past.";
    else if (parsedDate > twoYears) errors.departure = "Please choose a date within the next 2 years.";
  }

  if (!Number.isInteger(values.travellers) || values.travellers < 1 || values.travellers > MAX_TRAVELLERS) {
    errors.travellers = `Travellers must be between 1 and ${MAX_TRAVELLERS}.`;
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, errors: {} };
}

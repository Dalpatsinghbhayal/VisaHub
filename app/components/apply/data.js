/* =====================================================
   APPLY FOR VISA — content + dropdown lists
   app/apply/actions.js only accepts values from these lists.
   ===================================================== */

// The 6 wizard steps (only step 1 is designed so far)
export const steps = ["Destination", "Visa Type", "Requirements", "Applicant", "Travel Plan", "Review"];

export const destinations = [
  { value: "france", label: "France (Schengen Area & DOM-TOM)", short: "France" },
  { value: "germany", label: "Germany (Schengen Area)", short: "Germany" },
  { value: "italy", label: "Italy (Schengen Area)", short: "Italy" },
  { value: "spain", label: "Spain (Schengen Area)", short: "Spain" },
  { value: "united-kingdom", label: "United Kingdom", short: "United Kingdom" },
  { value: "united-states", label: "United States", short: "United States" },
  { value: "canada", label: "Canada", short: "Canada" },
  { value: "japan", label: "Japan", short: "Japan" },
  { value: "uae", label: "United Arab Emirates", short: "UAE" },
  { value: "singapore", label: "Singapore", short: "Singapore" },
  { value: "australia", label: "Australia", short: "Australia" },
];

export const nationalities = [
  { value: "IN", label: "India (Indian Citizen)" },
  { value: "GB", label: "United Kingdom (British Citizen)" },
  { value: "US", label: "United States (US Citizen)" },
  { value: "NP", label: "Nepal (Nepali Citizen)" },
  { value: "BD", label: "Bangladesh (Bangladeshi Citizen)" },
  { value: "LK", label: "Sri Lanka (Sri Lankan Citizen)" },
  { value: "AE", label: "United Arab Emirates (Emirati Citizen)" },
];

export const residences = [
  { value: "IN", label: "India" },
  { value: "GB", label: "United Kingdom" },
  { value: "US", label: "United States" },
  { value: "AE", label: "United Arab Emirates" },
  { value: "NP", label: "Nepal" },
  { value: "BD", label: "Bangladesh" },
  { value: "LK", label: "Sri Lanka" },
];

// Purpose tiles -> which visa type shows in the summary
export const purposes = [
  { value: "tourism", label: "Tourism / Holiday", icon: "compass", visa: "Tourist Visa" },
  { value: "business", label: "Business & Comms", icon: "briefcase", visa: "Business Visa" },
  { value: "education", label: "Education / Student", icon: "graduation", visa: "Student Visa" },
  { value: "employment", label: "Employment / Work", icon: "idCard", visa: "Work Visa" },
  { value: "transit", label: "Transit (Airside)", icon: "transit", visa: "Transit Visa" },
  { value: "advisory", label: "Other / Advisory", icon: "headset", visa: "Visa Consultation" },
];

export const MAX_TRAVELLERS = 9;

export const heroFeatures = [
  { icon: "list", label: "Clear requirements" },
  { icon: "compass", label: "Guided preparation" },
  { icon: "shield", label: "Dedicated consular assistance" },
  { icon: "lock", label: "256-bit encrypted privacy" },
];

// FAQ (general answers — adjust to your real process)
export const faqs = [
  { question: "How do I start my visa application and what happens next?", answer: "Choose your destination, passport, travel purpose and date in Step 1. Then pick the visa type, check the requirements, add applicant details and your travel plan, and review everything before submitting. A visa specialist checks your file and contacts you with next steps." },
  { question: "Can I apply for multiple destinations or visa categories at once?", answer: "Each application covers one destination and one visa category. For a multi-country trip, start a separate application for each country, or book a consultation and we will plan the right order." },
  { question: "What documents do I need before starting the online application?", answer: "Keep your passport, travel dates and basic itinerary ready. The exact document list for your destination and visa type is shown in Step 3 (Requirements)." },
  { question: "Can I edit my application details after initial submission?", answer: "You can edit everything until you submit in the Review step. After submission, contact your case manager and we will help you update the details." },
  { question: "Does The Visa Hub guarantee sovereign visa approval?", answer: "No. Visa decisions are made only by the embassy or consulate. We help you prepare a complete, accurate application." },
];

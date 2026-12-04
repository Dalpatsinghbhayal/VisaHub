/* =====================================================
   BOOK A CONSULTATION — content + form lists
   app/book-consultation/actions.js only accepts values
   from these lists.
   ===================================================== */

export const heroChips = [
  { icon: "user", label: "1-on-1 Specialist Advisory" },
  { icon: "badge", label: "Direct Embassy Standards" },
  { icon: "check", label: "Tailored Dossier Checklist" },
];

export const bookingSteps = [
  { tone: "navy", icon: "clipboard", label: "Step 01 • Share Requirements", title: "Define Your Travel Need", text: "Tell us about your travel purpose, destination, passport nationality, and the specific regulatory hurdles you want solved." },
  { tone: "gold", icon: "calendar", label: "Step 02 • Request Schedule", title: "Select Time & Format", text: "Choose your preferred date, convenient time window, and whether you prefer an encrypted video conference or a direct telephone briefing." },
  { tone: "blue", icon: "signal", label: "Step 03 • Dedicated Session", title: "Connect with Our Team", text: "Receive meeting coordinates and an appointment brief. Walk away with clear steps, visa category verification, and custom requirements." },
];

/* ---------- Form lists ---------- */
export const phoneCodes = ["+44 (UK)", "+1 (US/CA)", "+91 (IN)", "+61 (AU)", "+971 (AE)", "+65 (SG)"];

export const residences = [
  "United Kingdom", "United States", "India", "Canada", "Australia",
  "United Arab Emirates", "Singapore", "Nepal", "Bangladesh", "Sri Lanka", "Other",
];

export const focusOptions = [
  "Tourist & Visitor Visa", "Business & Executive Visa", "Student & Academic Visa",
  "Employment & Skilled Work", "Transit & Layover Permits", "General Visa Guidance",
  "Previous Refusal Review",
];

export const destinationOptions = [
  "France (Schengen)", "Germany (Schengen)", "Italy (Schengen)", "Spain (Schengen)",
  "United Kingdom", "United States", "Canada", "Japan", "United Arab Emirates",
  "Singapore", "Australia", "Multiple Destinations",
];

export const formats = [
  { value: "video", title: "Video Conference", text: "Google Meet / Zoom" },
  { value: "phone", title: "Direct Phone Call", text: "Encrypted Voice Line" },
];

export const timeWindows = [
  "Morning (9:00 AM – 12:00 PM)",
  "Afternoon (12:00 PM – 4:00 PM)",
  "Evening (4:00 PM – 7:00 PM)",
];

/* ---------- Right panel next to the form ---------- */
export const helpTopics = [
  { icon: "shapes", title: "Visa Category Guidance", text: "Identify the exact entry stream matching your travel purpose without costly trial and error." },
  { icon: "pin", title: "Destination Requirements", text: "Clear validity mandates, sovereign fees, and destination-specific entry quotas verified." },
  { icon: "list", title: "Document Preparation", text: "Pre-screening checklists to prevent accidental omissions, incorrect translations, or submission delays." },
  { icon: "clock", title: "Application Process Timelines", text: "Realistic scheduling forecasts, biometrics intake instructions, and expedited possibilities." },
];

export const clarityCards = [
  { icon: "compass", title: "Understand Visa Options", text: "Clear evaluation of eVisa, Consular Sticker, Electronic Authorization (ESTA/eTA), and Long-Stay permits." },
  { icon: "globe", title: "Destination Specifics", text: "In-depth insights into bilateral treaty stipulations, maximum allowable days of stay, and re-entry constraints." },
  { icon: "file", title: "Document Guidance", text: "Assistance interpreting required bank solvency statements, sponsorship verifications, and apostille mandates." },
  { icon: "headset", title: "Personalised Assistance", text: "Direct answers to complex inquiries including prior refusals, dual nationality travel, and urgent departures." },
];

export const topics = [
  { icon: "plane", title: "Tourist & Visitor Visa", text: "For individuals and families planning overseas holidays, leisure journeys, cultural tourism, or visiting close relatives abroad.", tags: "Schengen • US B2 • UK Visitor" },
  { icon: "briefcase", title: "Business & Executive Visa", text: "For corporate leaders, contract negotiators, and professionals attending commercial summits, executive board meetings, or expos.", tags: "B1 Commercial • Corporate Mobility" },
  { icon: "graduation", title: "Student & Academic Visa", text: "For scholars and students admitted into recognized degree programs, research fellowships, or language programs abroad.", tags: "F-1 • CAS Verification • Study Permits" },
  { icon: "building", title: "Employment & Skilled Work", text: "For personnel relocating under intra-company transfers, specialist talent visas, or sovereign sponsorship programs.", tags: "Skilled Worker • EU Blue Card • H-1B" },
  { icon: "transit", title: "Transit & Layover Permits", text: "For travellers navigating complex connecting air routes requiring airside transit visas or short 24-72 hour stopover clearances.", tags: "Direct Airside Transit • TWOV Rules" },
  { icon: "question", title: "General Visa Guidance", text: "For individuals uncertain of entry legalities, passport renewal timelines, or multi-entry sovereign protocol across itineraries.", tags: "Multi-Country • Jurisdictional Audit" },
];

export const checklist = ["Intended Destination", "Purpose of Travel", "Approximate Dates", "Specific Questions", "Supporting Details"];

export const faqs = [
  { question: "What can I discuss during a visa consultation?", answer: "Anything about your trip: which visa fits your purpose, destination rules, documents, timelines, previous refusals or complex itineraries." },
  { question: "Can I request guidance for multiple destinations?", answer: "Yes. Choose \"Multiple Destinations\" in the form and list the countries in the notes. We plan the right order and visa types." },
  { question: "How do I select my preferred consultation date?", answer: "Pick a date and a time window in the form. Our team confirms the closest available slot with a specialist." },
  { question: "Is my appointment confirmed immediately after submitting the form?", answer: "No. The form sends a request. We confirm the exact time by email or phone within 24 business hours." },
  { question: "What happens after I submit my consultation request?", answer: "A specialist reviews your details, confirms the appointment and sends meeting details plus a short list of things to keep ready." },
  { question: "Can I request an online or phone consultation?", answer: "Yes. Choose Video Conference (Google Meet / Zoom) or Direct Phone Call in the form." },
  { question: "Should I prepare documents before my consultation?", answer: "It helps to have your passport details, travel dates and any letters or refusals at hand, but no documents are required to book." },
  { question: "Does a consultation guarantee visa approval?", answer: "No. Visa decisions are made only by embassies and consulates. A consultation helps you prepare a complete and accurate application." },
];

/* =====================================================
   HOW IT WORKS PAGE — all page content lives here.
   Edit text in this file; the components only read it.
   ===================================================== */

/* ---------- Section 2: six steps ----------
   "widget" picks the small preview box shown inside each card
   (see StepWidget in HowSteps.jsx).                              */
export const steps = [
  {
    number: "01",
    icon: "globe",
    title: "Where Would You Like to Go?",
    text: "Start by selecting your intended destination from the sovereign territories and international jurisdictions supported by The Visa Hub.",
    widget: "destinations",
    link: { label: "Explore Destinations", href: "/destinations" },
  },
  {
    number: "02",
    icon: "shapes",
    title: "Find the Right Visa Category",
    text: "Select a visa category according to your specific travel purpose and review its entry permissions, validity, and restrictions.",
    widget: "categories",
    link: { label: "Explore Visa Services", href: "/visa-services" },
  },
  {
    number: "03",
    icon: "list",
    title: "Understand What You Need",
    text: "Review the relevant consular criteria, financial solvency thresholds, and destination-specific prerequisites before preparation.",
    widget: "checklist",
    link: { label: "Check Visa Requirements", href: "/visa-services" },
  },
  {
    number: "04",
    icon: "folder",
    title: "Get Your Documents Ready",
    text: "Organise supporting documentation with absolute consular fidelity according to official formatting and translation requirements.",
    widget: "quality",
    link: { label: "View Document Guidance", href: "/visa-services" },
  },
  {
    number: "05",
    icon: "send",
    title: "Take the Next Step",
    text: "Follow the designated submission channels, schedule mandatory biometrics, and lodge authenticated forms with zero formatting errors.",
    widget: "progress",
    link: { label: "Apply for Visa", href: "/apply" },
  },
  {
    number: "06",
    icon: "trend",
    title: "Stay Informed About Your File",
    text: "Receive continuous milestone updates as your dossier advances through pre-consular validation, lodging, and sovereign decision issuance.",
    widget: "status",
    link: { label: "Track Your Application", href: "#tracker" },
  },
];

/* ---------- Section 3: requirements ---------- */
export const matrix = [
  { icon: "card", title: "Passport Validity", text: "Must hold minimum 6 months remaining validity past your departure date with 2 consecutive blank visa pages." },
  { icon: "face", title: "Biometric Photography", text: "Strict ICAO compliant format (35×45mm), light neutral background, neutral expression taken within 90 days." },
  { icon: "bank", title: "Financial Solvency Proof", text: "Certified 3-6 months official bank statements, proof of continuous employment, or formal corporate sponsorship." },
  { icon: "shield", title: "Repatriation Travel Cover", text: "Consular-accredited medical policy including repatriation coverage of €30,000 / $50,000 minimum." },
];

export const requirementCards = [
  { label: "01 / Jurisdictions", title: "Visa Categories", text: "Explore short-stay Schengen visas, UK Standard Visitor permits, US B1/B2 consular streams, and high-velocity Gulf eVisa formats mapped by intent." },
  { label: "02 / Qualifications", title: "Eligibility Verification", text: "Ascertain your nationality's biometric waiver status, transit requirements, and jurisdiction boundaries prior to fee disbursement." },
  { label: "03 / Verified Dossiers", title: "Document Checklists", text: "Access granular checklists including accommodation vouchers, certified leave letters, notarized translations, and chamber of commerce attestations." },
  { label: "04 / Lodging Pathways", title: "Application Protocols", text: "Understand appointment dispatch windows at VFS, TLScontact, BLS, and sovereign consular posts with structured interview preparation." },
];

/* ---------- Section 4: how we support you ---------- */
export const supportItems = [
  { icon: "globeSearch", title: "Destination Info", text: "Consular requirements codified across 70+ sovereign destinations worldwide." },
  { icon: "fileText", title: "Dossier Audits", text: "Rigorous multi-point validation minimizing consular rejection risks." },
  { icon: "editFile", title: "Form Preparation", text: "Flawless electronic declaration completion and annex formatting." },
  { icon: "headset", title: "Concierge Desk", text: "Continuous access to dedicated senior visa case coordinators." },
];

/* ---------- Section 5: sample tracker timeline ---------- */
export const trackerStages = [
  { status: "done", label: "100% Complete", title: "Pre-Check & Dossier Assembly", text: "Biometrics validated, translations apostilled, consular fee receipt confirmed." },
  { status: "active", label: "In Progress", title: "Consular Adjudication Stage", text: "Application lodged with Sovereign Consular Mission. Expected window: 4-7 business days." },
  { status: "upcoming", label: "Upcoming", title: "Passport Dispatch & Handover", text: "Secure courier dispatch or diplomatic lounge collection pending visa endorsement." },
];

/* ---------- Section 6: things worth knowing ---------- */
export const essentials = [
  { icon: "sliders", title: "Requirements Vary", text: "Protocols depend strictly on your passport nationality, intended duration, purpose of entry, and existing diplomatic treaties." },
  { icon: "clipboard", title: "Dossier Specifics", text: "Every category—from cultural tourism to inter-company executive transfers—mandates unique supporting evidential annexes." },
  { icon: "hourglass", title: "Consular Timelines", text: "Embassy adjudication speeds fluctuate based on seasonal demand, security clearings, and sovereign post holiday calendars." },
  { icon: "gavel", title: "Sovereign Authority", text: "The sovereign government and designated consular officers hold the non-appealable exclusive right to grant or deny travel permits." },
];

/* ---------- Section 7: FAQ ----------
   The design shows only the questions. These answers are sample
   text — replace them with the final approved copy.              */
export const faqs = [
  { question: "How do I begin my visa application journey with The Visa Hub?", answer: "Start by choosing your destination and visa category. You will then see the requirements for your route, and you can request specialist assistance whenever you need it." },
  { question: "How do I choose the right visa category for my travel?", answer: "Pick the category that matches the main purpose of your trip, such as tourism, business, study, work or transit. If your plans are unclear or mixed, book a 1-on-1 consultation." },
  { question: "Where can I check destination-specific requirements?", answer: "Open Explore Destinations and select a country. Each destination lists its visa types, eligibility rules and document checklist." },
  { question: "What documents are typically required for an international visa?", answer: "Usually a valid passport, recent photographs, a completed application form, travel bookings and proof of funds, plus documents specific to your visa type." },
  { question: "How does The Visa Hub assist throughout my application?", answer: "We explain the requirements, review your documents before submission, help you plan appointments and keep you updated at each milestone." },
  { question: "How can I monitor the progress of my visa file?", answer: "Enter your reference number in the application tracker on this page to see the current stage of your file." },
  { question: "What are the standard processing times for international visas?", answer: "Processing times are set by each embassy or consulate and vary by destination, visa type and season. We share the current estimate for your route during the checklist review." },
  { question: "Does The Visa Hub guarantee visa approval?", answer: "No. Visa decisions are made solely by the destination's immigration authorities and consular officers. We focus on helping you submit a complete and accurate application." },
];

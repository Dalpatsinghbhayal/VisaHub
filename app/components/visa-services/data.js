/* =====================================================
   VISA SERVICES PAGE — all page content lives here.
   To change any text, edit this file only; the
   components just read from these arrays.
   ===================================================== */

import {
  BadgeIdIcon,
  BriefcaseIcon,
  GraduationIcon,
  HeadsetIcon,
  LuggageIcon,
  PlaneConnectIcon,
} from "../common/Icons";

/* ---------- The 6 services ----------
   "id" is used for the section anchor (#tourist) and image file name.
   badge.position: "top" | "bottom"
   badge.style:    "light" | "blue" | "dark" | "gold"                 */
export const services = [
  {
    id: "tourist",
    navLabel: "Tourist",
    Icon: LuggageIcon,
    eyebrow: "Service 01 • Leisure & Tourism",
    title: "Explore the World with Confidence.",
    text: "Planning an international holiday or visiting family and friends? Get structured guidance on tourist visa requirements, supporting financial proof, hotel accommodation vouchers, and consular submission protocols.",
    points: [
      "Tourist and holiday travel authorizations",
      "Family & friends private visitation permits",
      "Destination-specific consular checklists",
      "Voucher and dossier pre-screening",
    ],
    button: "Explore Tourist Visa",
    href: "/visa-services/tourist",
    badge: { text: "Schengen • UK • US • Japan", position: "top", style: "light" },
    imageAlt: "Balcony cafe table overlooking the Eiffel Tower at sunset",
  },
  {
    id: "business",
    navLabel: "Business",
    Icon: BriefcaseIcon,
    eyebrow: "Service 02 • Corporate Mobility",
    title: "Make Every Business Journey Count.",
    text: "Travelling for executive client meetings, global summits, trade symposiums, or investor briefings? We provide corporate travelers and mobility teams with precise visa classifications and compliant letter formats.",
    points: [
      "Corporate meetings & executive forums",
      "Conferences, symposiums & trade expos",
      "Official company sponsorship validations",
      "Fast-track consular queue advisories",
    ],
    button: "Explore Business Visa",
    href: "/visa-services/business",
    badge: { text: "Corporate & Commercial Mobility", position: "bottom", style: "blue" },
    imageAlt: "Business professionals in a boardroom meeting",
  },
  {
    id: "student",
    navLabel: "Student",
    Icon: GraduationIcon,
    eyebrow: "Service 03 • International Education",
    title: "Take the Next Step Towards Your Education.",
    text: "Pursuing an undergraduate degree, postgraduate research, or English language immersion? Navigate complex CAS, I-20, COE forms and prove financial sufficiency without stressful administrative friction.",
    points: [
      "University admissions & matriculation proof",
      "CAS, I-20 & COE prerequisite verification",
      "Sponsorship & bank solvency documentation",
      "Consular interview briefing & dossier review",
    ],
    button: "Explore Student Visa",
    href: "/visa-services/student",
    badge: { text: "UK Student Route • US F-1 • Canada Study Permit", position: "bottom", style: "dark" },
    imageAlt: "Students walking across a university campus",
  },
  {
    id: "work",
    navLabel: "Work",
    Icon: BadgeIdIcon,
    eyebrow: "Service 04 • Global Careers & Employment",
    title: "Move Forward with International Careers.",
    text: "Relocating for overseas employment or intra-company transfers? Clarify national labor sponsor quotas, credential equivalencies, and specialized skilled work authorizations with confidence.",
    points: [
      "Skilled worker & specialist migration pathways",
      "Employer sponsorship & Certificate of Sponsorship review",
      "Credential attestation and background verifications",
      "Consular lodgement procedures & biometric appointments",
    ],
    button: "Explore Work Visa",
    href: "/visa-services/work",
    badge: { text: "Global Employment Mobility", position: "top", style: "blue" },
    imageAlt: "Professional reviewing documents in a high-rise office",
  },
  {
    id: "transit",
    navLabel: "Transit",
    Icon: PlaneConnectIcon,
    eyebrow: "Service 05 • Airport Transit & Layovers",
    title: "Make Your International Connections Easier.",
    text: "Transiting through a major sovereign gateway en route to your final destination? Avoid boarding denials by verifying Direct Airside Transit (DATV) rules and layover duration allowances for your specific nationality.",
    points: [
      "Airport airside sterile area transit audits",
      "Multi-carrier & self-transfer terminal clearances",
      "Layover hotel clearance & 24-96 hr entry visas",
      "Airline check-in and boarding criteria compliance",
    ],
    button: "Explore Transit Visa",
    href: "/visa-services/transit",
    badge: { text: "Heathrow • Frankfurt • Singapore • Doha", position: "bottom", style: "light" },
    imageAlt: "Aircraft parked at an international airport terminal",
  },
  {
    id: "consultation",
    navLabel: "Advisory",
    navLink: "Book 1-on-1",
    Icon: HeadsetIcon,
    eyebrow: "Service 06 • 1-on-1 Advisory Support",
    title: "Get the Right Guidance Before You Apply.",
    text: "Not sure which category fits your travel itinerary, or have prior refusals, complex dual-nationality considerations, or urgent departure dates? Schedule a focused strategy session with our senior consular advisors.",
    points: [
      "Visa category evaluation & strategic eligibility roadmaps",
      "Destination-specific rules for 70+ sovereign destinations",
      "Full document pre-audit & omission risk mitigation",
      "Dedicated Q&A addressing complex travel circumstances",
    ],
    button: "Book a Consultation",
    href: "/book-consultation",
    highlight: true, // yellow button + gold icon in the quick nav
    badge: { text: "Private 1-on-1 Specialist Advisory", position: "bottom", style: "gold" },
    imageAlt: "Visa specialist advising a client in a private office",
  },
];

/* ---------- Comparison table ---------- */
export const comparison = [
  { id: "tourist", label: "Tourist Visa", purpose: "Vacations, sightseeing, visiting relatives, cultural tourism", info: "Hotel reservations, flight bookings, bank statements, leave approval" },
  { id: "business", label: "Business Visa", purpose: "Client meetings, conferences, signing contracts, negotiations", info: "Official invitation letter, employer deputation letter, event registration" },
  { id: "student", label: "Student Visa", purpose: "Higher education degrees, language study, exchange semesters", info: "CAS/I-20/COE, academic diplomas, language test scores, funding proof" },
  { id: "work", label: "Work Visa", purpose: "Formal employment, intra-company secondment, contracted projects", info: "Employment contract, certified labor clearances, qualification certifications" },
  { id: "transit", label: "Transit Visa", purpose: "Connecting international flights, sterile layovers, brief airport stopovers", info: "Confirmed on-flight ticket, destination entry clearance/visa, baggage routing" },
  { id: "consultation", label: "Visa Consultation", purpose: "Unclear category, multi-country routes, prior refusals, custom timing", info: "Travel itinerary, passport details, specific consular or procedural inquiries" },
];

/* ---------- How it works (4 steps) ---------- */
export const steps = [
  { number: "01", title: "Choose Your Visa", text: "Select your sovereign destination and the specialized visa category aligned strictly with your travel purpose.", tag: "Initial Scoping" },
  { number: "02", title: "Understand Criteria", text: "Explore applicable sovereign prerequisites, financial thresholds, validity standards, and mandatory documentation.", tag: "Checklist Audit" },
  { number: "03", title: "Prepare Dossier", text: "Receive guidance organizing official paperwork, digital forms, biometric appointments, and embassy-compliant files.", tag: "File Verification" },
  { number: "04", title: "Receive Guidance", text: "Finalize submission protocol, follow consular tracking updates, and prepare thoroughly for potential in-person interviews.", tag: "Consular Follow-through", highlight: true },
];

/* ---------- Why choose us (4 cards) ---------- */
export const advantages = [
  { title: "Clear Visa Information", text: "Plain-language summaries of complex consulate requirements, eligibility criteria, and sovereign entry thresholds." },
  { title: "Organised Guidance", text: "Exacting document checklists tailored to your exact travel category, preventing common submission oversights and delays." },
  { title: "Personalised Assistance", text: "Direct advisory support calibrated to your destination, passport nationality, and individual departure timeline." },
  { title: "Transparent Advisory", text: "Clear, honest expectations and accurate procedural guidance without unsupported guarantees or hidden fees.", highlight: true },
];

/* ---------- FAQ ----------
   The design only shows the questions. These answers are
   sample text — replace them with the final approved copy. */
export const faqs = [
  {
    question: "Which visa category should I choose for my travel purpose?",
    answer: "Choose the category that matches the main reason for your trip: tourism or family visits, business meetings, study, employment, or an airport transit. If your plans mix several purposes or you are unsure, book a 1-on-1 consultation and we will help you identify the right category.",
  },
  {
    question: "Do visa requirements vary by destination and nationality?",
    answer: "Yes. Each country sets its own entry rules, and the same destination can have different requirements, fees and processing routes depending on the passport you hold and where you apply from.",
  },
  {
    question: "What documents are generally required for a visa application?",
    answer: "Most applications need a valid passport, recent photographs, a completed application form, travel bookings or an itinerary, and proof of funds. Additional documents depend on the visa type, such as an invitation letter, admission letter or employment contract.",
  },
  {
    question: "Can I receive assistance with my visa application?",
    answer: "Yes. We help you understand the requirements, prepare and review your documents, and plan your appointment. The final application is submitted to, and decided by, the relevant embassy or consulate.",
  },
  {
    question: "How can I check my visa application status?",
    answer: "Use the Track Your Visa page with your reference number. For applications lodged directly with an embassy or visa centre, their official tracking portal shows the latest status.",
  },
  {
    question: "Does The Visa Hub guarantee visa approval?",
    answer: "No. Visa decisions are made solely by the destination's immigration authorities and consular officers. We focus on helping you submit a complete and accurate application.",
  },
];

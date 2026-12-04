/* =====================================================
   DESTINATION DETAIL — content
   - "destinations" holds countries with a FULL page (France for now).
   - getDestination(slug) finds a full page first. If there is none,
     it builds a short page from the Explore Destinations data,
     so every country link on /destinations opens a page (no 404).
   - To add a full page: copy the France object and change the text.
   ===================================================== */

import { countries, popular } from "../destinations/data";

// "South Korea" -> "south-korea" (same rule as the Explore page)
export const toSlug = (name) => name.toLowerCase().replace(/ /g, "-");

/* ---------- Full country pages ---------- */
export const destinations = [
  {
    slug: "france",
    name: "France",
    // Flag drawn with CSS: 3 vertical stripes (left -> right)
    flagStripes: ["#002395", "#ffffff", "#ed2939"],
    pill: "Explore France • Schengen Area",
    titleMain: "France Visa &",
    titleAccent: "Travel Guidance",
    intro:
      "Planning to travel to France? Explore available Schengen and national visa options, understand consular prerequisites, and get structured guidance to prepare your dossier with precision.",
    heroChips: [
      { icon: "calendar", label: "Schengen 90/180 Rule" },
      { icon: "fingerprint", label: "Biometric Lodgement" },
      { icon: "shield", label: "Consular Support" },
    ],
    image: "/img/destinations/france/hero.jpg",
    imageAlt: "Eiffel Tower at sunset seen from a Paris balcony",
    officialName: "France (République Française)",
    location: "Western Europe • Capital: Paris",

    overview: {
      title: "Discover France: The World’s Cultural & Commercial Hub",
      text: "From the multinational boardroom corridors of La Défense to timeless heritage sites across Provence and Normandy, France remains the foremost international destination for leisure, business conventions, higher academic research, and luxury commerce.",
      facts: [
        { label: "Country", value: "France" },
        { label: "Jurisdiction", value: "Schengen (29)" },
        { label: "Capital", value: "Paris" },
        { label: "Language", value: "French" },
        { label: "Currency", value: "Euro (€ / EUR)" },
        { label: "Indicative SLA", value: "15 Working Days" },
      ],
    },

    categories: [
      { badge: "Schengen Type C", tone: "blue", icon: "luggage", title: "Short-Stay Tourist Visa", text: "Up to 90 days within any 180-day period for tourism, vacations, family visits, or cultural exploration across all 29 Schengen states.", prerequisite: "Hotel booking or Attestation d'Accueil from host", link: { label: "Check Tourist Requirements", href: "/visa-services#tourist" } },
      { badge: "Corporate & Commerce", tone: "blue", icon: "briefcase", title: "Business & Delegation Visa", text: "For corporate negotiations, Paris trade fairs, summits, professional conventions, and executive client rendezvous without French labor market entry.", prerequisite: "Official French partner invitation & employer letter", link: { label: "Check Business Requirements", href: "/visa-services#business" } },
      { badge: "VLS-TS Long-Stay", tone: "gold", icon: "graduation", title: "Long-Stay Student & Academic", text: "Structured for university degrees, grandes écoles, specialized post-graduate research, and approved academic exchange programs exceeding 90 days.", prerequisite: "Campus France attestation & institutional acceptance", link: { label: "Check Student Requirements", href: "/visa-services#student" } },
      { badge: "Passport Talent", tone: "navy", icon: "star", title: "Talent Passport & Work Visa", text: "Multi-year residency for highly qualified tech founders, researchers, intra-company transferees, investors, and internationally renowned artists.", prerequisite: "Ministry of Interior / DIRECCTE labor authorization", link: { label: "Check Work Requirements", href: "/visa-services#work" } },
      { badge: "Type A / DATV", tone: "grey", icon: "plane", title: "Airport Transit Visa (DATV)", text: "Mandatory airside transit clearance for select passport holders changing aircraft at Paris Charles de Gaulle (CDG) or Orly without entering France.", prerequisite: "Confirmed onward boarding pass & terminal visa", link: { label: "Check Transit Rules", href: "/visa-services#transit" } },
      { badge: "Diplomatic Advisory", tone: "gold", icon: "clipboard", title: "Dossier Pre-Audit & Advisory", text: "Dedicated 1-on-1 consular case assessment for multi-destination trips, previous Schengen refusals, complex sponsorship structures, or expedited cases.", prerequisite: "Draft documents & itinerary details ready for audit", link: { label: "Book Advisory Session", href: "/contact" } },
    ],

    /* Eligibility checker (runs in the browser, no server call).
       visaFree = can visit up to 90 days without a short-stay visa. */
    eligibility: {
      nationalities: [
        { value: "india", label: "India (Consular Schengen Visa Required)", visaFree: false },
        { value: "china", label: "China (Consular Schengen Visa Required)", visaFree: false },
        { value: "nigeria", label: "Nigeria (Consular Schengen Visa Required)", visaFree: false },
        { value: "pakistan", label: "Pakistan (Consular Schengen Visa Required)", visaFree: false },
        { value: "united-states", label: "United States (Visa-Free Short Stay)", visaFree: true },
        { value: "united-kingdom", label: "United Kingdom (Visa-Free Short Stay)", visaFree: true },
        { value: "uae", label: "United Arab Emirates (Visa-Free Short Stay)", visaFree: true },
      ],
      purposes: [
        { value: "tourism", label: "Tourism & Leisure (Short-Stay)", stay: "short" },
        { value: "business", label: "Business Visit (Short-Stay)", stay: "short" },
        { value: "study", label: "Study / Academic (Long-Stay)", stay: "long" },
        { value: "work", label: "Work / Talent Passport (Long-Stay)", stay: "long" },
        { value: "transit", label: "Airport Transit Only", stay: "transit" },
      ],
      destinationLabel: "France (Schengen)",
      notice:
        "Important Consular Notice: Visa exemptions, bilateral waivers, and consular document thresholds are strictly determined by the French Ministry for Europe and Foreign Affairs and EU regulations.",
    },

    documents: {
      image: "/img/destinations/france/documents.jpg",
      imageAlt: "Passport with visa stamps and boarding passes on an airport desk",
      tag: "France-Visas Compliant Standards",
      items: [
        { title: "Valid International Passport", text: "Minimum 3 months validity beyond intended Schengen exit date, issued within past 10 years, with at least 2 blank pages." },
        { title: "Official France-Visas Application Form", text: "Fully completed online via the national portal, printed, dated, and personally signed alongside the registration receipt." },
        { title: "Biometric Photographs (ICAO / ISO Standards)", text: "Two identical recent 35×45mm photographs on light grey or light blue background, neutral facial expression." },
        { title: "Travel Itinerary & Proof of Accommodation", text: "Confirmed roundtrip air flight reservations, hotel vouchers, or city-hall certified Attestation d'Accueil from host." },
        { title: "Financial Subsistence Proof", text: "Last 3 to 6 months bank statements stamped by banking authority, latest payslips, income tax returns, or sponsor commitments." },
        { title: "Comprehensive Schengen Travel Insurance", text: "Minimum coverage of €30,000 covering medical emergencies, hospitalisation, and repatriation across all Schengen territories." },
      ],
      // Put the PDF in public/docs/ (or remove this line to hide the link)
      checklistPdf: "/docs/france-visa-checklist.pdf",
    },

    steps: [
      { title: "Select Visa Category", text: "Identify your exact visit intention, planned duration, and Schengen single or multiple entry requirement." },
      { title: "Check Eligibility & Rules", text: "Confirm passport validity, consular territory jurisdiction, and previously recorded biometric status." },
      { title: "Prepare Your Dossier", text: "Collate certified documents, France-Visas application form, insurance, and certified French translations." },
      { title: "Biometric Appointment", text: "Attend scheduled appointment at VFS Global or TLScontact for fingerprinting and physical file lodgement." },
      { title: "Track & Receive Passport", text: "Monitor consular assessment through tracking alerts and receive your stamped passport via secure courier." },
    ],

    essentials: [
      { icon: "book", title: "Passport Validity", text: "Passports must have been issued within the last 10 years and remain valid for at least 90 days following your scheduled departure from the Schengen Zone." },
      { icon: "calculator", title: "90/180-Day Rule", text: "Short stays are restricted to a maximum aggregate of 90 days within any rolling 180-day window across the 29 member nations." },
      { icon: "clock", title: "Lodgement Window", text: "Applications can be filed up to 6 months prior to departure. Submitting at least 20 to 25 business days in advance is strictly recommended." },
      { icon: "pin", title: "Consular Jurisdiction", text: "France must represent either your primary destination (longest duration of stay) or your point of first entry if stays are equal in duration." },
    ],

    partner: {
      title: "Experience & Precision for Your French Visa Application",
      text: "Consular standards demand total consistency. The Visa Hub delivers systematic verification to transform complex bureaucratic requirements into an organized, stress-free process.",
      image: "/img/destinations/france/partner.jpg",
      imageAlt: "Visa specialist shaking hands with a client in a Paris office",
      captionTitle: "Senior Consular Specialist Desk",
      captionText: "ISO 27001 Certified Client Data Protection & Visa Advisory",
      items: [
        { icon: "building", title: "Destination-Specific Expertise", text: "Direct familiarity with France-Visas administrative shifts and local TLS/VFS lodging protocols." },
        { icon: "fileSearch", title: "Pre-Submission Dossier Audit", text: "Detailed line-by-line inspection eliminating common discrepancies in financial and flight papers." },
        { icon: "calendarCheck", title: "Appointment Slot Advisory", text: "Active guidance for securing high-demand biometric submission slots ahead of peak holiday seasons." },
        { icon: "scale", title: "Transparent & Ethical Support", text: "Clear consultative guidance without artificial approval guarantees or hidden processing fees." },
      ],
    },

    faqTitle: "Frequently Asked Questions About France Visas",
    // General guidance — check current rules on france-visas.gouv.fr before publishing
    faqs: [
      { question: "Do I need a visa to travel to France?", answer: "It depends on your nationality. Many travellers need a Schengen short-stay visa (Type C) for visits of up to 90 days. Citizens of visa-exempt countries can stay up to 90 days in any 180-day period without a visa. Use the eligibility checker above for your passport." },
      { question: "What is the difference between a Schengen Visa and a Long-Stay National Visa?", answer: "A Schengen visa (Type C) allows short stays of up to 90 days in any 180-day period across the Schengen Area. A long-stay national visa (Type D) is for stays longer than 90 days in France, such as study or work, and may need to be validated after arrival." },
      { question: "How much money do I need in my bank account for a French Tourist Visa?", answer: "There is no single fixed amount for everyone. The consulate checks that you can cover your daily expenses, accommodation and return trip for the whole stay. The required daily amount is lower if your accommodation is already paid or a host is providing it. Check the current figures on the official France-Visas website." },
      { question: "Can I travel to Italy, Spain, or Germany with a French Schengen Visa?", answer: "Yes. A standard Schengen visa issued by France is valid for travel across the Schengen Area, unless the visa is marked with limited territorial validity. France should be your main destination or, if stays are equal, your first point of entry." },
      { question: "How long does French visa processing typically take?", answer: "Short-stay applications are usually decided within about 15 calendar days after your appointment. In some cases this can be extended, so apply at least 3 to 4 weeks before travel, especially in peak season." },
      { question: "Does The Visa Hub guarantee visa approval?", answer: "No. Visa decisions are made only by the French consular authorities. We help you understand the requirements and prepare a complete, accurate application." },
    ],

    related: ["united-kingdom", "japan", "uae"],

    cta: {
      title: "Let’s Prepare Your French Visa Dossier.",
      text: "Connect with our senior visa advisors to clarify your prerequisites, organize your certified documents, and navigate your application with absolute confidence.",
      stats: [
        { label: "Dossier Quality Rate", value: "99.4%" },
        { label: "France-Visas Form Audits", value: "Verified" },
        { label: "Biometric Center Coordination", value: "TLS / VFS" },
      ],
    },
  },
];

/* ---------- Cards for "Other Popular Destinations" ---------- */
export const relatedCards = [
  { slug: "united-kingdom", name: "United Kingdom", meta: "Europe • Non-Schengen", title: "UK Standard Visitor Visa", text: "Structured guidance for 6-month tourism, business delegation summits, and short-term courses across Britain.", image: "/img/uk.jpg" },
  { slug: "japan", name: "Japan", meta: "East Asia • Consular & eVisa", title: "Japan eVisa & Tourist Clearance", text: "Smooth application processes for single-entry short-stay tourism and business exchanges in Tokyo and Kyoto.", image: "/img/japan.jpg" },
  { slug: "uae", name: "United Arab Emirates", meta: "Middle East • Rapid Ingress", title: "UAE 30/60 Days Entry Permit", text: "Fast-track electronic entry permits for Dubai and Abu Dhabi leisure visits, exhibitions, and corporate transits.", image: "/img/uae.jpg" },
  { slug: "france", name: "France", meta: "Europe • Schengen", title: "France Visa & Travel Guidance", text: "Schengen short-stay, long-stay student, talent passport and transit visa guidance for France.", image: "/img/france.jpg" },
];

/* ---------- Short pages for every other country ----------
   Built from the Explore Destinations lists, so the data lives in one place. */
const basicCountries = [
  ...countries.map((c) => ({ slug: toSlug(c.name), name: c.name, flag: c.flag, region: c.region, text: c.text, tags: c.tags })),
  ...popular.map((p) => ({ slug: p.href.split("/").pop(), name: p.country, flag: p.flag, region: p.region, text: p.text, tags: [] })),
  ...relatedCards.map((r) => ({ slug: r.slug, name: r.name, flag: "", region: r.meta.split(" • ")[0], text: r.text, tags: [] })),
];

const countryImages = {
  uae: "/img/uae.jpg",
  "united-kingdom": "/img/uk.jpg",
  "united-states": "/img/explore/popular/usa.jpg",
  japan: "/img/japan.jpg",
  singapore: "/img/singapore.jpg",
  france: "/img/france.jpg",
};

function buildBasicPage(c) {
  return {
    slug: c.slug,
    name: c.name,
    flag: c.flag,
    pill: `Explore ${c.name} • ${c.region}`,
    titleMain: `${c.name} Visa &`,
    titleAccent: "Travel Guidance",
    intro: c.text,
    heroChips: [{ icon: "shield", label: "Consular Support" }],
    image: countryImages[c.slug] ?? `/img/explore/countries/${c.slug}.jpg`,
    imageAlt: c.name,
    officialName: c.name,
    location: c.region,
    overview: {
      title: `Visa Guidance for ${c.name}`,
      text: `${c.text} Detailed requirements for ${c.name} are being prepared — contact our consular desk for personal guidance today.`,
      facts: [
        { label: "Country", value: c.name },
        { label: "Region", value: c.region },
        ...(c.tags ?? []).slice(0, 2).map((t, i) => ({ label: i === 0 ? "Main Visa" : "Also Available", value: t })),
      ],
    },
    categories: [],
    steps: [],
    essentials: [],
    faqs: [],
    related: ["france", "united-kingdom", "japan"].filter((s) => s !== c.slug).slice(0, 3),
    cta: {
      title: `Let’s Prepare Your ${c.name} Visa Dossier.`,
      text: "Connect with our senior visa advisors to clarify your prerequisites, organize your documents, and apply with confidence.",
      stats: [],
    },
  };
}

// Full page -> short page -> undefined (page shows 404)
export function getDestination(slug) {
  const full = destinations.find((d) => d.slug === slug);
  if (full) return full;
  const basic = basicCountries.find((c) => c.slug === slug);
  return basic ? buildBasicPage(basic) : undefined;
}

// Every slug that should be built as a static page (Set removes duplicates)
export function getAllSlugs() {
  return [...new Set([...destinations.map((d) => d.slug), ...basicCountries.map((c) => c.slug)])];
}

export function getRelatedCards(slugs) {
  return slugs.map((s) => relatedCards.find((r) => r.slug === s)).filter(Boolean);
}

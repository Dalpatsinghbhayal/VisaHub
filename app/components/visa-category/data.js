/* =====================================================
   VISA CATEGORY DETAIL — content
   - "categories" holds visa types with a FULL page (Tourist for now).
   - getCategory(slug) finds a full page first. If there is none,
     it builds a short page from the Visa Services data, so every
     "Explore ... Visa" button on /visa-services opens a page (no 404).
   - To add a full page: copy the Tourist object and change the text.
   ===================================================== */

import { services } from "../visa-services/data";

/* ---------- Full category pages ---------- */
export const categories = [
  {
    slug: "tourist",
    name: "Tourist Visa",
    pill: "Explore Visa Services • Short-Stay Leisure & Family Travel",
    titleMain: "Tourist Visa Assistance for Your Next",
    titleAccent: "International Journey.",
    intro:
      "Planning an international holiday, sightseeing trip or family visit? Explore tourist visa information, understand destination-specific requirements, and get authoritative guidance to prepare your application with absolute precision.",
    applyLabel: "Apply for Tourist Visa",
    note: { before: "Explore tourist visa information across", strong: "70+ supported destinations", after: "with structured document checklists." },
    image: "/img/visa-services/tourist.jpg",
    imageAlt: "Traveller with a passport and suitcase at an airport",
    heroCard: { label: "Verified Consular Category", title: "Tourist & Leisure Pass", text: "Schengen Type C • UK Standard Visitor • US B2 • Japan e-Visa" },

    about: {
      eyebrow: "Understanding Tourist Visas",
      title: "What Is a Tourist Visa?",
      text: "A tourist visa is an official entry clearance or travel authorisation required for individuals visiting a foreign country for leisure, recreation, sightseeing, holidays, or eligible personal and family visits. The applicable conditions, permissible duration of stay, and lodgement prerequisites depend strictly on the destination country, the applicant's sovereign passport, and bilateral entry agreements.",
      items: [
        { icon: "compass", title: "Holiday & Leisure", text: "Unrestricted leisure travel, self-guided exploration, and resort holidays within the permitted stay." },
        { icon: "building", title: "Sightseeing & Culture", text: "Visiting landmarks, monuments, museums, guided excursions, and cultural spectacles." },
        { icon: "users", title: "Family Visits", text: "Visiting overseas relatives and friends, supported by formal host sponsorship." },
      ],
      image: "/img/france.jpg",
      imageAlt: "Family walking through a historic European square",
      captionTitle: "Diplomatic Lounge Clearances",
      captionText: "Authoritative screening ensures zero omissions prior to consular dispatch.",
    },

    purposes: [
      { icon: "plane", tone: "blue", title: "Holiday Travel", text: "Vacationers planning solo trips, couple getaways, or group package tours to international destinations with ease.", tag: "Standard: 15-90 Days Stay" },
      { icon: "map", tone: "blue", title: "Sightseeing & Excursions", text: "Explorers desiring multi-city itineraries, heritage explorations, and scenic expeditions across global cultural hubs.", tag: "Multi-Entry Options Available" },
      { icon: "users", tone: "gold", title: "Family Visits", text: "Individuals visiting children, parents, relatives, or close personal contacts residing in overseas destinations.", tag: "Host Sponsor Documentation" },
      { icon: "star", tone: "navy", title: "Short Personal Trips", text: "Travelers attending social celebrations, leisure events, sports matches, or brief recreational international gatherings.", tag: "Fast-Track Expedited Review" },
    ],

    destinations: [
      { region: "Schengen Area", title: "France Tourist Visa", text: "Short-Stay Schengen Type C (Up to 90 days leisure). Valid for seamless travel across 29 Schengen member states.", link: "Explore France Requirements", href: "/destinations/france", image: "/img/france.jpg" },
      { region: "United Kingdom", title: "United Kingdom Standard Visitor", text: "6-Month multi-entry tourist route for holidays, family visits, and attending pre-registered cultural activities.", link: "Explore UK Requirements", href: "/destinations/united-kingdom", image: "/img/uk.jpg" },
      { region: "East Asia", title: "Japan Tourist Visa & eVisa", text: "Single or double entry short-stay authorization. Structured itinerary verification and expedited electronic filings.", link: "Explore Japan Requirements", href: "/destinations/japan", image: "/img/japan.jpg" },
      { region: "Middle East", title: "UAE Tourist Entry Permit", text: "30 or 60 days tourist entry permits with 48-hour standard electronic issuance for Dubai, Abu Dhabi, and the Emirates.", link: "Explore UAE Requirements", href: "/destinations/uae", image: "/img/uae.jpg" },
      { region: "Southeast Asia", title: "Singapore Tourist eVisa", text: "ICA electronic authorization for social visits with standard 30-day stays. Digital submission with authorised consular agents.", link: "Explore Singapore Requirements", href: "/destinations/singapore", image: "/img/singapore.jpg" },
      { region: "Cross-Border", title: "Multi-Schengen Itineraries", text: "Cross-border European touring guidance: determining the sovereign country of primary stay and primary purpose rules.", link: "Explore Schengen Requirements", href: "/destinations/italy", image: "/img/explore/countries/italy.jpg" },
    ],

    requirements: [
      { icon: "idCard", title: "Passport Validity", text: "Valid for at least 3 to 6 months beyond your intended exit date, issued within the last 10 years, and featuring at least 2 entirely blank visa pages." },
      { icon: "file", title: "Travel Itinerary", text: "Confirmed round-trip flight reservations, comprehensive day-by-day travel plan, and pre-booked intercity rail or transit vouchers." },
      { icon: "bank", title: "Financial Proofs", text: "Recent 3 to 6 months certified bank statements, pay slips, income tax returns, or official host financial sponsorship affidavits." },
      { icon: "bed", title: "Accommodation Vouchers", text: "Confirmed hotel reservations matching your itinerary, licensed rental agreements, or an official municipal host invitation letter." },
      { icon: "clipboard", title: "Application Forms", text: "Completed official consular visa forms (France-Visas, DS-160, UKVI portal) with biographic detail strictly matching your passport." },
      { icon: "shieldPlus", title: "Insurance & Leave NOC", text: "Comprehensive medical insurance (min €30,000 for Schengen) plus approved leave certification from current employer or educational body." },
    ],
    requirementsNotice:
      "These are standard illustrative document categories. Actual submission rules are governed exclusively by destination sovereign immigration ministries and bilateral treaties.",

    documents: {
      image: "/img/destinations/france/documents.jpg",
      imageAlt: "Organised visa documents, passport and photos on a desk",
      tag: "Consular Pre-Screen Ready",
      items: [
        { title: "Valid Original Passport", text: "Minimum 6 months validity • 2 blank pages" },
        { title: "Completed Application Form", text: "Official portal lodging • Duly signed" },
        { title: "Biometric Photographs", text: "ICAO standard 35×45mm • White backdrop" },
        { title: "Confirmed Flight Itinerary", text: "Return flight reservation with PNR" },
        { title: "Accommodation Proof", text: "Hotel vouchers or host declaration" },
        { title: "Bank Solvency Proof", text: "3–6 months certified original statements" },
        { title: "Employment Leave Letter", text: "No Objection Certificate (NOC) on letterhead" },
        { title: "Travel Medical Insurance", text: "Min. €30,000 emergency coverage" },
      ],
    },

    steps: [
      { icon: "pin", title: "Select Destination", text: "Choose your travel country and specify intended arrival and departure dates." },
      { icon: "checklist", title: "Check Criteria", text: "Verify sovereign eligibility rules and specific checklists for your passport." },
      { icon: "copy", title: "Prepare Dossier", text: "Collate certified financial proofs, booking vouchers, and application forms." },
      { icon: "fingerprint", title: "Submit Filing", text: "Attend biometric appointment at VAC or lodge digital electronic eVisa." },
      { icon: "star", title: "Collect Visa", text: "Monitor dispatch status, consular decision, and receive passport clearance." },
    ],

    guidance: {
      image: "/img/destinations/france/partner.jpg",
      imageAlt: "Visa consultant helping a traveller with documents",
      captionTitle: "Dedicated Consular Case Officers",
      captionText: "End-to-end guidance backed by comprehensive sovereign immigration protocols.",
      items: [
        { icon: "shield", tone: "blue", title: "Visa Information & Eligibility", text: "Authoritative breakdown of destination requirements, embassy fees, biometric centers, and allowable stay lengths." },
        { icon: "list", tone: "blue", title: "Document Preparation Guidance", text: "Structured pre-screening of your financial records, photos, itineraries, and invitation paperwork to eliminate omissions." },
        { icon: "calendar", tone: "gold", title: "Application & Slot Guidance", text: "Step-by-step navigation of official consular portals, appointment slot booking, and expedited biometric submissions." },
        { icon: "user", tone: "navy", title: "Personalised Consular Support", text: "Dedicated 1-on-1 advisor assistance tailored to your travel history, past clearances, and specific vacation itinerary." },
      ],
    },

    notice: {
      points: [
        "Visa requirements depend strictly on your citizenship, destination sovereign laws, and verified travel purpose.",
        "Visa validity and permissible duration of stay (e.g. 90/180-day rule) are determined solely by issuing immigration authorities.",
        "Consular officers retain the right to request additional proofs, financial affidavits, or personal interviews at their discretion.",
        "Processing turnaround times vary significantly by season, embassy workload, and national biometric verification queues.",
      ],
      footnote:
        "* Notice: Final issuance decisions rest exclusively with the sovereign government; The Visa Hub provides accredited procedural and documentation preparation assistance.",
    },

    faqTitle: "Tourist Visa – Frequently Asked Questions",
    faqs: [
      { question: "What is a tourist visa?", answer: "A tourist visa is an official government clearance granting a foreign national permission to enter a country for recreation, sightseeing, holidays, or informal family visits for a specified, limited timeframe. It does not allow paid employment or permanent residency." },
      { question: "Who needs a tourist visa for international travel?", answer: "It depends on your passport and your destination. Some countries let certain nationalities visit without a visa or with a quick electronic authorisation, while others require a full consular visa. Check the destination page for your passport." },
      { question: "What documents are generally required for a tourist visa?", answer: "Usually a valid passport, completed application form, photos, flight and hotel bookings, recent bank statements, travel insurance and, if employed, a leave letter from your employer. Each country has its own exact list." },
      { question: "Can I apply for a tourist visa to visit multiple destinations?", answer: "Yes, in some cases. For example, a Schengen visa covers travel across the Schengen Area. You normally apply to the country where you will spend the most time, or where you enter first if stays are equal." },
      { question: "How long does tourist visa processing usually take?", answer: "It varies by country and season — from a few days for some e-Visas to several weeks for consular visas. Apply early, ideally at least 3 to 4 weeks before travel." },
      { question: "Can I extend my tourist visa once I arrive at the destination?", answer: "Extensions are rare and only possible in some countries for exceptional reasons. Plan your trip within the stay allowed on your visa." },
      { question: "Can I engage in business meetings or work using a tourist visa?", answer: "No paid work is allowed on a tourist visa. For business meetings or conferences, apply for a business visa instead." },
      { question: "Does The Visa Hub guarantee tourist visa approval?", answer: "No. Visa decisions are made only by the embassy or consulate. We help you understand the requirements and prepare a complete, accurate application." },
    ],

    cta: {
      title: "Let’s Help You Prepare for Your Next Trip.",
      text: "Explore your destination, understand the relevant tourist visa requirements, and connect with our consular specialists for structured, pre-verified guidance.",
      image: "/img/how-it-works/cta.jpg",
      imageAlt: "Traveller looking at an airport departures board",
    },
  },
];

/* ---------- "Explore Other Visa Services" cards ---------- */
export const otherServices = [
  { slug: "tourist", icon: "luggage", tone: "blue", title: "Tourist Visa", text: "Holidays, sightseeing, and family visits with structured checklists.", link: "Learn More", href: "/visa-services/tourist" },
  { slug: "business", icon: "briefcase", tone: "blue", title: "Business Visa", text: "Corporate meetings, client negotiations, and commercial trade fairs.", link: "Learn More", href: "/visa-services/business" },
  { slug: "student", icon: "graduation", tone: "blue", title: "Student Visa", text: "Higher education degrees, language study, and student exchange paths.", link: "Learn More", href: "/visa-services/student" },
  { slug: "work", icon: "idCard", tone: "gold", title: "Work Visa", text: "Employment authorization, skilled relocation, and talent passport routes.", link: "Learn More", href: "/visa-services/work" },
  { slug: "transit", icon: "transit", tone: "grey", title: "Transit Visa", text: "Airport airside layovers and sovereign direct transit procedures.", link: "Learn More", href: "/visa-services/transit" },
  { slug: "consultation", icon: "headset", tone: "navy", title: "Visa Consultation", text: "1-on-1 strategic advisory for multi-leg itineraries and complex applications.", link: "Consult Now", href: "/contact" },
];

/* ---------- Short pages for the other visa types ----------
   Built from the Visa Services data (consultation has its own page). */
const basicServices = services.filter((s) => s.href?.startsWith("/visa-services/"));

function buildBasicPage(s) {
  const name = `${s.navLabel} Visa`;
  return {
    slug: s.id,
    name,
    pill: `Explore Visa Services • ${s.eyebrow?.split("•").pop().trim() ?? name}`,
    titleMain: `${name} Assistance for Your Next`,
    titleAccent: "International Journey.",
    intro: s.text,
    applyLabel: `Apply for ${name}`,
    image: `/img/visa-services/${s.id}.jpg`,
    imageAlt: s.imageAlt ?? name,
    heroCard: { label: "Verified Consular Category", title: name, text: s.badge?.text ?? "" },
    points: s.points ?? [],
    purposes: [],
    destinations: [],
    requirements: [],
    steps: [],
    faqs: [],
    cta: {
      title: "Let’s Help You Prepare for Your Next Trip.",
      text: `Understand the ${name.toLowerCase()} requirements for your destination and connect with our consular specialists for structured guidance.`,
    },
  };
}

// Full page -> short page -> undefined (page shows 404)
export function getCategory(slug) {
  const full = categories.find((c) => c.slug === slug);
  if (full) return full;
  const basic = basicServices.find((s) => s.id === slug);
  return basic ? buildBasicPage(basic) : undefined;
}

// Every slug that should be built as a static page (Set removes duplicates)
export function getAllSlugs() {
  return [...new Set([...categories.map((c) => c.slug), ...basicServices.map((s) => s.id)])];
}

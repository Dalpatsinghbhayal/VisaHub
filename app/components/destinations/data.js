/* =====================================================
   EXPLORE DESTINATIONS - CENTRALIZED DATA
   Add new destinations by creating entries in the countries array.
   Each country card links to /destinations/<name in small letters with "-">
   e.g. "South Korea" -> /destinations/south-korea
   ===================================================== */

// Available region filter options
export const regionOptions = [
  "All Regions",
  "Europe",
  "Asia",
  "Middle East",
  "North America",
  "Oceania",
  "Africa",
  "South America",
];

// Available visa category filter options
export const categoryOptions = [
  "All Visa Types",
  "Tourist",
  "Business",
  "Student",
  "Transit",
];

// Available passport filter options
export const passportOptions = [
  "All Passports",
  "Indian Passport",
  "Nepali Passport",
  "Bangladeshi Passport",
  "Sri Lankan Passport",
];

// Popular Destinations
export const popular = [
  {
    flag: "🇨🇦",
    country: "Canada",
    region: "North America",
    title: "Canadian Visitor & ETA Protocols",
    text: "Streamlined biometric submission, Express eTA portal verification, and 10-year multiple-entry standard tourist clearances.",
    tags: ["Tourist Visa", "eTA Electronic"],
    image: "/img/explore/popular/canada.jpg",
    href: "/destinations/canada",
    big: true,
  },
  {
    flag: "🇦🇪",
    country: "UAE",
    region: "Middle East",
    title: "Dubai & Abu Dhabi Entry",
    text: "Accelerated 30/60 day single and multiple-entry e-Visa issuance with 24-hour priority consular dispatch.",
    tags: ["30/60 Days", "Transit Permit"],
    image: "/img/explore/popular/uae.jpg",
    href: "/destinations/uae",
    big: true,
  },
  {
    flag: "🇬🇧",
    country: "United Kingdom",
    region: "Europe",
    title: "Standard Visitor Visa",
    text: "UKVI document harmonization, TLScontact priority slot management, and conference endorsements.",
    tags: ["Standard Visitor"],
    image: "/img/explore/popular/uk.jpg",
    href: "/destinations/united-kingdom",
  },
  {
    flag: "🇦🇺",
    country: "Australia",
    region: "Oceania",
    title: "Subclass 600 & eVisitor",
    text: "Comprehensive Department of Home Affairs ImmiAccount management and genuine temporary entrant (GTE) support.",
    tags: ["Subclass 600 / ETA"],
    image: "/img/explore/popular/australia.jpg",
    href: "/destinations/australia",
  },
  {
    flag: "🇺🇸",
    country: "United States",
    region: "North America",
    title: "B1/B2 Visitor & ESTA",
    text: "DS-160 consular filing precision, official embassy interview schedule optimization, and ESTA pre-clearance.",
    tags: ["B1/B2 Tourist / ESTA"],
    image: "/img/explore/popular/usa.jpg",
    href: "/destinations/united-states",
  },
];

// Country Directory (13 countries currently available)
export const countries = [
  {
    name: "France",
    flag: "🇫🇷",
    region: "Europe",
    tags: ["Schengen Type C", "Long-Stay VLS-TS"],
    categories: ["Tourist", "Business", "Student", "Transit"],
    text: "France-Visas portal guidance, TLScontact / VFS appointments, and Schengen short-stay filings.",
  },
  {
    name: "Germany",
    flag: "🇩🇪",
    region: "Europe",
    tags: ["Schengen C", "National D"],
    categories: ["Tourist", "Business", "Student"],
    text: "Standard Schengen tourist, business conference, and job-seeker national visa guidance.",
  },
  {
    name: "Australia",
    flag: "🇦🇺",
    region: "Oceania",
    tags: ["Subclass 600", "ETA / eVisitor"],
    categories: ["Tourist", "Business", "Student"],
    text: "Visitor streams, ETA subclass 601, and biometrics collection via VFS centres.",
  },
  {
    name: "Canada",
    flag: "🇨🇦",
    region: "North America",
    tags: ["Temporary Resident", "eTA Clearance"],
    categories: ["Tourist", "Student", "Transit"],
    text: "Visitor visa (TRV) portals via IRCC, biometric submissions, and eTA approvals.",
  },
  {
    name: "Italy",
    flag: "🇮🇹",
    region: "Europe",
    tags: ["Tourist Type C", "Business / Study"],
    categories: ["Tourist", "Business", "Student"],
    text: "Italian consular appointments via VFS/TLS, accommodation validation, and travel insurance checks.",
  },
  {
    name: "Switzerland",
    flag: "🇨🇭",
    region: "Europe",
    tags: ["Schengen C", "Financial Solvency"],
    categories: ["Tourist", "Business"],
    text: "Alpine entry requirements, rigorous daily subsistence financial proofs, and Schengen filings.",
  },
  {
    name: "South Korea",
    flag: "🇰🇷",
    region: "Asia",
    tags: ["K-ETA Electronic", "C-3-9 Tourist"],
    categories: ["Tourist", "Business", "Transit"],
    text: "Official K-ETA pre-travel clearance for eligible countries and consular C-3 visitor visas.",
  },
  {
    name: "Thailand",
    flag: "🇹🇭",
    region: "Asia",
    tags: ["Thailand eVisa", "Tourist Exemption"],
    categories: ["Tourist", "Transit"],
    text: "Official Thai e-Visa online platform guidance, single-entry permits, and exemption checks.",
  },
  {
    name: "Saudi Arabia",
    flag: "🇸🇦",
    region: "Middle East",
    tags: ["Tourist eVisa", "Business / Umrah"],
    categories: ["Tourist", "Business"],
    text: "Multi-entry 1-year tourist eVisas, MOFA commercial clearances, and Umrah guidance.",
  },
  {
    name: "Spain",
    flag: "🇪🇸",
    region: "Europe",
    tags: ["Schengen BLS", "Digital Nomad D"],
    categories: ["Tourist", "Business", "Student"],
    text: "BLS International submission appointments, tourism checklists, and digital nomad permits.",
  },
  {
    name: "Netherlands",
    flag: "🇳🇱",
    region: "Europe",
    tags: ["Schengen Short-Stay", "VFS Global"],
    categories: ["Tourist", "Business", "Transit"],
    text: "Ministry of Foreign Affairs Netherlands entry forms, bank statements, and VFS slots.",
  },
  {
    name: "New Zealand",
    flag: "🇳🇿",
    region: "Oceania",
    tags: ["NZeTA Clearance", "Visitor Visa"],
    categories: ["Tourist", "Student", "Transit"],
    text: "NZeTA pre-departure travel authorizations and Immigration New Zealand visitor visas.",
  },
  {
    name: "Brazil",
    flag: "🇧🇷",
    region: "South America",
    tags: ["Brazil e-Visa", "VIVIS Tourist"],
    categories: ["Tourist", "Business"],
    text: "Electronic visitor visa filings, proof of return passage, and bank statement checks.",
  },
  {
    name: "Singapore",
    flag: "🇸🇬",
    region: "Asia",
    tags: ["ICA e-Visa", "SG Arrival Card"],
    categories: ["Tourist", "Business", "Transit"],
    text: "Electronic short-stay visit passes, SG Arrival Card filings, and authorised agent guidance.",
  },
];

// Regional destination information
export const regions = [
  {
    name: "Europe",
    count: "29+ Countries",
    icon: "castle",
    text: "Schengen Area member states, United Kingdom, Ireland, and Eastern European travel authorizations.",
  },
  {
    name: "Asia",
    count: "20+ Countries",
    icon: "pagoda",
    text: "East Asia, Southeast Asian eVisa portals, Japan, South Korea, India, and ASEAN travel rules.",
  },
  {
    name: "Middle East",
    count: "8+ Countries",
    icon: "mosque",
    text: "UAE entry permits, Saudi Arabia multi-eVisas, Qatar Hayya clearance, and Gulf Cooperation Council rules.",
  },
  {
    name: "North America",
    count: "3+ Countries",
    icon: "city",
    text: "United States DS-160/ESTA filings, Canada visitor visas & eTAs, and Mexican consular authorizations.",
  },
  {
    name: "Oceania",
    count: "4+ Countries",
    icon: "sail",
    text: "Australian Subclass 600, ETA eVisitor systems, and New Zealand NZeTA pre-arrival clearance.",
  },
  {
    name: "Africa",
    count: "8+ Countries",
    icon: "trees",
    text: "Kenya eTA, South Africa tourist permits, Egypt eVisa, Morocco, and East African unified tourist visas.",
  },
  {
    name: "South America",
    count: "6+ Countries",
    icon: "mountain",
    text: "Brazil electronic visas, Argentina reciprocity clearance, Colombia, and Peru entry prerequisites.",
  },
];
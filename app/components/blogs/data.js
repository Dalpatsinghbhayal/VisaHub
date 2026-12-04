/* =====================================================
   BLOGS PAGE — content
   All text lives here so components stay small.
   Add new articles to the "articles" array: the filter,
   search and "Load More" button pick them up automatically.
   ===================================================== */

// Filter chips (value must match an article "category", except "all")
export const categories = [
  { value: "all", label: "All Articles" },
  { value: "Visa Guides", label: "Visa Guides" },
  { value: "Destination Guides", label: "Destination Guides" },
  { value: "Travel Tips", label: "Travel Tips" },
  { value: "Visa Updates", label: "Visa Updates" },
  { value: "Application Advice", label: "Application Advice" },
];

// Big "Editor's Pick" article at the top
export const featured = {
  slug: "european-border-control-schengen-changes",
  category: "Visa Guides",
  date: "October 2025",
  title: "Navigating the New European Border Control & Schengen Visa Changes",
  excerpt:
    "A comprehensive operational breakdown of biometric border entry updates, multi-entry travel authorization timelines, and what every frequent international traveler needs to prepare before their departure.",
  stats: [
    { label: "Jurisdictions Affected", value: "29 Nations" },
    { label: "Operational Readiness", value: "Immediate Effect" },
  ],
  readTime: "8 min read",
  author: "By Consular Board",
  image: "/img/blogs/featured.jpg",
  imageAlt: "Paris balcony at sunset with a view of the Seine",
};

// Article cards
export const articles = [
  {
    slug: "london-westminster-visa-requirements",
    category: "Destination Guides",
    readTime: "6 min read",
    tag: "Updated Recently",
    title: "London & Westminster: Business & Tourist Visa Requirements Decoded",
    excerpt:
      "Essential prerequisites, Standard Visitor visa appointment schedules, and TLScontact document submission protocols for the UK.",
    image: "/img/blogs/london.jpg",
    imageAlt: "Westminster Bridge and the Houses of Parliament in London",
  },
  {
    slug: "biometric-passport-document-preparation",
    category: "Visa Guides",
    readTime: "5 min read",
    tag: "Advisory Desk",
    title: "Biometric Passport & Document Preparation: Avoiding Common Filing Errors",
    excerpt:
      "The exact document audit standards required by sovereign consulates, from 6-month validity thresholds to certified translation criteria.",
    image: "/img/blogs/passport.jpg",
    imageAlt: "Passport with visa stamps, a watch and a pen on a table",
  },
  {
    slug: "japan-evisa-tokyo-mount-fuji",
    category: "Destination Guides",
    readTime: "7 min read",
    tag: "Travel Spotlight",
    title: "Japan eVisa & Cultural Exploration: Tokyo to Mount Fuji",
    excerpt:
      "A complete walkthrough of the electronic visa platform, processing windows, and itinerary documentation for travelers.",
    image: "/img/blogs/japan.jpg",
    imageAlt: "Pagoda with cherry blossoms and Mount Fuji behind",
  },
  {
    slug: "executive-traveler-airside-transit",
    category: "Travel Tips",
    readTime: "4 min read",
    tag: "Logistics",
    title: "The Executive Traveler: Fast-Track Air Transit & International Layover Protocols",
    excerpt:
      "How Direct Airside Transit Visas (DATV) work, when you need airside clearance, and navigating sovereign multi-carrier transfers.",
    image: "/img/blogs/transit.jpg",
    imageAlt: "Business traveller walking through an airport terminal",
  },
  {
    slug: "singapore-southeast-asia-business-mobility",
    category: "Destination Guides",
    readTime: "6 min read",
    tag: "Global Hubs",
    title: "Singapore & Southeast Asia: Business Executive Pass & Regional Mobility",
    excerpt:
      "Entry requirements, digital arrival card filings, and immigration pathways for regional conferences and commercial forums.",
    image: "/img/blogs/singapore.jpg",
    imageAlt: "Singapore skyline with Marina Bay and Gardens by the Bay",
  },
  {
    slug: "consular-interview-preparation",
    category: "Application Advice",
    readTime: "5 min read",
    tag: "Consular Review",
    title: "1-on-1 Consular Consultations: How to Prepare Your Dossier for Interview Success",
    excerpt:
      "Proven interview preparation frameworks, understanding consular discretion, and assembling financial sufficiency records.",
    image: "/img/about/consultation.jpg",
    imageAlt: "Visa applicant preparing documents for a consular interview",
  },
];

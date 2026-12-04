/* =====================================================
   BLOG DETAIL — article content
   - "posts" holds full articles (sections + blocks).
   - getPost(slug) finds a full post first. If there is none,
     it builds a short post from the card data in ../data.js,
     so every "Read Guide" link opens a page (no 404).
   - Every block has a "type". ArticleSection.jsx picks the
     right component for each type.
   ===================================================== */

import { articles, featured } from "../data";

/* ---------- Full articles ---------- */
export const posts = [
  {
    // Same slug as the "Editor's Pick" on /blogs, so "Read Full Article" opens this
    slug: "european-border-control-schengen-changes",
    category: "Visa Guides",
    breadcrumb: "Understanding International Visa Requirements",
    badge: "Visa Guides • Consular Advisory",
    dossierId: "VHB-2025-09A",
    title: "Your Guide to Understanding International Visa Requirements",
    excerpt:
      "A comprehensive operational breakdown of sovereign visa categories, biometric application timelines, essential supporting dossiers, and the critical regulatory differences between visas, e-Visas, and digital entry authorizations prior to departure.",
    author: "The Visa Hub Editorial Board",
    initials: "VH",
    published: "Oct 24, 2025",
    publishedIso: "2025-10-24",
    updated: "Nov 12, 2025",
    updatedIso: "2025-11-12",
    readTime: "8 min read",
    image: "/img/blog-detail/hero.jpg",
    imageAlt: "Coffee and passports on a Paris balcony overlooking the Eiffel Tower",
    caption:
      "International travel preparation starts with verifying sovereign entry frameworks well in advance of departure.",
    captionPlace: "Schengen Zone Ingress • Paris, France",

    intro: [
      "In an era defined by fluid geopolitical boundaries and real-time electronic border governance, international entry requirements have evolved far beyond the classic passport stamp. Navigating global migration mandates demands an exacting understanding of sovereign law, diplomatic protocols, and precise biometrics.",
      "Whether you are an international corporate executive preparing an urgent multi-leg roadshow or an independent traveler coordinating long-stay residency, misinterpreting immigration requirements remains the single largest vector for airline boarding denials and consular border exclusions.",
    ],

    sections: [
      {
        id: "visas-vs-travel-authorizations",
        toc: "Visas vs. Travel Authorizations",
        title: "The Fundamental Distinction: Visas vs. Electronic Travel Authorizations",
        text: "A primary source of confusion for transatlantic and transpacific itineraries is distinguishing between an official consular visa and an electronic travel clearance. While both confer permission to present oneself at a sovereign border gate, their legal standing and verification paths diverge sharply.",
        blocks: [
          {
            type: "compare",
            items: [
              {
                icon: "idCard",
                title: "Consular Physical / Sticker Visas",
                text: "Issued directly by a sovereign embassy or consular mission. It involves bilateral background vetting, physical passport submission, biometric collection (fingerprints/iris scan), and judicial review by an appointed visa adjudicator.",
                example: "Examples: Schengen Type C, UK Standard Visitor, US B1/B2",
              },
              {
                icon: "signal",
                title: "Electronic Travel Authorizations (eTA)",
                text: "Automated border pre-screening instruments exclusively created for citizens of visa-waiver partner countries. They link electronically to your biometric passport chip without requiring consular interviews or physical vignette stickers.",
                example: "Examples: US ESTA, European ETIAS, UK ETA, Canada eTA",
              },
            ],
          },
          {
            type: "note",
            icon: "info",
            title: "Key Consular Takeaway",
            text: "An Electronic Travel Authorization (eTA) is an entry pre-screening for visa-exempt nationals, whereas a formal visa requires bilateral consular review and biometric submission. Holding either document does not guarantee sovereign admission—that authority rests permanently with the border officer upon physical arrival.",
          },
        ],
      },
      {
        id: "sovereign-classifications",
        toc: "The 5 Sovereign Classifications",
        title: "The Five Primary Sovereign Visa Classifications",
        text: "Applying for an incorrect category remains the most frequent reason for immediate consular refusal. Sovereign foreign offices categorize ingress permissions according to traveler intent, duration of stay, and fiscal origin.",
        blocks: [
          {
            type: "table",
            caption: "Visa categories, validity, required proof and processing time",
            columns: ["Visa Category", "Typical Validity", "Primary Proof Required", "Processing Window"],
            rows: [
              { icon: "plane", category: "Tourist / Visitor", validity: "30 to 90 Days", proof: "Hotel reservation, return airfare, certified bank statements", window: "10 - 20 Business Days" },
              { icon: "briefcase", category: "Business & Corporate", validity: "90 to 180 Days (Multiple)", proof: "Host corporation invitation letter, employer guarantee, commercial agenda", window: "5 - 15 Business Days" },
              { icon: "graduation", category: "Student & Academic", validity: "Duration of Course + 60d", proof: "Approved COE / CAS letter, tuition deposit escrow, linguistic test score", window: "3 - 8 Calendar Weeks" },
              { icon: "luggage", category: "Work & Mobility Permits", validity: "1 to 5 Years", proof: "Ministry of Labour quota approval, sovereign sponsorship certificate", window: "6 - 12 Calendar Weeks" },
              { icon: "transit", category: "Airside Transit (DATV)", validity: "24 to 48 Hours", proof: "Confirmed connecting boarding pass, valid entry visa for final destination", window: "3 - 7 Business Days" },
            ],
          },
          {
            type: "callout",
            title: "Crucial Distinctions in Business Ingress",
            text: "Under sovereign frameworks including the Schengen Borders Code and US Title 8, Business Visas strictly prohibit engaging in gainful local employment or receiving compensation from a domestic source. They are legally restricted to commercial negotiations, technical contract reviews, and attending trade expositions.",
          },
        ],
      },
      {
        id: "application-dossier",
        toc: "Building Your Application Dossier",
        title: "Building an Unimpeachable Application Dossier",
        text: "Consular adjudicators work under severe time constraints, reviewing hundreds of applications per shift. A disorganized or incomplete packet leads to administrative processing delays or summary denial. Your application must tell an airtight narrative of financial self-sufficiency and definitive intent to return.",
        blocks: [
          {
            type: "figure",
            image: "/img/blog-detail/dossier.jpg",
            alt: "Passports, boarding passes, headphones and coffee on a wooden desk",
            caption: "Consulates require complete financial and itinerary proof prior to biometric capture.",
            label: "Biometric Validation Desk",
          },
          {
            type: "checks",
            items: [
              { title: "Valid Passport Specifications", text: "Must possess a minimum of six months remaining validity beyond your planned departure date from the host nation, with at least two consecutively facing blank visa endorsement pages." },
              { title: "Financial Sufficiency Records", text: "Three to six months of official certified bank statements bearing branch wet-stamps or digital cryptographic verification seals. Sudden unexplained capital inflows trigger mandatory audit requests." },
              { title: "Ties to Home Jurisdiction", text: "Formal employer leave authorization specifying position, annual salary, and approved return date. Real estate deeds or registered family dependencies further reinforce non-immigrant intent." },
              { title: "Consular Medical & Ingress Insurance", text: "Mandatory for Schengen (minimum €30,000 emergency medical and repatriation coverage) and other sovereign bodies. Insurance policies must explicitly display jurisdiction coverage terms." },
            ],
          },
          { type: "advisory" },
        ],
      },
      {
        id: "timelines-consular-delays",
        toc: "Timelines & Consular Delays",
        title: "Processing Timelines & Avoiding Costly Delays",
        text: "Visa processing velocity is dictated by seasonal demand spikes, diplomatic relations, and bilateral verification backlogs. During peak seasons (May–September and November–January), standard processing queues expand by up to 300%.",
        blocks: [
          {
            type: "timeline",
            title: "Recommended Consular Submission Horizon",
            steps: [
              { mark: "T-90", label: "90 Days Prior", text: "Review sovereign passport validity requirements and order fresh certified bank records." },
              { mark: "T-45", label: "45 Days Prior", text: "Secure embassy biometrics appointment and finalize official flight/hotel itinerary reservations." },
              { mark: "T-15", label: "15 Days Prior", text: "Collect endorsed passport vignette. Perform immediate alphanumeric name & date audit on the visa foil." },
            ],
          },
          {
            type: "note",
            icon: "gavel",
            variant: "border",
            title: "Official Sovereign Clarification",
            text: "Sovereign immigration ministries, consular desks, and high commissions retain sole, unappealable authority over visa adjudications, security background screenings, and mandatory interview calls. The Visa Hub provides expert procedural compliance, dossier structuring, and accredited expedited appointment logistics.",
          },
        ],
      },
      {
        id: "final-checklist",
        toc: "Final Checklist & Summary",
        title: "Final Thoughts & Pre-Flight Departure Checklist",
        text: "Global mobility rewards proactive procedural discipline. As sovereign immigration systems transition to fully digital Entry/Exit Systems (EES) and automated facial recognition corridors, precision in your preliminary paperwork is non-negotiable.",
        blocks: [
          {
            type: "checklist",
            items: [
              { lead: "Double-check spelling:", text: "Ensure names on flight tickets, passport machine-readable zones (MRZ), and visa stamps match character-for-character." },
              { lead: "Print physical paper copies:", text: "Even for e-Visas or eTAs, border gates occasionally experience system outages where offline physical proof is requested." },
              { lead: "Verify multi-entry validity:", text: "If transiting between the Schengen zone and the UK or Balkans, confirm your visa specifies \"MULT\" rather than single entry." },
              { lead: "Keep contact cards accessible:", text: "Retain your sponsor or host company’s direct telephone and business registration number on your mobile device." },
            ],
          },
        ],
      },
    ],

    authorBio:
      "Authored collaboratively by senior diplomatic logistics analysts, accredited immigration attorneys, and former bilateral consular desk officers. Every insight is vetted against active IATA Timatic feeds and sovereign ministry gazettes.",

    related: [
      "tourist-visa-vs-business-visa",
      "london-westminster-visa-requirements",
      "biometric-passport-document-preparation",
    ],
  },
];

/* ---------- Extra cards used only in "Related" ----------
   They also get a basic page through getPost(). */
export const relatedExtras = [
  {
    slug: "tourist-visa-vs-business-visa",
    category: "Visa Guides",
    readTime: "6 min read",
    tag: "Visa Basics",
    date: "Nov 04, 2025",
    title: "Tourist Visa vs Business Visa: Understanding the Fundamental Difference",
    excerpt:
      "Critical corporate legal criteria regarding remunerative work restrictions and diplomatic meeting parameters abroad.",
    image: "/img/blog-detail/related-tourist.jpg",
    imageAlt: "Laptop showing an approved UK visa next to a passport and coffee",
  },
];

// Every article that has a card somewhere on the site
const allCards = [featured, ...articles, ...relatedExtras];

/* Find a post by slug.
   1. full post from "posts"
   2. otherwise a short post built from card data
   3. otherwise undefined -> the page shows 404 */
export function getPost(slug) {
  const full = posts.find((p) => p.slug === slug);
  if (full) return full;

  const card = allCards.find((c) => c.slug === slug);
  if (!card) return undefined;

  return {
    slug: card.slug,
    category: card.category,
    breadcrumb: card.title,
    badge: card.category,
    title: card.title,
    excerpt: card.excerpt,
    author: "The Visa Hub Editorial Board",
    initials: "VH",
    readTime: card.readTime,
    image: card.image,
    imageAlt: card.imageAlt,
    intro: [card.excerpt],
    sections: [],
    related: [],
  };
}

// Every slug that should be built as a static page
export function getAllSlugs() {
  // Set removes duplicates
  return [...new Set([...posts, ...allCards].map((p) => p.slug))];
}

// Card data for the "Related" section (unknown slugs are skipped)
export function getRelatedCards(slugs) {
  return slugs
    .map((slug) => allCards.find((c) => c.slug === slug))
    .filter(Boolean);
}

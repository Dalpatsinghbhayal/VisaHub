/* =====================================================
   HELP CENTER — all page text in one place.
   To add a question: copy one object in `faqs` and change it.
   `topic` must be one of the ids in `topics`.
   ===================================================== */

export const PAGE_URL = "/help-center";

// Popular searches under the hero search bar
export const popularSearches = [
  "Schengen rules",
  "Processing times",
  "Document checklists",
  "UK ETA",
  "eVisa validity",
];

// FAQ filter tabs (id is used in the URL: ?topic=documents)
export const topics = [
  { id: "all", label: "All Questions" },
  { id: "requirements", label: "Visa Requirements" },
  { id: "process", label: "Application Process" },
  { id: "documents", label: "Documents & Preparation" },
  { id: "destinations", label: "Destinations & Visa Types" },
  { id: "status", label: "Application Status" },
  { id: "support", label: "General Support" },
];

// "Find Help by Category" cards (icon names map to Icons.jsx in HelpCategories)
export const categories = [
  {
    topic: "requirements",
    icon: "clipboard",
    articles: 14,
    title: "Visa Requirements",
    text: "Entry rules, single vs multiple entry, sovereign validity & purpose classifications.",
    link: "Explore Requirements",
  },
  {
    topic: "process",
    icon: "network",
    articles: 18,
    title: "Application Process",
    text: "Step-by-step submission stages, embassy protocols, biometric scheduling & interview preparation.",
    link: "View Process",
  },
  {
    topic: "documents",
    icon: "folders",
    articles: 12,
    title: "Documents & Preparation",
    text: "Checklists, certified bank proof, photo guidelines & sworn translation standards.",
    link: "Check Documents",
  },
  {
    topic: "destinations",
    icon: "globe",
    articles: 22,
    title: "Destinations & Visa Types",
    text: "Country frameworks, Schengen 90/180 rules, GCC entry permits & regional treaties.",
    link: "Browse Destinations",
  },
  {
    topic: "status",
    icon: "search",
    articles: 9,
    title: "Application Status",
    text: "Tracking reference lookups, consulate queue windows, adjudication stages & notifications.",
    link: "Track Timelines",
  },
  {
    topic: "support",
    icon: "headset",
    articles: 11,
    title: "General Support",
    text: "Direct advisor consultations, document audits, service inquiries & helpline access.",
    link: "Contact Desk",
  },
];

// FAQ list. `keywords` only helps the search (it is not shown).
export const faqs = [
  {
    code: "REQ-01",
    topic: "requirements",
    question: "What is a visa?",
    answer:
      "A visa is official permission from a country that allows you to enter, stay or transit for a specific purpose and period. It can be a sticker in your passport, a stamp, or an electronic approval (eVisa or ETA).",
    keywords: "evisa eta entry permission",
  },
  {
    code: "REQ-02",
    topic: "requirements",
    question: "How do I know which visa category I need?",
    answer:
      "Your visa category depends on why you are travelling (tourism, business, study or work), how long you will stay, and your nationality. Our Visa Services pages explain each category, and a specialist can confirm the right one during a consultation.",
    keywords: "tourist business student work category",
  },
  {
    code: "REQ-03",
    topic: "requirements",
    question: "Do visa requirements vary by country?",
    answer:
      "Yes. Every country sets its own rules. For example, the Schengen area follows the 90/180-day rule, the UK now uses an Electronic Travel Authorisation (UK ETA) for many visitors, and GCC countries have their own entry permits.",
    keywords: "schengen rules 90/180 uk eta gcc",
  },
  {
    code: "REQ-04",
    topic: "requirements",
    question: "Can I travel without a visa?",
    answer:
      "Some passports can visit certain countries visa-free or with a simple online authorisation such as an ETA or ESTA. Visa-free entry still has limits on stay length and purpose, so always check the destination page before booking.",
    keywords: "visa free eta esta uk eta",
  },
  {
    code: "PROC-01",
    topic: "process",
    question: "How do I begin my visa application journey?",
    answer:
      "Start by choosing your destination and travel purpose, then review the requirements and document checklist. When you are ready, use Apply for Visa to start your application with our guided form.",
    keywords: "start apply begin",
  },
  {
    code: "PROC-02",
    topic: "process",
    question: "Can The Visa Hub help me prepare my application?",
    answer:
      "Yes. Our advisors review your forms and documents before submission, point out missing items, and explain embassy expectations so your application is complete and accurate.",
    keywords: "review audit help prepare",
  },
  {
    code: "PROC-03",
    topic: "process",
    question: "Where do I submit my visa application?",
    answer:
      "Depending on the country, applications are submitted online, at an embassy or consulate, or at an official visa application centre (VAC) where biometrics are taken. Your destination page lists the correct channel.",
    keywords: "embassy consulate vac biometrics submit",
  },
  {
    code: "PROC-04",
    topic: "process",
    question: "Does The Visa Hub guarantee visa approval?",
    answer:
      "No. Visa decisions are made only by the embassy or immigration authority. We help you prepare a complete, accurate application, which improves clarity, but no service can guarantee approval.",
    keywords: "guarantee approval refusal decision",
  },
  {
    code: "DOC-01",
    topic: "documents",
    question: "What documents are generally required for a visa application?",
    answer:
      "Most applications need a valid passport, recent photographs, a completed form, travel itinerary, accommodation proof, financial proof such as bank statements, and travel insurance. Each destination has its own document checklist.",
    keywords: "document checklists passport photo bank statement insurance",
  },
  {
    code: "DOC-02",
    topic: "documents",
    question: "How should I prepare my documents?",
    answer:
      "Use clear, recent copies, keep names and dates consistent across every document, and add certified translations where the embassy asks for them. Follow the photo size and format rules for your destination.",
    keywords: "document checklists translation photo prepare",
  },
  {
    code: "DOC-03",
    topic: "documents",
    question: "Can I submit additional documents if requested?",
    answer:
      "Yes. If the embassy asks for more information, send it before the deadline given in their request. Our team can help you understand what is being asked and prepare the extra documents.",
    keywords: "additional request deadline",
  },
  {
    code: "DEST-01",
    topic: "destinations",
    question: "Which destinations can I explore on The Visa Hub?",
    answer:
      "We cover 70+ destinations, including the Schengen area, the United Kingdom, the United States, Canada, Japan, Singapore and the UAE. Visit Explore Destinations to see the full list.",
    keywords: "countries schengen uk usa uae japan",
  },
  {
    code: "DEST-02",
    topic: "destinations",
    question: "Can I explore different visa categories for one destination?",
    answer:
      "Yes. Every destination page lists the available categories, such as tourist, business, student and work visas, with their requirements and typical processing times.",
    keywords: "categories processing times",
  },
  {
    code: "DEST-03",
    topic: "destinations",
    question: "Can I enquire about multiple destinations?",
    answer:
      "Of course. If your trip covers several countries, tell us all of them in your enquiry or consultation and we will explain the requirements for each one, including multi-country Schengen trips.",
    keywords: "multiple countries schengen enquiry",
  },
  {
    code: "STAT-01",
    topic: "status",
    question: "How can I check my visa application status?",
    answer:
      "Use the Track Application page with your reference number (for example THV-2026-8492) and the email or phone number on your application to see your current stage.",
    keywords: "track status reference",
  },
  {
    code: "STAT-02",
    topic: "status",
    question: "How long does visa processing take?",
    answer:
      "Processing times depend on the country, visa type and season. Many tourist visas take 10–20 working days, while some eVisas are approved within a few days. Always apply well before your travel date.",
    keywords: "processing times evisa validity days",
  },
  {
    code: "STAT-03",
    topic: "status",
    question: "What happens after my application is submitted?",
    answer:
      "The authority reviews your file and may ask for biometrics, an interview or extra documents. Once a decision is made, your passport or eVisa is returned, and you can check the visa's validity dates before you travel.",
    keywords: "after submit decision evisa validity",
  },
  {
    code: "SUPP-01",
    topic: "support",
    question: "How can I contact The Visa Hub?",
    answer:
      "Email support@thevisahub.com, call +1 (800) 847-2482 (Mon–Fri, 9:00 AM – 6:00 PM EST), or send a message from our Contact page.",
    keywords: "contact email phone helpline",
  },
  {
    code: "SUPP-02",
    topic: "support",
    question: "Can I speak with a visa specialist?",
    answer:
      "Yes. Book a one-on-one consultation by video or phone and a specialist will go through your options, documents and timelines with you.",
    keywords: "consultation specialist advisor",
  },
  {
    code: "SUPP-03",
    topic: "support",
    question: "How can I find the right visa service?",
    answer:
      "Browse Visa Services to compare categories, or use this Help Center search. If you are still unsure, our team will recommend the right service for your trip.",
    keywords: "service find right",
  },
];

// "Helpful Resources" cards
export const resources = [
  {
    icon: "globeSearch",
    title: "Explore Destinations",
    text: "Discover destination-specific visa information and available assistance across 70+ sovereign jurisdictions.",
    link: "Explore Destinations",
    href: "/destinations",
  },
  {
    icon: "badge",
    title: "Visa Services",
    text: "Understand the different visa categories, corporate mobility tracks, and consultation options.",
    link: "Explore Services",
    href: "/visa-services",
  },
  {
    icon: "route",
    title: "How It Works",
    text: "Learn how to navigate your visa assistance journey from eligibility to passport dispatch.",
    link: "View the Process",
    href: "/how-it-works",
  },
  {
    icon: "question",
    title: "Contact Us",
    text: "Connect with our accredited consular team for personalized guidance and dossier reviews.",
    link: "Contact Support",
    href: "/contact",
  },
];

// "Still Have Questions?" check list
export const supportPoints = [
  { strong: "24/7 Dedicated Consular Hotline:", text: "+1 (800) 847-2482" },
  { text: "Direct Case Manager Assignment within 12 hours" },
  { text: "Comprehensive Pre-Submission Dossier Auditing" },
];

/* -----------------------------------------------------
   Read ?topic= and ?q= safely from the URL.
   Unknown topics become "all"; the query is trimmed to 80 chars.
   ----------------------------------------------------- */
export function cleanFilters(params) {
  const rawTopic = typeof params?.topic === "string" ? params.topic : "all";
  const topic = topics.some((t) => t.id === rawTopic) ? rawTopic : "all";

  const rawQuery = typeof params?.q === "string" ? params.q : "";
  const query = rawQuery.replace(/\s+/g, " ").trim().slice(0, 80);

  return { topic, query };
}

// Filter FAQs by topic and search words (best matches first)
export function filterFaqs(topic, query) {
  const list = topic === "all" ? faqs : faqs.filter((f) => f.topic === topic);
  if (!query) return list;

  const words = query.toLowerCase().split(" ").filter((w) => w.length > 1);
  if (words.length === 0) return list;

  return list
    .map((faq) => {
      // split into whole words so "eta" does not match inside "details"
      const tokens = `${faq.question} ${faq.answer} ${faq.keywords}`
        .toLowerCase()
        .split(/[^a-z0-9/]+/);
      const score = words.filter((w) => tokens.some((t) => t.startsWith(w))).length;
      return { faq, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.faq);
}

// Build a Help Center link that keeps the filters (used by tabs and cards)
export function helpHref({ topic = "all", query = "" } = {}) {
  const params = new URLSearchParams();
  if (topic !== "all") params.set("topic", topic);
  if (query) params.set("q", query);
  const search = params.toString();
  return `${PAGE_URL}${search ? `?${search}` : ""}#faq`;
}

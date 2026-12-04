/* =====================================================
   PRIVACY POLICY — page info, table of contents and lists.
   Long paragraphs live inside each file in ./sections/
   ===================================================== */

export const policyInfo = {
  effective: "January 1, 2025",
  updated: "May 15, 2026",
  version: "2.4 (Official Legal Text)",
  email: "support@thevisahub.com",
  phone: "+1 (800) 847-2482",
  phoneHref: "tel:+18008472482",
};

// Left menu. `id` must match the id of each section.
export const tocItems = [
  { id: "introduction", label: "Introduction" },
  { id: "information-we-collect", label: "Information We Collect" },
  { id: "how-we-use-information", label: "How We Use Information" },
  { id: "cookies", label: "Cookies & Analytics" },
  { id: "sharing", label: "Sharing of Information" },
  { id: "storage-security", label: "Data Storage & Security" },
  { id: "retention", label: "Data Retention" },
  { id: "your-rights", label: "Your Privacy Rights" },
  { id: "third-party", label: "Third-Party Websites" },
  { id: "international-transfers", label: "International Transfers" },
  { id: "children", label: "Children's Privacy" },
  { id: "changes", label: "Changes to This Policy" },
  { id: "contact", label: "Questions & Contact" },
];

// 2a) Information you provide (two columns)
export const providedInfo = [
  "Full legal name and preferred aliases",
  "Primary and secondary email addresses",
  "Phone number (with international area code)",
  "Present country and city of legal residence",
  "Intended destination jurisdiction(s)",
  "Visa category (Tourist, Business, Student, Work)",
  "Anticipated itinerary dates and urgency status",
  "Current passport issuance nation & expiry year",
];

// 3) How we use information (icon names map in S03Use.jsx)
export const useCards = [
  {
    icon: "clipboard",
    title: "Consular Review & Assessment",
    text: "Reviewing inbound travel visa inquiries, determining destination admissibility parameters, and engineering verified document dossiers tailored to embassy guidelines.",
  },
  {
    icon: "message",
    title: "Operational Communications",
    text: "Transmitting mission appointment confirmations, biometric slot scheduling updates, document insufficiency notifications, and expedited clearance briefings.",
  },
  {
    icon: "shield",
    title: "Infrastructure Cyber Defense",
    text: "Detecting and thwarting malicious access attempts, automated scraping of visa requirement matrices, session hijacking, and fraudulent submission attempts.",
  },
  {
    icon: "gavel",
    title: "Statutory Legal Compliance",
    text: "Complying with applicable cross-border trade controls, fiscal invoicing auditing directives, and verified sovereign regulatory retention mandates.",
  },
];

// 4) Cookie types
export const cookieTypes = [
  {
    title: "Strictly Necessary Operational Cookies",
    badge: "Always Active",
    dark: true,
    text: "Required for basic site navigation, secure credential logins, load balancing routing, and session state continuity while completing multi-step destination pre-check questionnaires. These cookies do not store personally identifiable promotional markers and cannot be deactivated without impeding basic portal operations.",
  },
  {
    title: "Aggregated Performance & Analytics",
    badge: "User Configurable",
    dark: false,
    text: "We deploy privacy-conscious, de-identified analytics instrumentation to monitor page response latencies, outbound diplomatic reference link clicks, and aggregate navigation paths. IP masking is enforced at intake, ensuring that no individualized traveler profiles are constructed.",
  },
];

// 5) Who we share with (icon names map in S05Sharing.jsx)
export const sharingList = [
  {
    icon: "bank",
    title: "Diplomatic Missions & Authorized Consular Processing Centers:",
    text: "When formally requested and authorized by you, your verified application details and supporting dossiers are submitted to the designated embassy, high commission, or accredited biometric service center (e.g., VFS Global, TLScontact, BLS International).",
  },
  {
    icon: "server",
    title: "Technical Infrastructure Providers:",
    text: "Managed enterprise cloud providers, secure document transport carriers, and encrypted SMS/email delivery nodes operating under strict Data Processing Agreements (DPAs) and confidentiality constraints.",
  },
  {
    icon: "shield",
    title: "Legal & Regulatory Authorities:",
    text: "We may disclose data when compelled in good faith pursuant to a lawful court order, formal subpoena, or verified regulatory requirement issued by a competent sovereign court of jurisdiction.",
  },
];

// 6) Security cards (icon names map in S06Security.jsx)
export const securityCards = [
  { icon: "lock", title: "In-Transit Encryption", text: "Enforced TLS 1.3 encryption across all client interactions and transmission pipelines." },
  { icon: "id", title: "Role-Based Access", text: "Strict least-privilege protocols. Consular officers access records only for assigned applications." },
  { icon: "server", title: "Encrypted At-Rest", text: "Server storage volumes are encrypted with AES-256 standard with hardware security keys." },
];

// 7) Retention table
export const retentionRows = [
  { type: "Preliminary Inquiries", window: "90 days from inquiry closing", reason: "Facilitating continuity if traveler follows up" },
  { type: "Supporting Identity Files", window: "30 days after visa outcome decision", reason: "Consular verification and delivery confirmation" },
  { type: "Fiscal & Transaction Logs", window: "7 calendar years", reason: "Statutory corporate taxation and audit duties" },
];

// 8) Rights cards
export const rights = [
  { title: "Right of Access (SAR)", text: "The right to obtain formal confirmation and an unredacted copy of personal data retained by us." },
  { title: "Right of Rectification", text: "The right to mandate immediate correction of inaccurate, outdated, or incomplete personal details." },
  { title: "Right of Erasure", text: "The “Right to be Forgotten”, valid where retention is no longer necessary for compliance or active filing." },
  { title: "Right to Withdraw Consent", text: "You may rescind authorization at any time for non-essential communications without retroactive impact." },
];

// Bottom "Related governance portals" (icon names map in PpRelated.jsx)
export const relatedLinks = [
  { icon: "file", label: "Terms of Service", href: "/terms" },
  { icon: "sliders", label: "Cookie Preferences", href: "/cookies" },
  { icon: "shield", label: "Security Standards", href: "/security" },
  { icon: "calendar", label: "Book a Consultation", href: "/book-consultation", strong: true },
];

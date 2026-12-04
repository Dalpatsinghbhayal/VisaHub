/* =====================================================
   TERMS OF SERVICE — page info, menu and lists.
   Long paragraphs live inside each file in ./sections/
   ===================================================== */

export const termsInfo = {
  effective: "January 1, 2025",
  updated: "May 15, 2026",
  version: "3.1 (Official Document Text)",
  legalEmail: "legal@thevisahub.com",
  supportEmail: "support@thevisahub.com",
  phone: "+1 (800) 847-2482",
  phoneHref: "tel:+18008472482",
  // Put the real PDF at public/docs/terms-of-service.pdf
  pdfUrl: "/docs/terms-of-service.pdf",
  pdfSize: "384 KB",
};

// Left menu. `id` must match the id of each section.
export const tocItems = [
  { id: "introduction", label: "Introduction" },
  { id: "scope", label: "Scope of Services" },
  { id: "use-of-website", label: "Use of Website" },
  { id: "responsibilities", label: "User Responsibilities" },
  { id: "non-guarantee", label: "Advisory Non-Guarantee" },
  { id: "fees", label: "Fees, Charges & Payments" },
  { id: "processing-times", label: "Processing Times" },
  { id: "refunds", label: "Cancellations & Refunds" },
  { id: "intellectual-property", label: "Intellectual Property" },
  { id: "third-party", label: "Third-Party Services" },
  { id: "liability", label: "Limitation of Liability" },
  { id: "privacy", label: "Privacy & Personal Data" },
  { id: "changes", label: "Changes to These Terms" },
  { id: "governing-law", label: "Governing Law" },
  { id: "contact", label: "Contact & Legal Notices" },
];

// 2) Scope of services
export const services = [
  { title: "Sovereign Travel Entry Assessment:", text: "Jurisdictional evaluations of statutory entry prerequisites based on nationality, destination country, intended stay, and purpose of ingress." },
  { title: "Dossier Assembly & Document Quality Screening:", text: "Detailed auditing of passport scans, invitation letters, financial affidavits, biometric photo standards, and civil status certificates against consular benchmarks." },
  { title: "Biometric & Consular Appointment Coordination:", text: "Administrative queue assistance for scheduling in-person enrollment at accredited outsourced visa application centers (including VFS Global, TLScontact, BLS International, and sovereign consulates)." },
  { title: "1-on-1 Consular Consultations:", text: "Direct consultative sessions with experienced travel mobility specialists reviewing application completeness and potential refusal risks." },
];

// 3) Prohibited activities
export const prohibited = [
  "Scraping, crawling, or extracting visa requirements databases via automated bots, scripts, or spiders without express written consent.",
  "Reverse-engineering, decompiling, or probing vulnerabilities in our secure file transmission or identity verification APIs.",
  "Uploading infected, corrupted, malicious, or altered files containing trojans, worms, or unauthorized cryptographic payloads.",
  "Commercial resale, whitelabeling, or redistribution of The Visa Hub advisory dossiers to third parties for compensation.",
];

// 4) User warranties (A–D)
export const warranties = [
  { title: "Absolute Truthfulness & Authenticity", text: "All passport data, civil records, bank statements, employment verifications, and travel declarations provided must be 100% genuine, unaltered, and completely accurate. Submitting forged or misrepresented documents constitutes criminal fraud under international statutory codes." },
  { title: "Passport Validity Requirements", text: "You are solely responsible for ensuring your physical travel document maintains minimum jurisdictional validity (typically no less than six (6) months remaining past your intended departure date) and possesses sufficient unendorsed blank visa pages." },
  { title: "Full Disclosure of Immigration History", text: "You must truthfully disclose prior visa refusals, deportations, overstays, entry bans, criminal proceedings, or pending border reviews. Withholding historical immigration findings severely compromises dossier validity and violates these Terms." },
  { title: "Account Credential Safeguarding", text: "You must safeguard your applicant account credentials, multi-factor tokens, and intake links. You remain responsible for all interactions executed under your profile." },
];

// 5) Government authority list
export const authorityPowers = [
  "Approve, grant, refuse, reject, or revoke any visa application without providing exhaustive legal rationale.",
  "Demand supplementary documentation, physical bank statements, in-person interviews, or specialized medical tests at will.",
  "Alter entry validity spans, reduce requested stay durations, or impose single-entry limits at their unilateral discretion.",
  "Refuse sovereign border ingress to holders of valid visas at air, sea, or land arrival checkpoints pursuant to national security protocols.",
];

// 6) Fee categories
export const feeCategories = [
  { tag: "Category A", icon: "briefcase", title: "Professional Advisory & Filing Fees", text: "Fees charged directly by The Visa Hub for consultation hours, custom dossier creation, document verification, translation certification coordination, and concierge support." },
  { tag: "Category B", icon: "card", gold: true, title: "Consular & Government Statutory Dues", text: "Mandatory official dues levied directly by sovereign foreign affairs bodies, state ministries, and outsourced biometric hubs (e.g. VFS/TLS fees)." },
];

// Bottom "Related legal & regulatory frameworks"
export const relatedLinks = [
  { icon: "lock", label: "Privacy Policy", href: "/privacy", navy: true },
  { icon: "sliders", label: "Cookie Preferences", href: "/cookies" },
  { icon: "shield", label: "Security Standards", href: "/security" },
  { icon: "calendar", label: "Book a Consultation →", href: "/book-consultation", gold: true },
];

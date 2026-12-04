/* =====================================================
   APPLICATION RECORDS — server only (demo data)
   Imported only by actions.js and page.jsx (Server Components),
   so this file never reaches the browser.

   Each record stores only MASKED personal data
   ("A*** M***"), never full names or passport numbers.

   REAL APP: replace findRecord() with a database query, e.g.
   SELECT ... WHERE reference = $1 AND contact_hash = $2
   ===================================================== */

const journeyText = {
  received: "Your intake dossier and sovereign passport legalizations have been recorded in the central registry.",
  review: "Sovereign consular specialists are verifying travel credentials, Schengen insurance bonds, and biometrics.",
  process: "Progressing through consular security assessment, visa issuance queue, and diplomatic passport endorsement.",
  decision: "Official passport return dispatch with stamped visa vignette or sovereign consular declaration dispatch.",
};

export const records = [
  {
    reference: "THV-2026-8492",
    // contact can be the email OR the phone (digits only)
    contacts: ["applicant@executive.int", "447900123456"],
    demo: true,
    mission: "French Republic • Ministry for Europe and Foreign Affairs",
    status: { tone: "blue", label: "In Process: Document Review & Verification" },
    facts: [
      { label: "Applicant Identity", value: "A*** M***", sub: "Confidential Mask Active" },
      { label: "Visa Pathway", value: "Schengen Type C", sub: "Business / Multi-Entry" },
      { label: "Submission Date", value: "12 May 2026", sub: "09:14 CEST" },
      { label: "Last Vault Synchronization", value: "18 May 2026", sub: "14:30 UTC" },
    ],
    currentStep: 1, // 0-based: 0 received, 1 review, 2 process, 3 decision
    journey: [
      { date: "12 May 2026 • Completed", title: "Application Received", text: journeyText.received },
      { date: "18 May 2026 • Current Active", title: "Document Review", text: journeyText.review },
      { date: "Estimated 22 May", title: "Application In Process", text: journeyText.process },
      { date: "Final Phase", title: "Decision Communicated", text: journeyText.decision },
    ],
    particulars: [
      { label: "Lodging Diplomatic Mission", value: "Consulat Général de France (London)" },
      { label: "Biometric Pre-Clearance Key", value: "BIO-LDN-8841-A", mono: true },
      { label: "Tier Processing Speed", value: "Priority Consular Courier", highlight: true },
      { label: "Authorized Return Courier", value: "Diplomatic Secure Bag (Signed)" },
    ],
    velocity: 68,
    documents: [
      { name: "Original Sovereign Passport", status: "Verified" },
      { name: "Schengen Harmonized Application Form", status: "Lodged" },
      { name: "ICAO Compliant Biometric Photograph", status: "Under Review" },
      { name: "Supporting Financial & Accommodation Proof", status: "Under Review" },
      { name: "Diplomatic Schengen Repatriation Insurance (€30,000)", status: "Validated" },
    ],
  },
  {
    reference: "THV-2026-1173",
    contacts: ["traveller@example.com", "919800012345"],
    demo: true,
    mission: "United Kingdom • UK Visas and Immigration",
    status: { tone: "gold", label: "Action Required: Additional Document Requested" },
    facts: [
      { label: "Applicant Identity", value: "R*** S***", sub: "Confidential Mask Active" },
      { label: "Visa Pathway", value: "Standard Visitor", sub: "Tourism / 6 Months" },
      { label: "Submission Date", value: "02 May 2026", sub: "11:40 BST" },
      { label: "Last Vault Synchronization", value: "16 May 2026", sub: "09:05 UTC" },
    ],
    currentStep: 1,
    action: "The consular post has requested an updated bank statement (last 3 months). Please upload it or contact your case manager within 10 days.",
    journey: [
      { date: "02 May 2026 • Completed", title: "Application Received", text: journeyText.received },
      { date: "16 May 2026 • Action Required", title: "Document Review", text: journeyText.review },
      { date: "After documents arrive", title: "Application In Process", text: journeyText.process },
      { date: "Final Phase", title: "Decision Communicated", text: journeyText.decision },
    ],
    particulars: [
      { label: "Lodging Diplomatic Mission", value: "UKVI Visa Application Centre (Delhi)" },
      { label: "Biometric Pre-Clearance Key", value: "BIO-DEL-2210-C", mono: true },
      { label: "Tier Processing Speed", value: "Standard Service", highlight: true },
      { label: "Authorized Return Courier", value: "VFS Secure Courier" },
    ],
    velocity: 40,
    documents: [
      { name: "Original Sovereign Passport", status: "Verified" },
      { name: "UKVI Online Application Form", status: "Lodged" },
      { name: "Recent Bank Statements", status: "Action Required" },
      { name: "Accommodation & Itinerary Proof", status: "Validated" },
    ],
  },
];

// Remove fields the browser must never get (contacts)
function toPublic(record) {
  const { contacts, ...safe } = record;
  void contacts;
  return safe;
}

// Shown before the first search, labelled "Demonstration Record"
export function getDemoRecord() {
  return toPublic(records[0]);
}

// Reference AND contact must both match
export function findRecord(reference, contact) {
  const record = records.find((r) => r.reference === reference && r.contacts.includes(contact));
  return record ? toPublic(record) : null;
}

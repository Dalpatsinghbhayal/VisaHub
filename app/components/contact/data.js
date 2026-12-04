/* =====================================================
   CONTACT PAGE — content
   All text lives here so components stay small.
   ===================================================== */

// "Choose How You'd Like to Connect" cards
export const channels = [
  {
    icon: "mail",
    label: "Card 01",
    title: "Email Us",
    text: "Send your questions or enquiries to our support team for comprehensive written reviews.",
    value: "concierge@thevisahub.com",
    link: { label: "Send an Email", href: "mailto:concierge@thevisahub.com" },
  },
  {
    icon: "phone",
    label: "Card 02",
    title: "Call Our Team",
    text: "Connect with our team directly for immediate assistance with your active visa queries.",
    value: "+1 (800) 412-VISA",
    link: { label: "Call Us", href: "tel:+18004128472" },
  },
  {
    icon: "chat",
    label: "Card 03",
    title: "Speak to a Specialist",
    text: "Need help understanding your visa options? Get in touch with our team for personalised guidance.",
    hours: "Mon - Fri: 8:00 AM - 8:00 PM EST",
    link: { label: "Request Assistance", href: "#enquiry" },
  },
];

// Dropdown options for the enquiry form.
// actions.js checks the submitted value against these same lists.
export const phoneCodes = ["+1 (US/CA)", "+44 (UK)", "+91 (IN)", "+61 (AU)", "+971 (AE)", "+65 (SG)"];

export const countries = [
  "United States", "United Kingdom", "India", "Canada", "Australia",
  "United Arab Emirates", "Singapore", "Germany", "France", "Other",
];

export const visaCategories = [
  "Tourist Visa", "Business Visa", "Student Visa", "Work Visa",
  "Transit Visa", "General Consultation",
];

// Right side "Comprehensive Advisory Support" list
export const advisoryItems = [
  { icon: "card", title: "Personalised Visa Guidance", text: "Tailored to your exact passport type, travel purpose, and timeline." },
  { icon: "globe", title: "Destination Requirements", text: "Current sovereign entry policies, transit mandates, and bilateral treaties." },
  { icon: "checklist", title: "Document Preparation Checklist", text: "Auditing apostilles, bank statements, photographs, and invitations." },
  { icon: "shield", title: "Application-Related Support", text: "Coordination with diplomatic submission centers and consular portals." },
];

// "More Than Just an Answer" cards
export const guidanceCards = [
  { icon: "compass", title: "Destination Guidance", text: "Understand available visa options and destination-specific information across 70+ sovereign jurisdictions worldwide." },
  { icon: "file", title: "Document Assistance", text: "Get help understanding the relevant supporting documents, financial proof, apostilles, and biometric checklists." },
  { icon: "message", title: "Clear Communication", text: "Receive prompt, helpful information about your enquiry and unambiguous next steps for your filing timeline." },
  { icon: "idCard", title: "Personalised Assistance", text: "Connect with accredited specialists for guidance based strictly on your individual travel purpose and profile." },
];

// "We're Here for Every Step" stages
export const stages = [
  { icon: "plane", title: "Before You Travel", text: "Questions about destinations, bilateral visa treaties, validity rules, and eligibility categories prior to booking flights.", footer: "Strategic Planning" },
  { icon: "archive", title: "Understanding Requirements", text: "Assistance understanding complex supporting documents, apostilles, insurance thresholds, and financial requirements.", footer: "Criteria Verification" },
  { icon: "edit", title: "Application Preparation", text: "Clarifying form formalities, biometric booking protocols, and official submission channels to ensure compliance.", footer: "Submission Readiness" },
  { icon: "question", title: "General Visa Queries", text: "Guidance when you are unsure where to begin, have multi-leg sovereign itineraries, or require consular transfers.", footer: "Advisory & Escalations" },
];

// FAQ (answers are sample text — replace with real answers)
export const faqs = [
  { question: "How can I contact The Visa Hub?", answer: "You can email us, call our team, or send an enquiry using the form on this page. We reply to every enquiry using the contact details you provide." },
  { question: "What information should I include in my enquiry?", answer: "Tell us your destination, travel purpose, planned travel date and nationality. The more details you share, the more specific our guidance can be." },
  { question: "Can I request assistance with a specific visa category?", answer: "Yes. Choose the visa category in the form and our specialists for that category will review your enquiry." },
  { question: "Can I contact the team before selecting my destination?", answer: "Of course. Many travellers contact us while comparing destinations. We can explain the requirements for each option." },
  { question: "How can I get help with visa document requirements?", answer: "Our team can share a destination-specific document checklist and explain what each document must include." },
  { question: "How will I receive a response to my enquiry?", answer: "We usually respond by email within one business day. If you share a phone number, a specialist may also call you." },
  { question: "Can I enquire about multiple destinations?", answer: "Yes. Mention every destination in your message and we will cover each one in our reply." },
  { question: "Does contacting The Visa Hub guarantee visa approval?", answer: "No. Visa decisions are made only by the embassy or consulate. We help you understand the requirements and prepare a complete application." },
];

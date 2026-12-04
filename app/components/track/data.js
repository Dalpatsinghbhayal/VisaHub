/* =====================================================
   TRACK PAGE — public content (glossary, help, FAQ)
   Records live in app/track/records.js (server only).
   ===================================================== */

export const glossary = [
  { icon: "inbox", tone: "blue", title: "Application Received", text: "Your physical documents and digital submission files have been catalogued and assigned a consular reference identifier." },
  { icon: "list", tone: "blue", title: "Document Review", text: "Specialists verify completeness, valid page margins, Schengen insurance adequacy, and photo specification standards." },
  { icon: "hourglass", tone: "blue", title: "In Process", text: "The application is submitted to the sovereign embassy queue, entering background security screening and diplomatic adjudication." },
  { icon: "bell", tone: "gold", title: "Action Required", text: "The consular post requests supplemental records, employment confirmation letters, or revised biometric submissions." },
  { icon: "mailCheck", tone: "green", title: "Decision Update", text: "Final adjudication complete. Passports released to secure bonded dispatch with formal tracking and delivery notification." },
];

export const helpSteps = [
  { icon: "calculator", title: "1. Check Your Reference Code Format", text: "The Visa Hub identifiers follow the strict standard", code: "THV-YYYY-XXXX", after: ". Confirm there are no omitted hyphens or inadvertent spaces." },
  { icon: "idCard", title: "2. Verify Authorized Contact Channel", text: "Input the exact email or mobile phone declared on your initial onboarding submission. Corporate accounts must use the primary authorized liaison's address." },
  { icon: "headset", title: "3. Contact Our Consular Escrow Team", text: "Reach out directly to your assigned mobility manager via", phone: "+1 (800) 847-2482", mail: "consular@thevisahub.int" },
];

export const faqs = [
  { question: "Where do I locate my Visa Hub reference number?", answer: "It is in your dossier confirmation email and on your receipt. It looks like THV-2026-8492." },
  { question: "What information is required to track an application?", answer: "Your reference number and the email address or phone number you registered with. Both must match for the status to be shown." },
  { question: "How frequently is application status updated?", answer: "Status updates as soon as your case manager or the visa centre records a new step — usually within one business day of any change." },
  { question: "What does \"Under Review\" actually mean for my timeline?", answer: "Your documents are being checked. It does not mean there is a problem; most files move to the next stage within a few working days." },
  { question: "What happens if additional documents are requested?", answer: "The status changes to Action Required and we email you the exact document needed. Sending it quickly keeps your timeline on track." },
  { question: "Can I track my application directly on the government embassy site?", answer: "Many embassies and visa centres have their own trackers. This page shows our case status; your case manager can share the official tracking link too." },
  { question: "Are processing timelines legally guaranteed?", answer: "No. Embassies and consulates decide the timeline. Dates shown here are estimates based on standard service levels." },
];

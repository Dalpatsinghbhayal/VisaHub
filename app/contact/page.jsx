import "../styles/contact.css";
import ContactHero from "../components/contact/ContactHero";
import ContactChannels from "../components/contact/ContactChannels";
import ContactFormSection from "../components/contact/ContactFormSection";
import ContactGuidance from "../components/contact/ContactGuidance";
import ContactSteps from "../components/contact/ContactSteps";
import ContactFaq from "../components/contact/ContactFaq";
import ContactCta from "../components/contact/ContactCta";

// SEO: title and description for this page
export const metadata = {
  title: "Contact Us",
  description:
    "Email, call or send an enquiry to The Visa Hub. Our visa specialists help you understand requirements and plan your next journey.",
};

// URL: /contact  (Navbar and Footer come from the root layout)
// Only ContactForm is a Client Component; everything else is server-rendered.
export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactChannels />
      <ContactFormSection />
      <ContactGuidance />
      <ContactSteps />
      <ContactFaq />
      <ContactCta />
    </main>
  );
}

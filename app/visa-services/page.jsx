import "../styles/visa-services.css";
import VsHero from "../components/visa-services/VsHero";
import VsQuickNav from "../components/visa-services/VsQuickNav";
import VsServiceRow from "../components/visa-services/VsServiceRow";
import VsCompare from "../components/visa-services/VsCompare";
import VsSteps from "../components/visa-services/VsSteps";
import VsWhy from "../components/visa-services/VsWhy";
import VsFaq from "../components/visa-services/VsFaq";
import VsCta from "../components/visa-services/VsCta";
import { services } from "../components/visa-services/data";

// SEO: title and description for this page
export const metadata = {
  title: "Visa Services",
  description:
    "Tourist, business, student, work, transit and 1-on-1 visa consultation services. Understand requirements and prepare your application with The Visa Hub.",
};

// URL: /visa-services  (Navbar and Footer come from the root layout)
// Every component here is a Server Component, so no extra JavaScript
// is sent to the browser for this page.
export default function VisaServicesPage() {
  return (
    <>
      <VsHero />
      <VsQuickNav />

      {/* The 6 service sections, generated from data.js */}
      <div id="services">
        {services.map((service, index) => (
          <VsServiceRow key={service.id} service={service} index={index} />
        ))}
      </div>

      <VsCompare />
      <VsSteps />
      <VsWhy />
      <VsFaq />
      <VsCta />
    </>
  );
}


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

// SEO Metadata
export const metadata = {
  title: "Visa Services",
  description:
    "Tourist, business, student, work, transit and 1-on-1 visa consultation services. Understand requirements and prepare your application with The Visa Hub.",
};

// Visa Services Page
export default function VisaServicesPage() {
  return (
    <main className="visa-services-page">
      <VsHero />

      <VsQuickNav />

      {/* All 6 visa service sections */}
      <section id="services">
        {services.map((service, index) => (
          <VsServiceRow
            key={service.id}
            service={service}
            index={index}
          />
        ))}
      </section>

      <VsCompare />

      <VsSteps />

      <VsWhy />

      <VsFaq />

      <VsCta />
    </main>
  );
}

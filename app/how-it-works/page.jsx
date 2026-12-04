import "../styles/how-it-works.css";
import HowHero from "../components/how-it-works/HowHero";
import HowSteps from "../components/how-it-works/HowSteps";
import HowRequirements from "../components/how-it-works/HowRequirements";
import HowSupport from "../components/how-it-works/HowSupport";
import HowTracker from "../components/how-it-works/HowTracker";
import HowEssentials from "../components/how-it-works/HowEssentials";
import HowFaq from "../components/how-it-works/HowFaq";
import HowCta from "../components/how-it-works/HowCta";

// SEO: title and description for this page
export const metadata = {
  title: "How It Works",
  description:
    "Six clear steps from choosing your destination to tracking your visa file. See how The Visa Hub guides your visa application.",
};

// URL: /how-it-works  (Navbar and Footer come from the root layout)
// Every component is a Server Component — no client JavaScript is
// shipped for this page's content.
export default function HowItWorksPage() {
  return (
    <main>
      <HowHero />
      <HowSteps />
      <HowRequirements />
      <HowSupport />
      <HowTracker />
      <HowEssentials />
      <HowFaq />
      <HowCta />
    </main>
  );
}

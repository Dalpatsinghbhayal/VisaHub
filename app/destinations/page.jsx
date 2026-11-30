import "../styles/destinations.css";
import DestHero from "../components/destinations/DestHero";
import DestinationExplorer from "../components/destinations/DestinationExplorer";
import DestPopular from "../components/destinations/DestPopular";
import DestRegions from "../components/destinations/DestRegions";
import DestPreview from "../components/destinations/DestPreview";
import DestHelp from "../components/destinations/DestHelp";

export const metadata = {
  title: "Explore Destinations | VisaHub",
  description:
    "Discover destinations worldwide, explore available visa options and get guidance for your next international journey.",
};

// URL: /destinations 
export default function DestinationsPage() {
  return (
    <>
      <DestHero />
      {/* Search panel + Popular + Directory: filters work with us */}
      <DestinationExplorer>
        <DestPopular />
      </DestinationExplorer>
      <DestRegions />
      <DestPreview />
      <DestHelp />
    </>
  );
}

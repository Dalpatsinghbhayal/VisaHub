// for the routing of the about page, we will use the app directory and create a new file called page.jsx. This file will contain the code for the about page and will be responsible for rendering the components that make up the about page.
import "../styles/about.css";
import AboutHero from "../components/about/AboutHero";
import AboutStory from "../components/about/AboutStory";
import AboutMission from "../components/about/AboutMission";
import AboutReach from "../components/about/AboutReach";
import AboutExpertise from "../components/about/AboutExpertise";
import AboutAdvantage from "../components/about/AboutAdvantage";
import AboutCommitment from "../components/about/AboutCommitment";
import AboutCTA from "../components/about/AboutCTA";

export const metadata = {
  title: "About Us | VisaHub",
  description:
    "The Visa Hub simplifies the visa journey with destination information, application guidance, and professional assistance in one place.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutMission />
      <AboutReach />
      <AboutExpertise />
      <AboutAdvantage />
      <AboutCommitment />
      <AboutCTA />
    </>
  );
}

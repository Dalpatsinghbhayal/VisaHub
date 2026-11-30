import HeroSection from "./components/home/HeroSection";
// // import Navbar from "./components/Navbar";
import PopularDestinations from "./components/home/PopularDestinations";
import HowItWorks from "./components/home/HowItWorks";
import VisaServices from "./components/home/VisaServices";
import WhyChooseUs from "./components/home/WhyChooseUs";
import TrackApplication from "./components/home/TrackApplication";
import FAQ from "./components/home/FAQ";
import FinalCTA from "./components/home/FinalCTA";

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <PopularDestinations />
        <HowItWorks />
        <VisaServices />
        <WhyChooseUs />
        <TrackApplication/>
        <FAQ/>
        <FinalCTA/>
      </main>
      
    </> 
  );
}

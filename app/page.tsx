import HeroSection from "./components/HeroSection";
// // import Navbar from "./components/Navbar";
import PopularDestinations from "./components/PopularDestinations";
import HowItWorks from "./components/HowItWorks";
import VisaServices from "./components/VisaServices";
import WhyChooseUs from "./components/WhyChooseUs";
import TrackApplication from "./components/TrackApplication";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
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
        <Footer/>
      </main>
      
    </> 
  );
}

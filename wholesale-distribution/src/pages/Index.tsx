import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedPartners from "@/components/TrustedPartners";
import StatsCounter from "@/components/StatsCounter";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import HowItWorks from "@/components/HowItWorks";
import IndustriesServed from "@/components/IndustriesServed";
import Distribution from "@/components/Distribution";
import FeatureList from "@/components/FeatureList";
import Capabilities from "@/components/Capabilities";
import CTABanner from "@/components/CTABanner";
import About from "@/components/About";
import Benefits from "@/components/Benefits";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <Hero />
    <TrustedPartners />
    <StatsCounter />
    <Services />
    <WhyChooseUs />
    <HowItWorks />
    <IndustriesServed />
    <Distribution />
    <FeatureList />
    <Capabilities />
    <CTABanner />
    <About />
    <Benefits />
    <Testimonials />
    <FAQ />
    <Contact />
    <FinalCTA />
    <Footer />
  </div>
);

export default Index;

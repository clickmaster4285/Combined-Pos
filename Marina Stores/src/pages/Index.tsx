import Navbar from "@/components/marina/Navbar";
import HeroSection from "@/components/marina/HeroSection";
import ProblemSection from "@/components/marina/ProblemSection";
import SolutionSection from "@/components/marina/SolutionSection";
import FeaturedCollections from "@/components/marina/FeaturedCollections";
import BestSellers from "@/components/marina/BestSellers";
import HowItWorks from "@/components/marina/HowItWorks";
import BenefitsSection from "@/components/marina/BenefitsSection";
import StoreExperience from "@/components/marina/StoreExperience";
import WhyChooseUs from "@/components/marina/WhyChooseUs";
import UseCases from "@/components/marina/UseCases";
import Testimonials from "@/components/marina/Testimonials";
import PricingSection from "@/components/marina/PricingSection";
import FAQSection from "@/components/marina/FAQSection";
import FinalCTA from "@/components/marina/FinalCTA";
import ContactSection from "@/components/marina/ContactSection";
import Footer from "@/components/marina/Footer";

const Index = () => (
  <div className="min-h-screen bg-ocean-midnight">
    <Navbar />
    <HeroSection />
    <ProblemSection />
    <SolutionSection />
    <FeaturedCollections />
    <BestSellers />
    <HowItWorks />
    <BenefitsSection />
    <StoreExperience />
    <WhyChooseUs />
    <UseCases />
    <Testimonials />
    <PricingSection />
    <FAQSection />
    <FinalCTA />
    <ContactSection />
    <Footer />
  </div>
);

export default Index;

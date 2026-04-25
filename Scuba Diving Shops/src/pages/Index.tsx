import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HighlightsSection from "@/components/HighlightsSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProductsSection from "@/components/ProductsSection";
import GallerySection from "@/components/GallerySection";
import HowItWorksSection from "@/components/HowItWorksSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CertificationsSection from "@/components/CertificationsSection";
import ContactSection from "@/components/ContactSection";
import FAQSection from "@/components/FAQSection";
import FooterSection from "@/components/FooterSection";

const Index = () => (
  <div className="bg-ocean-gradient min-h-screen">
    <Navbar />
    <HeroSection />
    <HighlightsSection />
    <AboutSection />
    <ServicesSection />
    <ProductsSection />
    <GallerySection />
    <HowItWorksSection />
    <TestimonialsSection />
    <CertificationsSection />
    <ContactSection />
    <FAQSection />
    <FooterSection />
  </div>
);

export default Index;

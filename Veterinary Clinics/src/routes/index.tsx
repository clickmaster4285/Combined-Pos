import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import DashboardSection from "@/components/DashboardSection";
import AISection from "@/components/AISection";
import AboutSection from "@/components/AboutSection";
import SecuritySection from "@/components/SecuritySection";
import AccessSection from "@/components/AccessSection";
import IntegrationsSection from "@/components/IntegrationsSection";
import BenefitsSection from "@/components/BenefitsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Clickmasters — Veterinary Clinic Management & POS System" },
      { name: "description", content: "All-in-one veterinary clinic management system with AI-powered insights, appointment scheduling, pet records, billing, and inventory management." },
      { property: "og:title", content: "Clickmasters — Smarter Veterinary Care Starts Here" },
      { property: "og:description", content: "AI-powered veterinary clinic management system for modern clinics." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <DashboardSection />
      <AISection />
      <AboutSection />
      <SecuritySection />
      <AccessSection />
      <IntegrationsSection />
      <BenefitsSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <CTASection />
      <Footer />
    </div>
  );
}

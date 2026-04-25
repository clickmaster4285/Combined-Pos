import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import ProductShowcase from "@/components/ProductShowcase";
import DeliverySection from "@/components/DeliverySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Majestic Pharmacy – Premium Healthcare & Medicine Delivery" },
      { name: "description", content: "Get genuine medicines, fast delivery, and expert pharmacist support 24/7. Trusted by 50,000+ patients in Islamabad." },
      { property: "og:title", content: "Majestic Pharmacy – Premium Healthcare & Medicine Delivery" },
      { property: "og:description", content: "Get genuine medicines, fast delivery, and expert pharmacist support 24/7." },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <ProductShowcase />
      <DeliverySection />
      <TestimonialsSection />
      <ContactSection />
      <FinalCTA />
      <Footer />
    </div>
  );
}

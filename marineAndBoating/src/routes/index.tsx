import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import TrustSection from "@/components/landing/TrustSection";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import DashboardShowcase from "@/components/landing/DashboardShowcase";
import Benefits from "@/components/landing/Benefits";
import Testimonials from "@/components/landing/Testimonials";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MARINE & BOATING — Premium Marine Management" },
      {
        name: "description",
        content:
          "Navigate your marine business with precision. A powerful management system designed for seamless nautical experiences.",
      },
      { property: "og:title", content: "MARINE & BOATING — Premium Marine Management" },
      {
        property: "og:description",
        content:
          "A powerful POS & management system designed for seamless event experiences.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustSection />
      <Features />
      <HowItWorks />
      <DashboardShowcase />
      <Benefits />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
}

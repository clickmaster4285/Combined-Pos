import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import DoctorsSection from "@/components/DoctorsSection";
import DiagnosticsSection from "@/components/DiagnosticsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ClinicLocator from "@/components/ClinicLocator";
import AppointmentForm from "@/components/AppointmentForm";
import ContactSection from "@/components/ContactSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import PainPoints from "@/components/PainPoints";
import AboutUs from "@/components/AboutUs";
const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <AboutUs/>
    <PainPoints/>
    <ServicesSection />
    <DoctorsSection />
    <DiagnosticsSection />
    <TestimonialsSection />
    <ClinicLocator />
  
    <ContactSection />
    <FinalCTA />
    <Footer />
  </div>
);

export default Index;

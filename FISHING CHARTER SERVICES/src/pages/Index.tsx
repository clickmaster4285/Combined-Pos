import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import CharterPackages from "@/components/CharterPackages";
import TargetCatch from "@/components/TargetCatch";
import NewArrivals from "@/components/NewArrivals";
import ActionGallery from "@/components/ActionGallery";
import StoreExperience from "@/components/StoreExperience";
import WhyChooseUs from "@/components/WhyChooseUs";
import ShoppingFlow from "@/components/ShoppingFlow";
import Testimonials from "@/components/Testimonials";
import BookingCTA from "@/components/BookingCTA";
import Footer from "@/components/Footer";
import storeImg from "@/assets/store-experience.jpg";

const Index = () => (
  <main className="bg-background text-foreground overflow-x-hidden">
    <Hero />
    <TrustStrip />
    <CharterPackages />
    <TargetCatch />
    <NewArrivals />
    <ActionGallery />
    <StoreExperience image={storeImg} />
    <WhyChooseUs />
    <ShoppingFlow />
    <Testimonials />
    <BookingCTA />
    <Footer />
  </main>
);

export default Index;

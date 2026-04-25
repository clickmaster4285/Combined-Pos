import { Waves } from "lucide-react";

const FooterSection = () => (
  <footer className="border-t border-border/30 bg-ocean-gradient">
    <div className="container mx-auto py-12 px-4">
      <div className="grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Waves className="w-6 h-6 text-secondary" />
            <span className="font-heading text-xl font-bold">DeepBlue</span>
          </div>
          <p className="text-sm text-muted-foreground">Premium scuba diving experiences since 2014. Explore the ocean with confidence.</p>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-secondary transition-colors">About Us</a>
            <a href="#services" className="hover:text-secondary transition-colors">Services</a>
            <a href="#gallery" className="hover:text-secondary transition-colors">Gallery</a>
            <a href="#contact" className="hover:text-secondary transition-colors">Contact</a>
          </div>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-4">Services</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <span>Dive Certification</span>
            <span>Guided Tours</span>
            <span>Equipment Rental</span>
            <span>Group Packages</span>
          </div>
        </div>
        <div>
          <h4 className="font-heading font-semibold mb-4">Contact</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <span>marketing@clickmasters.pk</span>
            <span>0332-5394285</span>
            <span>Islamabad, Pakistan</span>
          </div>
        </div>
      </div>
      <div className="border-t border-border/20 mt-10 pt-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} DeepBlue Scuba. All rights reserved.
      </div>
    </div>
  </footer>
);

export default FooterSection;

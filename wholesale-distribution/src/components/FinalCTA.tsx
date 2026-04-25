import { ArrowRight, Phone } from "lucide-react";

const FinalCTA = () => (
  <section className="py-24 gradient-hero relative overflow-hidden">
    <div className="absolute inset-0 gradient-final-cta" />
    <div className="container mx-auto px-4 relative z-10 text-center">
      <h2 className="text-3xl md:text-5xl font-serif font-bold text-secondary mb-6">
        Scale Your Supply Chain with{" "}
        <span className="text-gradient-gold">Confidence</span>
      </h2>
      <p className="text-secondary/70 text-lg max-w-2xl mx-auto mb-10">
        Join businesses that trust us for fast, reliable, and large-scale wholesale distribution.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <a
          href="#contact"
          className="gradient-cta inline-flex items-center gap-2 px-8 py-4 rounded-lg text-primary font-semibold text-lg hover:shadow-lg transition-all"
        >
          Request Quote <ArrowRight className="h-5 w-5" />
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-accent/40 text-secondary font-semibold text-lg hover:bg-accent/10 transition-all"
        >
          <Phone className="h-5 w-5" /> Contact Us
        </a>
      </div>
    </div>
  </section>
);

export default FinalCTA;

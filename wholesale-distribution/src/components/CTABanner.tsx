import { ArrowRight } from "lucide-react";

const CTABanner = () => (
  <section className="py-16 bg-card relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-highlight/5" />
    <div className="container mx-auto px-4 relative z-10">
      <div className="bg-primary rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-secondary mb-3">
            Ready to Optimize Your <span className="text-gradient-gold">Supply Chain</span>?
          </h2>
          <p className="text-secondary/60 max-w-lg">
            Get a free consultation and discover how we can reduce your costs while improving delivery speed.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 shrink-0">
          <a href="#contact" className="gradient-cta inline-flex items-center gap-2 px-8 py-4 rounded-xl text-primary font-semibold text-lg hover:shadow-lg hover:shadow-accent/20 transition-all">
            Free Consultation <ArrowRight className="h-5 w-5" />
          </a>
          <a href="tel:03325394285" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-accent/30 text-secondary font-semibold hover:bg-accent/10 transition-all">
            Call Now
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default CTABanner;

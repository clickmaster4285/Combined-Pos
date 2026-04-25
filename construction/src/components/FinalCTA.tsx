import { motion } from "framer-motion";
import { ArrowRight, Phone, HardHat } from "lucide-react";

const FinalCTA = () => (
  <section className="py-24 md:py-32 relative overflow-hidden">
    <div className="absolute inset-0 gradient-hero" />
    <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-rust/5" />
    <div className="absolute inset-0 opacity-5">
      <div className="absolute top-10 left-10 w-40 h-40 border border-accent/40 rounded-full" />
      <div className="absolute bottom-10 right-10 w-60 h-60 border border-accent/30 rounded-full" />
    </div>

    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-3xl mx-auto"
      >
        <HardHat className="w-16 h-16 text-accent mx-auto mb-6" strokeWidth={1.5} />
        <h2 className="font-display text-4xl md:text-5xl lg:text-7xl text-primary-foreground mb-6 leading-[0.95]">
          Build Stronger with
          <br />
          <span className="text-gradient-accent">Reliable Supply</span>
        </h2>
        <p className="text-concrete/70 text-lg md:text-xl mb-10 max-w-xl mx-auto leading-relaxed">
          Join contractors and businesses that trust us for fast, scalable, and dependable
          material supply.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#contact"
            className="gradient-cta text-accent-foreground px-10 py-4.5 rounded-lg font-semibold text-base flex items-center gap-2 hover:opacity-90 transition-opacity shadow-lg"
          >
            Get a Quote <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#contact"
            className="border-2 border-concrete/20 text-concrete px-10 py-4 rounded-lg font-semibold text-base flex items-center gap-2 hover:border-accent hover:text-accent transition-colors"
          >
            <Phone className="w-5 h-5" strokeWidth={1.5} /> Contact Us
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default FinalCTA;

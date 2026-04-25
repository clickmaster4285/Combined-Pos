import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 gradient-cta relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-64 h-64 rounded-full bg-gold/30 float-animation"
            style={{
              left: `${(i * 15) % 100}%`,
              top: `${(i * 20) % 100}%`,
              animationDelay: `${i * 0.8}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-cocoa-foreground mb-6">
            Transform Your Veterinary Clinic Today
          </h2>
          <p className="text-lg text-cocoa-foreground/60 max-w-2xl mx-auto mb-10">
            Join modern veterinary clinics using smart technology to deliver better care and grow faster.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="gradient-gold text-gold-foreground px-8 py-4 rounded-2xl font-semibold inline-flex items-center gap-2 hover:scale-105 transition-transform shadow-glow-gold text-lg"
            >
              Start Free Trial <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 rounded-2xl font-semibold border-2 border-champagne/20 text-cocoa-foreground/80 hover:bg-champagne/10 transition-colors inline-flex items-center gap-2 text-lg"
            >
              <Play className="w-5 h-5" /> Book Demo
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

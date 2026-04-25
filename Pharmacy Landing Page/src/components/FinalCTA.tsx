import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShoppingCart, HeadphonesIcon } from "lucide-react";

export default function FinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 gradient-hero" />
      {/* Decorative crosses */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-white/5"
            style={{
              width: 200 + i * 80,
              height: 200 + i * 80,
              top: `${20 + (i % 3) * 25}%`,
              left: `${10 + (i % 4) * 20}%`,
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 30 + i * 5, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </div>

      <div ref={ref} className="relative z-10 section-padding">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="font-display text-3xl font-bold text-white md:text-5xl lg:text-6xl"
          >
            Start Your Health Journey with{" "}
            <span className="text-gradient-gold">Trusted Pharmacy Care</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/60"
          >
            Join thousands of patients who trust Majestic Pharmacy for their healthcare needs.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-2xl bg-gold px-10 py-4 text-base font-bold text-gold-foreground shadow-xl transition hover:opacity-90 glow-gold"
            >
              <ShoppingCart className="h-5 w-5" /> Order Now – Get Instant Support
            </a>
            <a
              href="tel:03325394285"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              <HeadphonesIcon className="h-5 w-5" /> Talk to Pharmacist
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

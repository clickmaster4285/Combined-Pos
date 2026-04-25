import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Anchor } from "lucide-react";

const FinalCTA = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32 gradient-ocean overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsla(30,62%,47%,0.08),transparent_50%)]" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-aqua/20 to-transparent" />

      <div className="container mx-auto px-6 md:px-16 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto"
        >
          <div className="inline-flex p-4 rounded-2xl gradient-aqua-copper mb-6">
            <Anchor className="h-8 w-8 text-primary-foreground" />
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Ready to <span className="text-gradient-aqua-copper">Set Sail?</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-lg mx-auto">
            Start your journey with premium marine gear today. Explore our collections or book a personalized consultation with our experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" })}
              className="shimmer-btn gradient-aqua-copper px-10 py-4 rounded-xl font-sans font-semibold text-primary-foreground glow-aqua transition-all duration-300 hover:scale-105"
            >
              Explore Products
            </button>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="glass-panel px-10 py-4 font-sans font-semibold text-foreground hover:bg-glass-border/20 transition-all duration-300"
            >
              Book a Demo
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;

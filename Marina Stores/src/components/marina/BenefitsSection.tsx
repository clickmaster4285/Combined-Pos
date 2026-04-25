import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "40%", label: "Time Saved", desc: "on gear sourcing vs. traditional shopping" },
  { value: "500+", label: "Premium Products", desc: "curated from top marine brands worldwide" },
  { value: "98%", label: "Satisfaction Rate", desc: "from verified customer reviews" },
  { value: "24/7", label: "Expert Support", desc: "dedicated marine specialists online" },
];

const BenefitsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32 gradient-ocean overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-aqua/20 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsla(174,100%,56%,0.05),transparent_50%)]" />

      <div className="container mx-auto px-6 md:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-copper font-sans text-sm tracking-[0.3em] uppercase mb-3">Results That Matter</p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">
            Real <span className="text-gradient-aqua-copper">Impact</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-8 text-center group hover:glow-aqua transition-all duration-500"
            >
              <p className="text-gradient-aqua-copper font-serif text-4xl md:text-5xl font-bold mb-2">{stat.value}</p>
              <p className="font-serif text-foreground font-semibold text-sm mb-1">{stat.label}</p>
              <p className="text-muted-foreground text-xs leading-relaxed">{stat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;

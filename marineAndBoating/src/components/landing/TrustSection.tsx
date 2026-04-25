import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "2,500+", label: "Venues Powered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "50M+", label: "Events Managed" },
  { value: "24/7", label: "Support Available" },
];

export default function TrustSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 gradient-ocean-radial" />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-aqua tracking-widest uppercase mb-3">Trusted Worldwide</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            Powering the world's finest <span className="text-gradient-aqua-copper">marine businesses</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="glass-panel p-6 sm:p-8 text-center border-glow"
            >
              <div className="font-display text-3xl sm:text-4xl font-bold text-gradient-aqua-copper mb-2">
                {s.value}
              </div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  { num: "01", title: "Connect Your Business", desc: "Quick setup with our guided onboarding. Import your existing data in minutes." },
  { num: "02", title: "Configure & Customize", desc: "Tailor every feature to your business's unique workflow and branding." },
  { num: "03", title: "Go Live & Grow", desc: "Start managing operations with powerful tools and watch your efficiency soar." },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 gradient-ocean-radial" />

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-sm text-aqua tracking-widest uppercase mb-3">How It Works</p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold">
            Set sail in <span className="text-gradient-aqua-copper">three simple steps</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-aqua/30 to-transparent -translate-y-1/2" />

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className="relative text-center"
              >
                <div className="relative mx-auto mb-6 w-20 h-20 rounded-2xl gradient-aqua-copper flex items-center justify-center glow-aqua">
                  <span className="font-display text-2xl font-bold text-primary-foreground">{s.num}</span>
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

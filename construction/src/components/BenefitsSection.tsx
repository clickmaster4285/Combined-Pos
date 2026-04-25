import { motion } from "framer-motion";
import { Timer, PackageCheck, TrendingUp, ShieldCheck, Link2 } from "lucide-react";

const benefits = [
  { icon: Timer, title: "Reduce Supply Delays", desc: "Streamlined logistics eliminate project bottlenecks." },
  { icon: PackageCheck, title: "Material Availability", desc: "Large inventory ensures stock when you need it." },
  { icon: TrendingUp, title: "Boost Efficiency", desc: "Right materials, right place, right time." },
  { icon: ShieldCheck, title: "Lower Downtime", desc: "Reliable supply keeps projects on schedule." },
  { icon: Link2, title: "Strong Supply Chain", desc: "End-to-end chain you can depend on." },
];

const BenefitsSection = () => (
  <section className="py-20 md:py-28 gradient-hero relative">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Benefits</span>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-foreground mt-3">
          The Advantage of Working With Us
        </h2>
        <div className="w-16 h-1 gradient-cta mx-auto mt-4 rounded-full" />
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {benefits.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="text-center p-6 rounded-2xl border border-accent/10 hover:border-accent/30 bg-steel-light/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-14 h-14 rounded-xl gradient-cta flex items-center justify-center mx-auto mb-4 shadow-md">
              <b.icon className="w-6 h-6 text-accent-foreground" strokeWidth={1.5} />
            </div>
            <h3 className="font-display text-lg text-primary-foreground mb-2">{b.title}</h3>
            <p className="text-concrete/50 text-xs leading-relaxed">{b.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default BenefitsSection;

import { motion } from "framer-motion";
import { Bolt, TruckIcon, Handshake, BadgeDollarSign, PackageOpen, ShieldCheck } from "lucide-react";

const reasons = [
  { icon: Bolt, title: "Fast Bulk Supply", desc: "Rapid order processing and fulfillment for large-scale construction needs." },
  { icon: TruckIcon, title: "Reliable Delivery", desc: "On-time delivery network you can count on, every single time." },
  { icon: Handshake, title: "Contractor-Focused", desc: "Services designed specifically for trade professionals and builders." },
  { icon: BadgeDollarSign, title: "Competitive Pricing", desc: "Trade-level pricing with volume discounts for bulk orders." },
  { icon: PackageOpen, title: "Wide Availability", desc: "Extensive catalog of construction materials always in stock." },
  { icon: ShieldCheck, title: "Quality Guaranteed", desc: "Every product meets rigorous industry quality standards." },
];

const WhyChooseUs = () => (
  <section className="py-20 md:py-28 gradient-hero relative overflow-hidden">
    <div className="absolute inset-0 opacity-5">
      <div className="absolute -top-20 -right-20 w-80 h-80 border border-accent/30 rounded-full" />
    </div>
    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Why Us</span>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-foreground mt-3">
          Why Choose Us
        </h2>
        <div className="w-16 h-1 gradient-cta mx-auto mt-4 rounded-full" />
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex items-start gap-5 p-6 rounded-2xl border border-accent/10 hover:border-accent/30 bg-steel-light/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-xl gradient-cta flex items-center justify-center shrink-0 shadow-md">
              <r.icon className="w-6 h-6 text-accent-foreground" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="font-display text-xl text-primary-foreground mb-1">{r.title}</h3>
              <p className="text-concrete/60 text-sm leading-relaxed">{r.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;

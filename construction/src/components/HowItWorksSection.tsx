import { motion } from "framer-motion";
import { FileSearch, ClipboardCheck, PackageCheck, TruckIcon } from "lucide-react";

const steps = [
  { icon: FileSearch, title: "Request Quote", desc: "Submit your material requirements and project details for a tailored quote." },
  { icon: ClipboardCheck, title: "Stock & Supply Planning", desc: "We plan inventory sourcing and ensure material availability at scale." },
  { icon: PackageCheck, title: "Quality Inspection", desc: "Every shipment undergoes rigorous quality checks before dispatch." },
  { icon: TruckIcon, title: "Delivery to Site", desc: "Fast, reliable delivery directly to your construction site or store." },
];

const HowItWorksSection = () => (
  <section className="py-20 md:py-28 gradient-hero relative overflow-hidden">
    <div className="absolute inset-0 opacity-5">
      <div className="absolute top-20 left-10 w-64 h-64 border border-accent/30 rounded-full" />
      <div className="absolute bottom-20 right-10 w-96 h-96 border border-accent/20 rounded-full" />
    </div>

    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our Process</span>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-foreground mt-3">
          How It Works
        </h2>
        <div className="w-16 h-1 gradient-cta mx-auto mt-4 rounded-full" />
      </motion.div>

      <div className="grid md:grid-cols-4 gap-6 lg:gap-8 max-w-5xl mx-auto">
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="relative text-center"
          >
            {/* Connector line */}
            {i < steps.length - 1 && (
              <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-accent/40 to-accent/10" />
            )}

            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl gradient-cta flex items-center justify-center mx-auto mb-5 shadow-lg relative">
                <step.icon className="w-7 h-7 text-accent-foreground" strokeWidth={1.5} />
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-steel-light border-2 border-accent text-accent text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-display text-xl text-primary-foreground mb-2">{step.title}</h3>
              <p className="text-concrete/60 text-sm leading-relaxed">{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorksSection;

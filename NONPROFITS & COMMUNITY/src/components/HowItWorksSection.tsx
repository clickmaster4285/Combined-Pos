import { motion } from "framer-motion";
import { Heart, Package, Truck, Home } from "lucide-react";

const steps = [
  { icon: Heart, title: "Donations & Community Support", desc: "Community members contribute through donations, volunteering, and spreading awareness." },
  { icon: Package, title: "Resource Collection & Organization", desc: "We carefully collect, sort, and organize all resources to maximize their impact." },
  { icon: Truck, title: "Distribution to Those in Need", desc: "Resources are distributed directly to families and individuals who need them most." },
  { icon: Home, title: "Building Stronger Communities", desc: "Together, we create lasting positive change and build resilient, connected communities." },
];

const HowItWorksSection = () => (
  <section className="py-20 lg:py-28 bg-background">
    <div className="container mx-auto px-4 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <span className="font-body text-sm font-semibold text-accent uppercase tracking-wider">How It Works</span>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3">
          From <span className="text-gradient">Heart to Community</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="relative text-center"
          >
            <div className="w-20 h-20 rounded-full gradient-cta flex items-center justify-center mx-auto mb-6 shadow-lg">
              <step.icon className="w-9 h-9 text-primary-foreground" />
            </div>
            {i < steps.length - 1 && (
              <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-border" />
            )}
            <span className="font-display text-5xl font-bold text-primary/10">0{i + 1}</span>
            <h3 className="font-display text-lg font-semibold text-foreground mt-2 mb-2">{step.title}</h3>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorksSection;

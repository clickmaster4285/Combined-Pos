import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Essential",
    price: "Browse Free",
    desc: "Perfect for casual boaters and first-time buyers.",
    features: ["Access full product catalog", "Standard shipping", "Email support", "30-day returns"],
    highlighted: false,
  },
  {
    name: "Marina Pro",
    price: "Premium",
    desc: "For serious boaters who demand the best gear and service.",
    features: ["Priority access to new arrivals", "Free express shipping", "Dedicated marine specialist", "Extended 90-day returns", "Exclusive member pricing"],
    highlighted: true,
  },
  {
    name: "Fleet",
    price: "Custom",
    desc: "Tailored solutions for yacht clubs, marinas, and commercial fleets.",
    features: ["Bulk order discounts", "Custom procurement", "On-site consultations", "Dedicated account manager", "Net-30 payment terms"],
    highlighted: false,
  },
];

const PricingSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32 gradient-ocean overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-copper/20 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsla(174,100%,56%,0.04),transparent_50%)]" />

      <div className="container mx-auto px-6 md:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-aqua font-sans text-sm tracking-[0.3em] uppercase mb-3">Membership</p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">
            Choose Your <span className="text-gradient-aqua-copper">Plan</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`glass-card p-8 relative flex flex-col ${
                plan.highlighted ? "border-aqua/40 glow-aqua scale-105" : ""
              } transition-all duration-500 hover:glow-aqua`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full gradient-aqua-copper text-xs font-semibold text-primary-foreground">
                  Most Popular
                </div>
              )}
              <h3 className="font-serif text-xl font-bold text-foreground mb-1">{plan.name}</h3>
              <p className="text-gradient-aqua-copper font-serif text-2xl font-bold mb-2">{plan.price}</p>
              <p className="text-muted-foreground text-sm mb-6">{plan.desc}</p>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-aqua shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-xl font-sans font-semibold transition-all duration-300 ${
                  plan.highlighted
                    ? "shimmer-btn gradient-aqua-copper text-primary-foreground glow-aqua hover:scale-105"
                    : "glass-panel text-foreground hover:bg-glass-border/20"
                }`}
              >
                {plan.highlighted ? "Get Started" : "Learn More"}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Search, ShoppingCart, Package, Anchor } from "lucide-react";

const steps = [
  { icon: Search, step: "01", title: "Browse & Discover", desc: "Explore our curated collections online or visit our store to see products firsthand." },
  { icon: ShoppingCart, step: "02", title: "Select & Customize", desc: "Choose from premium brands and get expert recommendations tailored to your vessel." },
  { icon: Package, step: "03", title: "Fast Delivery", desc: "Enjoy swift nationwide shipping with premium packaging and real-time tracking." },
  { icon: Anchor, step: "04", title: "Set Sail", desc: "Hit the water with confidence knowing you have the best gear for your journey." },
];

const HowItWorks = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32 bg-ocean-midnight overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsla(30,62%,47%,0.05),transparent_60%)]" />

      <div className="container mx-auto px-6 md:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-aqua font-sans text-sm tracking-[0.3em] uppercase mb-3">How It Works</p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">
            Your Journey <span className="text-gradient-aqua-copper">Made Simple</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-aqua/30 via-copper/30 to-aqua/30" />

          {steps.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="text-center relative"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-aqua-copper mb-6 relative z-10">
                <item.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <p className="text-aqua/40 font-sans text-xs tracking-widest mb-2">{item.step}</p>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

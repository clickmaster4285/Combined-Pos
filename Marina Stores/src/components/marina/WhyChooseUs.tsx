import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, ShieldCheck, Headphones, Truck } from "lucide-react";

const reasons = [
  { icon: Award, title: "Premium Quality", desc: "Only the finest marine-grade products, rigorously tested for performance and durability." },
  { icon: ShieldCheck, title: "Trusted Brands", desc: "Partnered with world-renowned marine manufacturers and luxury lifestyle labels." },
  { icon: Headphones, title: "Expert Support", desc: "Dedicated marine specialists available for consultations, demos, and technical guidance." },
  { icon: Truck, title: "Seamless Shopping", desc: "Fast nationwide shipping, easy returns, and a premium unboxing experience." },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 md:py-32 bg-ocean-midnight" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsla(174,100%,56%,0.04),transparent_50%)]" />

      <div className="container mx-auto px-6 md:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-aqua font-sans text-sm tracking-[0.3em] uppercase mb-3">Why Marina Stores</p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">
            Why Choose <span className="text-gradient-aqua-copper">Us</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-8 text-center group hover:glow-aqua transition-all duration-500"
            >
              <div className="inline-flex p-4 rounded-2xl gradient-aqua-copper mb-6 group-hover:scale-110 transition-transform duration-300">
                <item.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-3">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

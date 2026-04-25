import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Ship, Sailboat, Waves, Fish, Sun, Compass } from "lucide-react";

const useCases = [
  { icon: Ship, title: "Yacht Owners", desc: "Premium fittings, electronics, and luxury essentials for your vessel." },
  { icon: Sailboat, title: "Sailing Enthusiasts", desc: "Rigging, sails, and navigation tools for every sailing adventure." },
  { icon: Fish, title: "Sport Fishing", desc: "High-performance rods, reels, tackle, and marine electronics." },
  { icon: Waves, title: "Water Sports", desc: "Equipment for diving, surfing, wakeboarding, and more." },
  { icon: Sun, title: "Coastal Lifestyle", desc: "Apparel, décor, and accessories inspired by life on the water." },
  { icon: Compass, title: "Commercial Marine", desc: "Industrial-grade equipment for professional maritime operations." },
];

const UseCases = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32 bg-ocean-midnight overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,hsla(30,62%,47%,0.04),transparent_60%)]" />

      <div className="container mx-auto px-6 md:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-aqua font-sans text-sm tracking-[0.3em] uppercase mb-3">Who We Serve</p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">
            Built for Every <span className="text-gradient-aqua-copper">Water Lover</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {useCases.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 flex items-start gap-4 group hover:glow-copper transition-all duration-500"
            >
              <div className="p-3 rounded-xl gradient-aqua-copper shrink-0 group-hover:scale-110 transition-transform duration-300">
                <item.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;

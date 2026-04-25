import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Compass, ShoppingBag, Star, Zap } from "lucide-react";
import storeInterior from "@/assets/store-interior.jpg";

const solutions = [
  { icon: ShoppingBag, title: "One-Stop Marine Shop", desc: "Everything you need — from safety gear to luxury yacht accessories — under one roof." },
  { icon: Star, title: "Curated Quality", desc: "Every product hand-selected and tested by marine professionals before it hits our shelves." },
  { icon: Compass, title: "Expert Guidance", desc: "Our marine specialists help you choose the perfect gear for your vessel and lifestyle." },
  { icon: Zap, title: "Seamless Experience", desc: "Browse online or visit in-store — enjoy fast shipping, easy returns, and premium service." },
];

const SolutionSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32 gradient-ocean overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsla(174,100%,56%,0.06),transparent_60%)]" />

      <div className="container mx-auto px-6 md:px-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="text-aqua font-sans text-sm tracking-[0.3em] uppercase mb-3">The Solution</p>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-6">
              Marina Stores: Your <span className="text-gradient-aqua-copper">Complete Marine Partner</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              We built Marina Stores to be the ultimate destination for everything marine — combining premium products, expert knowledge, and a world-class shopping experience.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {solutions.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="p-2 rounded-lg gradient-aqua-copper shrink-0">
                    <item.icon className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-serif text-sm font-semibold text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground text-xs leading-relaxed mt-1">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="glass-card overflow-hidden">
              <img src={storeInterior} alt="Marina Stores solution" className="w-full h-96 object-cover" loading="lazy" />
            </div>
            <div className="absolute -bottom-4 -left-4 glass-panel p-4 ocean-drift">
              <p className="text-aqua font-serif text-2xl font-bold">500+</p>
              <p className="text-muted-foreground text-xs">Premium Products</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import storeInterior from "@/assets/store-interior.jpg";
import heroMarina from "@/assets/hero-marina.jpg";

const StoreExperience = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="our-store" className="relative py-24 md:py-32 gradient-ocean overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-copper/20 to-transparent" />

      <div className="container mx-auto px-6 md:px-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="glass-card overflow-hidden">
              <img
                src={storeInterior}
                alt="Marina Store interior"
                className="w-full h-80 md:h-96 object-cover"
                loading="lazy"
                width={1920}
                height={1080}
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-6 -right-4 md:right-8 w-48 h-32 glass-card overflow-hidden ocean-drift"
            >
              <img
                src={heroMarina}
                alt="Marina view"
                className="w-full h-full object-cover"
                loading="lazy"
                width={1920}
                height={1080}
              />
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-aqua font-sans text-sm tracking-[0.3em] uppercase mb-3">Visit Us</p>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-6">
              The <span className="text-gradient-aqua-copper">Marina Store</span> Experience
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Step into our premium marine retail space where expert staff, curated collections, 
              and waterfront ambiance come together. Every visit is an experience — from hands-on 
              product demos to personalized consultations.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: "500+", label: "Premium Products" },
                { num: "15+", label: "Top Brands" },
                { num: "10K+", label: "Happy Customers" },
                { num: "24/7", label: "Online Support" },
              ].map((stat) => (
                <div key={stat.label} className="glass-panel p-4 text-center">
                  <p className="text-aqua font-serif text-2xl font-bold">{stat.num}</p>
                  <p className="text-muted-foreground text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StoreExperience;

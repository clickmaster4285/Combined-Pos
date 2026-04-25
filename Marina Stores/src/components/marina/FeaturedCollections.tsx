import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Anchor, Shield, Compass, Ship, Waves } from "lucide-react";
import productBoating from "@/assets/product-boating.jpg";
import productSafety from "@/assets/product-safety.jpg";
import productNavigation from "@/assets/product-navigation.jpg";
import productYacht from "@/assets/product-yacht.jpg";
import productLifestyle from "@/assets/product-lifestyle.jpg";

const collections = [
  { icon: Ship, title: "Boating Equipment", desc: "Professional-grade gear for every vessel", image: productBoating },
  { icon: Shield, title: "Safety Gear", desc: "Certified marine safety essentials", image: productSafety },
  { icon: Compass, title: "Navigation Tools", desc: "Precision instruments for open waters", image: productNavigation },
  { icon: Anchor, title: "Yacht Accessories", desc: "Luxury fittings & premium hardware", image: productYacht },
  { icon: Waves, title: "Coastal Lifestyle", desc: "Style for the sea-loving soul", image: productLifestyle },
];

const FeaturedCollections = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="collections" className="relative py-24 md:py-32 gradient-ocean" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-aqua/20 to-transparent" />

      <div className="container mx-auto px-6 md:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-aqua font-sans text-sm tracking-[0.3em] uppercase mb-3">Our Collections</p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">
            Featured <span className="text-gradient-aqua-copper">Collections</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`glass-card group cursor-pointer overflow-hidden hover:glow-aqua transition-all duration-500 ${
                i >= 3 ? "lg:col-span-1 md:col-span-1" : ""
              }`}
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  width={800}
                  height={800}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-midnight/80 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 glass-panel p-2">
                  <item.icon className="h-5 w-5 text-aqua" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2 group-hover:text-aqua transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;

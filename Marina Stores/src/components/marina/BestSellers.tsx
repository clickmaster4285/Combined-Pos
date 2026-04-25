import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";
import productBoating from "@/assets/product-boating.jpg";
import productNavigation from "@/assets/product-navigation.jpg";
import productYacht from "@/assets/product-yacht.jpg";
import productLifestyle from "@/assets/product-lifestyle.jpg";
import productSafety from "@/assets/product-safety.jpg";
import sliderRope from "@/assets/slider-rope.jpg";

const products = [
  { name: "Marine Compass Pro", price: "$249", rating: 4.9, image: productNavigation },
  { name: "Yacht Deck Hardware Kit", price: "$189", rating: 4.8, image: productBoating },
  { name: "Premium Life Vest", price: "$129", rating: 4.9, image: productSafety },
  { name: "Coastal Polarized Shades", price: "$89", rating: 4.7, image: productLifestyle },
  { name: "Teak Deck Rope Set", price: "$69", rating: 4.8, image: sliderRope },
  { name: "Cabin Interior Kit", price: "$349", rating: 4.9, image: productYacht },
];

const BestSellers = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="best-sellers" className="relative py-24 md:py-32 bg-ocean-midnight" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsla(180,60%,15%,0.08),transparent_70%)]" />

      <div className="container mx-auto px-6 md:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-copper font-sans text-sm tracking-[0.3em] uppercase mb-3">Most Popular</p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">
            Best <span className="text-gradient-aqua-copper">Sellers</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card group cursor-pointer overflow-hidden hover:glow-aqua transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  width={800}
                  height={800}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean-midnight/70 to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="font-serif text-lg text-foreground mb-1">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-aqua font-semibold text-lg">{product.price}</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-copper text-copper" />
                    <span className="text-muted-foreground text-sm">{product.rating}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;

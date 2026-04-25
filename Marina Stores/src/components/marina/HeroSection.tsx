import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import heroMarina from "@/assets/hero-marina.jpg";
import sliderRope from "@/assets/slider-rope.jpg";
import productYacht from "@/assets/product-yacht.jpg";
import productBoating from "@/assets/product-boating.jpg";
import storeInterior from "@/assets/store-interior.jpg";

const sliderImages = [
  { src: sliderRope, label: "Crafted Details" },
  { src: productYacht, label: "Yacht Interiors" },
  { src: productBoating, label: "Premium Hardware" },
  { src: storeInterior, label: "Store Experience" },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroMarina}
          alt="Marina at sunset"
          className="h-full w-full object-cover"
          width={1920}
          height={1080}
        />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-ocean-midnight/80 via-ocean-deep/60 to-ocean-midnight/90" />
      <div className="absolute top-0 left-0 w-[60%] h-[60%] bg-[radial-gradient(ellipse_at_top_left,hsla(174,100%,56%,0.08),transparent_60%)]" />
      <div className="absolute bottom-0 right-0 w-[60%] h-[60%] bg-[radial-gradient(ellipse_at_bottom_right,hsla(30,62%,47%,0.1),transparent_60%)]" />

      {/* Floating Image Slider */}
      <div className="absolute right-6 md:right-16 top-1/2 -translate-y-1/2 z-10 hidden md:block">
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="relative w-72 h-80 ocean-drift"
        >
          <div className="glass-card overflow-hidden w-full h-full p-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8 }}
                className="relative w-full h-full rounded-xl overflow-hidden"
              >
                <img
                  src={sliderImages[current].src}
                  alt={sliderImages[current].label}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-ocean-midnight/90 to-transparent">
                  <p className="font-serif text-sm text-sand">{sliderImages[current].label}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider controls */}
          <div className="flex gap-2 mt-4 justify-center">
            <button
              onClick={() => setCurrent((prev) => (prev - 1 + sliderImages.length) % sliderImages.length)}
              className="glass-panel p-2 hover:bg-glass-border/30 transition-colors"
            >
              <ChevronLeft className="h-4 w-4 text-aqua" />
            </button>
            <div className="flex items-center gap-2">
              {sliderImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? "bg-aqua w-6" : "bg-muted-foreground/40"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setCurrent((prev) => (prev + 1) % sliderImages.length)}
              className="glass-panel p-2 hover:bg-glass-border/30 transition-colors"
            >
              <ChevronRight className="h-4 w-4 text-aqua" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex items-center h-full px-6 md:px-16">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-aqua font-sans text-sm tracking-[0.3em] uppercase mb-4"
          >
            Premium Marine Retail
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-foreground mb-6"
          >
            Everything You Need for{" "}
            <span className="text-gradient-aqua-copper">Life on the Water</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-10 max-w-lg"
          >
            Premium marine gear, yacht essentials, and coastal lifestyle products — all in one place.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" })}
              className="shimmer-btn gradient-aqua-copper px-8 py-4 rounded-xl font-sans font-semibold text-primary-foreground glow-aqua transition-all duration-300 hover:scale-105"
            >
              Explore Products
            </button>
            <button
              onClick={() => document.getElementById("our-store")?.scrollIntoView({ behavior: "smooth" })}
              className="glass-panel px-8 py-4 font-sans font-semibold text-foreground hover:bg-glass-border/20 transition-all duration-300"
            >
              Visit Store
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 rounded-full border-2 border-aqua/30 flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-aqua"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

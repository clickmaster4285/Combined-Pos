import { useState, useRef } from "react";
import { motion } from "framer-motion";
import smileImg from "@/assets/smile-transform.jpg";

const SmileTransformSection = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  return (
    <section id="transformations" className="section-padding bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-primary mb-3 block">Results</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Smile <span className="text-gradient-dental">Transformations</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            See the incredible results our patients have achieved with our treatments.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div
            ref={containerRef}
            className="relative rounded-3xl overflow-hidden cursor-col-resize select-none aspect-square glass-card"
            onMouseMove={(e) => e.buttons === 1 && handleMove(e.clientX)}
            onTouchMove={(e) => handleMove(e.touches[0].clientX)}
          >
            {/* After (full) */}
            <img src={smileImg} alt="After dental treatment" className="w-full h-full object-cover" loading="lazy" />

            {/* Before (clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src={smileImg}
                alt="Before dental treatment"
                className="w-full h-full object-cover brightness-[0.85] contrast-[0.9] saturate-[0.7]"
                loading="lazy"
              />
            </div>

            {/* Slider line */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-primary shadow-lg"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg">
                <span className="text-primary-foreground text-xs font-bold">↔</span>
              </div>
            </div>

            {/* Labels */}
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full glass-card text-xs font-semibold text-foreground">Before</div>
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full glass-card text-xs font-semibold text-foreground">After</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SmileTransformSection;

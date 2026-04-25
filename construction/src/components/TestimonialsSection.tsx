import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Ahmed Khan",
    role: "General Contractor",
    text: "Sohaib Mushtaq's team has been our go-to supplier for 3 years. Fast delivery, quality materials, and excellent communication every single time.",
    rating: 5,
  },
  {
    name: "Fatima Noor",
    role: "Tile Showroom Owner",
    text: "The consistency and variety of tile products they supply is unmatched. Our showroom always has fresh inventory thanks to their reliable service.",
    rating: 5,
  },
  {
    name: "Rashid Ali",
    role: "Construction Project Manager",
    text: "Managing multiple sites is tough, but with their logistics support and on-time bulk deliveries, we've never missed a deadline.",
    rating: 5,
  },
  {
    name: "Saira Malik",
    role: "Paint Store Owner",
    text: "Competitive pricing and an extensive range of products. They truly understand the needs of retail trade businesses.",
    rating: 4,
  },
];

const TestimonialsSection = () => {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setIdx((i) => (i === testimonials.length - 1 ? 0 : i + 1));
  const t = testimonials[idx];

  return (
    <section className="py-20 md:py-28 bg-background industrial-texture">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">Testimonials</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mt-3">
            What Our Partners Say
          </h2>
          <div className="w-16 h-1 gradient-cta mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="bg-card rounded-2xl p-8 md:p-12 shadow-card border border-border text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 gradient-cta" />
              <Quote className="w-12 h-12 text-accent/20 mx-auto mb-6" strokeWidth={1.5} />
              <p className="text-foreground text-lg md:text-xl leading-relaxed mb-8">
                "{t.text}"
              </p>
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < t.rating ? "text-accent fill-accent" : "text-border"}`}
                  />
                ))}
              </div>
              <p className="font-display text-2xl text-foreground">{t.name}</p>
              <p className="text-muted-foreground text-sm mt-1">{t.role}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${i === idx ? "bg-accent" : "bg-border"}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

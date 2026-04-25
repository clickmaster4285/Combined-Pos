import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, BadgeCheck } from "lucide-react";

const reviews = [
  { name: "Ayesha R.", text: "The best dental experience I've ever had! Pain-free root canal and the staff was incredibly warm and professional.", rating: 5 },
  { name: "Omar S.", text: "My teeth whitening results were amazing. I couldn't believe the difference in just one session. Highly recommend!", rating: 5 },
  { name: "Fatima K.", text: "I was terrified of dentists but Dr. Ahmed made me feel completely at ease. The clinic is spotless and modern.", rating: 5 },
  { name: "Ali M.", text: "Got my dental implants done here. The procedure was smooth and the results look completely natural. Thank you!", rating: 5 },
];

const ReviewsSection = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % reviews.length);
  const prev = () => setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section id="reviews" className="section-padding bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-primary mb-3 block">Testimonials</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            What Our <span className="text-gradient-dental">Patients Say</span>
          </h2>
        </motion.div>

        <div className="max-w-2xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="glass-card rounded-3xl p-8 md:p-12 text-center"
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: reviews[current].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-dental-gold text-dental-gold" />
                ))}
              </div>
              <p className="text-lg md:text-xl text-foreground leading-relaxed mb-8 font-body italic">
                "{reviews[current].text}"
              </p>
              <div className="flex items-center justify-center gap-2">
                <span className="font-display font-semibold text-foreground">{reviews[current].name}</span>
                <BadgeCheck className="w-5 h-5 text-primary" />
                <span className="text-xs text-muted-foreground">Verified Patient</span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button onClick={prev} className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:glow-aqua transition-all">
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex items-center gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? "bg-primary w-8" : "bg-border"}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:glow-aqua transition-all">
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;

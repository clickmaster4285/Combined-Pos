import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  { name: "Sarah Mitchell", role: "Open Water Diver", text: "An absolutely incredible experience! The instructors were professional, patient, and made my first dive unforgettable. I felt safe every second.", rating: 5 },
  { name: "James Rodriguez", role: "Advanced Diver", text: "Best dive shop I've ever worked with. Premium equipment, stunning dive sites, and a team that truly cares about the ocean. Highly recommend!", rating: 5 },
  { name: "Emily Chen", role: "Dive Enthusiast", text: "From certification to guided tours, DeepBlue exceeded all expectations. The underwater photography package was the cherry on top!", rating: 5 },
];

const TestimonialsSection = () => {
  const [idx, setIdx] = useState(0);
  const t = testimonials[idx];

  return (
    <section id="testimonials" className="section-padding bg-ocean-gradient">
      <div className="container mx-auto max-w-3xl text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="text-secondary text-sm font-semibold uppercase tracking-widest">Testimonials</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2 mb-12">What Divers Say</h2>
        </motion.div>
        <div className="glass rounded-3xl p-8 md:p-12 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-coral text-coral" />
                ))}
              </div>
              <p className="text-lg md:text-xl text-muted-foreground italic leading-relaxed mb-8">"{t.text}"</p>
              <p className="font-heading text-lg font-semibold">{t.name}</p>
              <p className="text-sm text-muted-foreground">{t.role}</p>
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center gap-4 mt-8">
            <button onClick={() => setIdx((idx - 1 + testimonials.length) % testimonials.length)} className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center hover:bg-secondary/20 transition-colors">
              <ChevronLeft className="w-5 h-5 text-secondary" />
            </button>
            <button onClick={() => setIdx((idx + 1) % testimonials.length)} className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center hover:bg-secondary/20 transition-colors">
              <ChevronRight className="w-5 h-5 text-secondary" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

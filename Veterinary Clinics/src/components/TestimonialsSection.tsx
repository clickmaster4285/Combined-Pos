import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Sarah Ahmed",
    role: "Veterinary Surgeon",
    text: "Clickmasters transformed how we manage our clinic. The AI insights alone have saved us countless hours every week.",
    rating: 5,
  },
  {
    name: "Ali Hassan",
    role: "Pet Owner",
    text: "I love how easy it is to book appointments and track my dog's vaccination schedule. Truly a game-changer!",
    rating: 5,
  },
  {
    name: "Dr. Fatima Khan",
    role: "Clinic Director",
    text: "Managing three branches was a nightmare before Clickmasters. Now everything is centralized and seamless.",
    rating: 5,
  },
  {
    name: "Usman Malik",
    role: "Pet Owner",
    text: "The reminders and health tracking features give me peace of mind. I always know when my cats need checkups.",
    rating: 4,
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 gradient-champagne">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
            Loved by Clinics & Pet Owners
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
              className="glass-card p-8 sm:p-12 rounded-3xl text-center shadow-warm"
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < testimonials[current].rating ? "text-gold fill-gold" : "text-muted"}`}
                  />
                ))}
              </div>
              <p className="text-lg text-foreground leading-relaxed mb-8 italic">
                "{testimonials[current].text}"
              </p>
              <div className="w-12 h-12 rounded-full gradient-gold mx-auto flex items-center justify-center text-gold-foreground font-bold text-lg mb-3">
                {testimonials[current].name[0]}
              </div>
              <p className="font-heading font-semibold text-foreground">{testimonials[current].name}</p>
              <p className="text-sm text-muted-foreground">{testimonials[current].role}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-xl border border-champagne flex items-center justify-center hover:bg-champagne/50 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? "bg-gold" : "bg-champagne"}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-xl border border-champagne flex items-center justify-center hover:bg-champagne/50 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

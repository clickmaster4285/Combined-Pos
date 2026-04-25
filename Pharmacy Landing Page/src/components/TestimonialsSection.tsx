import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ayesha Khan",
    role: "Regular Patient",
    text: "Majestic Pharmacy has been my go-to for 3 years. Their 24/7 support and genuine medicines give me complete peace of mind.",
    rating: 5,
  },
  {
    name: "Ahmed Raza",
    role: "Verified Patient",
    text: "The fastest delivery I've ever experienced! Ordered my father's medicines at 11 PM and received them within 45 minutes.",
    rating: 5,
  },
  {
    name: "Dr. Sarah Malik",
    role: "Healthcare Professional",
    text: "As a doctor, I confidently recommend Majestic Pharmacy. Their prescription handling and patient care are exemplary.",
    rating: 5,
  },
  {
    name: "Hassan Ali",
    role: "Verified Patient",
    text: "The online consultation feature saved me a hospital visit. Professional pharmacists who truly care about your health.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="section-padding bg-background">
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Patient Reviews
          </span>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
            What Our <span className="text-gradient-emerald">Patients</span> Say
          </h2>
        </motion.div>

        <div className="relative mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
              className="glass-card p-8 text-center md:p-12"
            >
              <Quote className="mx-auto mb-6 h-10 w-10 text-primary/20" />
              <div className="mb-4 flex justify-center gap-1">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="mb-8 text-lg leading-relaxed text-foreground md:text-xl">
                "{testimonials[current].text}"
              </p>
              <div>
                <p className="font-display text-lg font-semibold text-foreground">
                  {testimonials[current].name}
                </p>
                <p className="text-sm text-muted-foreground">{testimonials[current].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length)}
              className="rounded-full border border-border p-2.5 text-muted-foreground transition hover:bg-accent hover:text-foreground"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2.5 rounded-full transition-all ${i === current ? "w-8 bg-primary" : "w-2.5 bg-border"}`}
                />
              ))}
            </div>
            <button
              onClick={() => setCurrent((p) => (p + 1) % testimonials.length)}
              className="rounded-full border border-border p-2.5 text-muted-foreground transition hover:bg-accent hover:text-foreground"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

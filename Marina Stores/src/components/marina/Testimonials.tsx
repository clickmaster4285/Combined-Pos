import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Captain Ahmed R.",
    role: "Yacht Owner",
    text: "Marina Stores has transformed how I equip my vessel. The quality is unmatched and the service is world-class.",
  },
  {
    name: "Sarah K.",
    role: "Coastal Lifestyle Enthusiast",
    text: "From marine gear to lifestyle products, everything feels curated with care. It's my go-to for anything water-related.",
  },
  {
    name: "Tariq M.",
    role: "Professional Skipper",
    text: "The navigation tools and safety equipment are top-tier. I trust Marina Stores for every voyage I undertake.",
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32 gradient-ocean overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-aqua/20 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,hsla(30,62%,47%,0.06),transparent_60%)]" />

      <div className="container mx-auto px-6 md:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-copper font-sans text-sm tracking-[0.3em] uppercase mb-3">Testimonials</p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">
            What Our <span className="text-gradient-aqua-copper">Customers Say</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass-card p-8 hover:glow-copper transition-all duration-500"
            >
              <Quote className="h-8 w-8 text-aqua/30 mb-4" />
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">"{item.text}"</p>
              <div>
                <p className="font-serif text-foreground font-semibold">{item.name}</p>
                <p className="text-aqua text-xs">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

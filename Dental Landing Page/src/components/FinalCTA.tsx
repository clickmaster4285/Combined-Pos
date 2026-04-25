import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const FinalCTA = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dental-aqua/10 via-dental-mint/5 to-dental-lavender/10" />
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-64 h-64 rounded-full bg-dental-aqua/5"
            style={{ left: `${20 + i * 15}%`, top: `${10 + (i % 3) * 30}%` }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.7 }}
          />
        ))}
      </div>

      <div className="relative container mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Sparkles className="w-10 h-10 text-dental-gold mx-auto mb-6 animate-sparkle" />
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Transform Your Smile with{" "}
            <span className="text-gradient-dental">Expert Dental Care</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-lg mx-auto">
            Your journey to a healthier, brighter smile starts with a single appointment.
          </p>
          <a href="#booking" className="btn-dental-primary inline-flex items-center gap-2 text-lg">
            🦷 Book Appointment Now
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;

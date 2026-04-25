import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import heroImg from "@/assets/dental-hero.jpg";

const FloatingIcon = ({ className, delay }: { className: string; delay: number }) => (
  <motion.div
    className={`absolute text-dental-aqua/20 ${className}`}
    animate={{ y: [-10, 10, -10] }}
    transition={{ duration: 5, repeat: Infinity, delay }}
  >
    <Sparkles className="w-6 h-6" />
  </motion.div>
);

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Modern dental clinic with friendly dentist and smiling patient"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Floating decorations */}
      <FloatingIcon className="top-32 right-[15%] hidden md:block" delay={0} />
      <FloatingIcon className="top-[45%] right-[25%] hidden md:block" delay={1.5} />
      <FloatingIcon className="bottom-32 right-[10%] hidden md:block" delay={3} />

      <div className="relative container mx-auto px-4 md:px-8 pt-24">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium glass-card text-primary">
              <Sparkles className="w-4 h-4" />
              Premium Dental Care
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-foreground mb-6"
          >
            Gentle Dental Care for a{" "}
            <span className="text-gradient-dental">Healthier, Brighter</span>{" "}
            Smile
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg font-body"
          >
            Advanced dentistry with pain-free treatments, expert dentists, and modern technology designed for your comfort.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="#booking" className="btn-dental-primary text-center">
              🟡 Book Dental Appointment
            </a>
            <a href="#services" className="btn-dental-secondary text-center">
              Explore Treatments
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex items-center gap-8 mt-12 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-dental-mint" />
              Pain-Free
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-dental-aqua" />
              Modern Tech
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-dental-gold" />
              Expert Team
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

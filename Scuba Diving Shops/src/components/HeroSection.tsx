import { motion } from "framer-motion";
import { ChevronDown, Award, Clock, ShieldCheck } from "lucide-react";
import heroImg from "@/assets/hero-underwater.jpg";
import Bubbles from "./Bubbles";

const badges = [
  { icon: Award, label: "Certified Instructors" },
  { icon: Clock, label: "10+ Years Experience" },
  { icon: ShieldCheck, label: "100% Safety Record" },
];

const letterVariants = {
  hidden: { opacity: 0, y: 50, rotateX: -90 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: i * 0.04,
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const AnimatedText = ({ text, className }: { text: string; className?: string }) => (
  <span className={className}>
    {text.split("").map((char, i) => (
      <motion.span
        key={i}
        custom={i}
        variants={letterVariants}
        initial="hidden"
        animate="visible"
        className="inline-block"
        style={{ whiteSpace: char === " " ? "pre" : undefined }}
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
  </span>
);

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    {/* Background video */}
    <video
      autoPlay
      muted
      loop
      playsInline
      poster={heroImg}
      className="absolute inset-0 w-full h-full object-cover"
    >
      <source src="https://videos.pexels.com/video-files/854382/854382-hd_1920_1080_30fps.mp4" type="video/mp4" />
    </video>

    {/* Dark overlay */}
    <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />

    {/* Animated light rays */}
    <motion.div
      animate={{ opacity: [0.03, 0.1, 0.03], scaleY: [1, 1.15, 1] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-0 left-1/4 w-96 h-[120%] bg-secondary/5 rotate-[-15deg]"
    />
    <motion.div
      animate={{ opacity: [0.02, 0.08, 0.02], scaleY: [1, 1.1, 1] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      className="absolute top-0 right-1/3 w-64 h-[120%] bg-secondary/5 rotate-[-20deg]"
    />
    <motion.div
      animate={{ opacity: [0.01, 0.06, 0.01], scaleY: [1, 1.2, 1] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      className="absolute top-0 left-1/2 w-72 h-[120%] bg-secondary/5 rotate-[-10deg]"
    />

    <Bubbles />

    {/* Subtle vignette */}
    <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: "inset 0 0 200px 60px rgba(0,0,0,0.5)" }} />

    <div className="relative z-10 container mx-auto px-4 text-center pt-20">
      {/* Headline with per-letter animation */}
      <motion.h1
        className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6"
      >
        <AnimatedText text="Explore the Ocean " />
        <br className="hidden sm:block" />
        <span className="text-gradient-ocean">
          <AnimatedText text="Like Never Before" />
        </span>
      </motion.h1>

      {/* Subtext with typewriter-style fade */}
      <motion.p
        initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ delay: 1.2, duration: 0.9, ease: "easeOut" }}
        className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10"
      >
        Discover premium scuba gear, certified training, and unforgettable dive experiences.
      </motion.p>

      {/* CTA Buttons with stagger + spring */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.15, delayChildren: 1.6 } },
        }}
        className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
      >
        <motion.a
          href="#contact"
          variants={{
            hidden: { opacity: 0, y: 30, scale: 0.8 },
            visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 200, damping: 15 } },
          }}
          whileHover={{ scale: 1.07, boxShadow: "0 0 40px hsl(193 100% 42% / 0.5)" }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 rounded-full bg-secondary text-secondary-foreground font-semibold text-lg glow-primary transition-colors"
        >
          Book a Dive
        </motion.a>
        <motion.a
          href="#products"
          variants={{
            hidden: { opacity: 0, y: 30, scale: 0.8 },
            visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 200, damping: 15 } },
          }}
          whileHover={{ scale: 1.07, borderColor: "hsl(193 100% 42% / 0.8)" }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 rounded-full border border-secondary/40 text-secondary font-semibold text-lg hover:bg-secondary/10 transition-colors"
        >
          Explore Gear
        </motion.a>
      </motion.div>

      {/* Glass badge strip with slide-up + blur reveal */}
      <motion.div
        initial={{ opacity: 0, y: 50, filter: "blur(15px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ delay: 2.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="glass rounded-2xl px-6 py-4 inline-flex flex-wrap items-center justify-center gap-6 md:gap-10"
      >
        {badges.map((b, i) => (
          <motion.div
            key={b.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 2.4 + i * 0.15, duration: 0.5 }}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ delay: 3 + i * 0.3, duration: 0.6 }}
            >
              <b.icon className="w-5 h-5 text-secondary" />
            </motion.div>
            <span>{b.label}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>

    {/* Scroll indicator with pulse */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: [0, 12, 0] }}
      transition={{ opacity: { delay: 3 }, y: { repeat: Infinity, duration: 2, ease: "easeInOut" } }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
    >
      <motion.div
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <ChevronDown className="w-6 h-6" />
      </motion.div>
    </motion.div>
  </section>
);

export default HeroSection;

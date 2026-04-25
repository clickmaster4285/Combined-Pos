import { motion } from "framer-motion";
import { ArrowRight, Users, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => (
  <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
    {/* Video Background */}
    <div className="absolute inset-0 z-0">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
        poster=""
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
    </div>

    <div className="container mx-auto px-4 lg:px-8 pt-24 pb-20 relative z-10">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 lg:space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 bg-primary-foreground/15 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2"
          >
            <Users className="w-4 h-4 text-accent" />
            <span className="font-body text-sm font-medium text-primary-foreground">Building Stronger Communities</span>
          </motion.div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground leading-tight">
            Supporting Communities,{" "}
            <span className="text-accent">Changing Lives</span>
          </h1>

          <p className="font-body text-lg lg:text-xl text-primary-foreground/80 max-w-xl leading-relaxed">
            From food banks to community centers, we help create stronger, more connected communities through care, support, and shared resources.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#donate">
              <Button size="lg" className="gradient-cta text-primary-foreground rounded-full px-8 font-body font-semibold text-base shadow-lg hover:shadow-xl transition-all hover:scale-105">
                Donate Now <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
           <a href="#get-involved">
  <Button
    size="lg"
    variant="outline"
    className="rounded-full px-8 font-body font-semibold text-base 
    border-primary-foreground/30 text-primary-foreground 
    bg-transparent hover:bg-primary-foreground/10 
    focus:bg-transparent active:bg-transparent 
    backdrop-blur-sm"
  >
    Get Involved <Play className="ml-2 w-4 h-4" />
  </Button>
</a>
          </div>

          <div className="flex items-center gap-8 pt-4">
            {[
              { num: "50K+", label: "Meals Served" },
              { num: "200+", label: "Volunteers" },
              { num: "30+", label: "Programs" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.15 }}
              >
                <p className="font-display text-2xl lg:text-3xl font-bold text-accent">{s.num}</p>
                <p className="font-body text-sm text-primary-foreground/60">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right side - floating trust card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden lg:flex flex-col items-end gap-6"
        >
          <div className="bg-primary-foreground/10 backdrop-blur-md border border-primary-foreground/15 rounded-2xl p-6 max-w-xs shadow-2xl">
            <p className="font-display text-4xl font-bold text-accent">12+</p>
            <p className="font-body text-primary-foreground/80 text-sm mt-1">Years of Impact</p>
            <div className="h-px bg-primary-foreground/10 my-4" />
            <p className="font-body text-primary-foreground/70 text-sm leading-relaxed">
              Serving communities across the region with dedication, transparency, and love.
            </p>
          </div>

          <div className="bg-primary-foreground/10 backdrop-blur-md border border-primary-foreground/15 rounded-2xl p-6 max-w-xs shadow-2xl mr-12">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full gradient-cta flex items-center justify-center">
                <Users className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-body text-sm font-semibold text-primary-foreground">Active Today</p>
                <p className="font-body text-xs text-primary-foreground/60">Across 8 locations</p>
              </div>
            </div>
            <p className="font-display text-3xl font-bold text-primary-foreground">142</p>
            <p className="font-body text-xs text-primary-foreground/60">Volunteers currently serving</p>
          </div>
        </motion.div>
      </div>
    </div>

    {/* Scroll indicator */}
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
    >
      <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-1.5">
        <div className="w-1.5 h-2.5 bg-accent rounded-full" />
      </div>
    </motion.div>
  </section>
);

export default HeroSection;

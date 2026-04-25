import { motion } from "framer-motion";
import { ArrowRight, Play, Calendar, FileHeart, CreditCard } from "lucide-react";
import heroImg from "@/assets/hero-vet.jpg";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen gradient-hero overflow-hidden pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 text-gold text-sm font-medium mb-6 border border-gold/20">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              AI-Powered Veterinary Management
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-cocoa-foreground mb-6">
              Smarter Veterinary Care{" "}
              <span className="text-gradient-gold">Starts Here</span>
            </h1>
            <p className="text-lg text-cocoa-foreground/60 max-w-xl mb-8 leading-relaxed">
              An all-in-one veterinary clinic management system powered by smart
              automation and AI to improve pet care and streamline clinic operations.
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              <a
                href="#contact"
                className="gradient-gold text-gold-foreground px-8 py-4 rounded-2xl font-semibold inline-flex items-center gap-2 hover:scale-105 transition-transform shadow-glow-gold"
              >
                Book a Demo <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#features"
                className="px-8 py-4 rounded-2xl font-semibold border-2 border-champagne/30 text-cocoa-foreground/80 hover:bg-champagne/10 transition-colors inline-flex items-center gap-2"
              >
                <Play className="w-4 h-4" /> Start Free Trial
              </a>
            </div>

            <div className="flex flex-wrap gap-3">
              {[
                { icon: Calendar, text: "Appointment Scheduler" },
                { icon: FileHeart, text: "Pet Health Records" },
                { icon: CreditCard, text: "Billing Dashboard" },
              ].map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.15, duration: 0.5 }}
                  className="glass-card-dark px-4 py-3 rounded-2xl flex items-center gap-2 hover-lift cursor-default"
                >
                  <item.icon className="w-4 h-4 text-gold" />
                  <span className="text-sm font-medium text-cocoa-foreground/80">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-glow-gold">
              <img
                src={heroImg}
                alt="Modern veterinary clinic with AI-powered management dashboard"
                width={1024}
                height={1024}
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cocoa/30 to-transparent" />
            </div>
            <div className="absolute -bottom-4 -left-4 glass-card-dark p-4 rounded-2xl float-animation shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-cocoa-foreground">Today's Appointments</p>
                  <p className="text-xs text-cocoa-foreground/50">12 scheduled</p>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 glass-card-dark p-4 rounded-2xl float-animation-delay shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center">
                  <FileHeart className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-cocoa-foreground">Pet Records</p>
                  <p className="text-xs text-cocoa-foreground/50">2,340 active</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

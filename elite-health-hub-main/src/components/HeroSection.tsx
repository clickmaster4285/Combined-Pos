import { Button } from "@/components/ui/button";
import { Play, Users } from "lucide-react";
import heroImage from "@/assets/hero-medical.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Modern software solutions"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-navy/40" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-primary/30 animate-float" />
        <div className="absolute top-1/3 right-1/3 w-3 h-3 rounded-full bg-cyan/20 animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 rounded-full bg-accent/20 animate-float" style={{ animationDelay: "2s" }} />
      </div>

      {/* Digital wave */}
      <div className="absolute bottom-32 left-0 right-0 h-px overflow-hidden pointer-events-none">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-cyan/50 to-transparent animate-heartbeat-line origin-left" />
      </div>

      <div className="relative container mx-auto px-4 pt-24">
        <div className="max-w-2xl space-y-6">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 text-sky-mist text-sm font-medium backdrop-blur-sm border border-primary/20">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Trusted by 10,000+ businesses worldwide
            </span>
          </div>

          <h1 className="animate-fade-up-delay-1 text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight text-navy-foreground">
            Transform Your Business with{" "}
            <span className="text-cyan">Intelligent Software</span>{" "}
            Solutions.
          </h1>

          <p className="animate-fade-up-delay-2 text-lg text-sky-mist/80 max-w-xl leading-relaxed">
            Streamline operations, boost productivity, and drive growth with our cutting-edge software platform designed for modern businesses.
          </p>

          <div className="animate-fade-up-delay-3 flex flex-wrap gap-4">
            <Button variant="hero" size="lg" asChild>
              <a href="#appointment" className="gap-2">
                <Play className="w-5 h-5" />
                Book Free Demo
              </a>
            </Button>
            <Button variant="heroSecondary" size="lg" asChild>
              <a href="#services" className="gap-2">
                <Users className="w-5 h-5" />
                Explore Solutions
              </a>
            </Button>
          </div>

          {/* Stats */}
          <div className="animate-fade-up-delay-3 flex gap-8 pt-6">
            {[
              { value: "99.9%", label: "Uptime Guarantee" },
              { value: "10K+", label: "Active Users" },
              { value: "24/7", label: "Support" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-heading font-bold text-primary-foreground">{s.value}</div>
                <div className="text-sm text-sky-mist/60">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

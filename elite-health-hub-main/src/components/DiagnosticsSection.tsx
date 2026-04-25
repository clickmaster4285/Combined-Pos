import { Database, Cpu, Lock, TrendingUp } from "lucide-react";
import technologyBg from "@/assets/technology.webp";

const features = [
  { icon: Database, title: "Data Analytics", desc: "Advanced data processing and real-time analytics for actionable business insights." },
  { icon: Cpu, title: "AI & Machine Learning", desc: "Intelligent automation powered by cutting-edge AI algorithms and machine learning." },
  { icon: Lock, title: "Enterprise Security", desc: "Bank-grade security with end-to-end encryption and compliance certifications." },
  { icon: TrendingUp, title: "Performance Monitoring", desc: "Real-time performance tracking and optimization for maximum efficiency." },
];

const DiagnosticsSection = () => (
  <section id="diagnostics" className="section-padding relative overflow-hidden">
    {/* Background Image */}
    <div 
      className="absolute inset-0 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${technologyBg})`,
      }}
    />
    
    {/* Dark Overlay for better text readability */}
    <div className="absolute inset-0 bg-navy/90 backdrop-blur-sm" />
    
    {/* Animated grid bg overlay */}
    <div className="absolute inset-0 opacity-10">
      <div
        className="w-full h-full"
        style={{
          backgroundImage:
            "linear-gradient(hsl(221 83% 53% / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(221 83% 53% / 0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
    </div>
    
    {/* Scan line */}
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent animate-heartbeat-line" />

    <div className="relative container mx-auto z-10">
      <div className="text-center max-w-xl mx-auto mb-16">
        <span className="text-sm font-semibold text-cyan uppercase tracking-wider">Technology</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-navy-foreground">
          Cutting-Edge Technology
        </h2>
        <p className="mt-4 text-sky-mist/70">
          Built with the latest technologies to deliver exceptional performance and reliability.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((d) => (
          <div
            key={d.title}
            className="rounded-2xl p-8 border border-primary/20 bg-primary/5 backdrop-blur-sm group hover:border-cyan/40 hover:bg-primary/10 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="w-14 h-14 rounded-2xl bg-cyan/10 flex items-center justify-center mb-5 group-hover:bg-cyan/20 transition-colors">
              <d.icon className="w-7 h-7 text-cyan" />
            </div>
            <h3 className="text-lg font-heading font-semibold text-navy-foreground mb-2">{d.title}</h3>
            <p className="text-sm text-sky-mist/60 leading-relaxed">{d.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default DiagnosticsSection;
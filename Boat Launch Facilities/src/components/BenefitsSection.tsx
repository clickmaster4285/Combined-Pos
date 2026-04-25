import { useInView } from "@/hooks/useInView";
import { Shield, Crown, Users, Sparkles } from "lucide-react";

const benefits = [
  {
    icon: Shield,
    title: "Privacy & Exclusivity",
    description: "Every charter is entirely private — your vessel, your itinerary, your sanctuary on the sea.",
  },
  {
    icon: Crown,
    title: "Luxury Comfort",
    description: "From Egyptian cotton linens to Michelin-inspired cuisine, every detail is perfected.",
  },
  {
    icon: Users,
    title: "Professional Crew",
    description: "Our world-class crew anticipates your every need with warmth and discretion.",
  },
  {
    icon: Sparkles,
    title: "Seamless Experience",
    description: "From booking to disembarkation, we handle everything so you simply enjoy.",
  },
];

const BenefitsSection = () => {
  const { ref, inView } = useInView();

  return (
    <section className="section-padding gradient-ocean-deep relative overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className={`text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body transition-all duration-700 ${inView ? "opacity-100" : "opacity-0"}`}>
            Why Choose Us
          </p>
          <h2 className={`font-heading text-4xl md:text-5xl lg:text-6xl font-light text-foreground transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            The <span className="text-gradient-aqua italic font-medium">ClickMasters</span> Difference
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className={`glass-card p-8 text-center transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${300 + i * 150}ms` }}
            >
              <div className="w-14 h-14 rounded-full mx-auto mb-6 flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, hsla(170,75%,56%,0.15), hsla(30,65%,47%,0.1))" }}>
                <b.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-medium text-foreground mb-3">{b.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed font-body">{b.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;

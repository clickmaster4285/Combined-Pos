import { useEffect, useRef } from "react";
import {
  Cloud,
  Shield,
  BarChart3,
  Users,
  Zap,
  Headphones,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  { icon: Cloud, title: "Cloud Solutions", desc: "Scalable cloud infrastructure with enterprise-grade security and 99.9% uptime guarantee." },
  { icon: Shield, title: "Data Security", desc: "Advanced encryption and compliance features to protect your sensitive business data." },
  { icon: BarChart3, title: "Analytics & Insights", desc: "Powerful reporting tools and AI-driven insights to make data-driven decisions." },
  { icon: Users, title: "Team Collaboration", desc: "Seamless collaboration tools for remote and hybrid teams with real-time communication." },
  { icon: Zap, title: "Automation", desc: "Streamline workflows with intelligent automation that reduces manual tasks by 80%." },
  { icon: Headphones, title: "24/7 Support", desc: "Round-the-clock technical support with dedicated account managers for enterprise clients." },
];

const ServicesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(headerRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Cards stagger animation
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.from(card, {
            y: 60,
            opacity: 0,
            duration: 0.6,
            delay: index * 0.1,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="section-padding bg-sky-mist">
      <div className="container mx-auto">
        <div ref={headerRef} className="text-center max-w-xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Solutions</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-foreground">
            Comprehensive Software Solutions
          </h2>
          <p className="mt-4 text-muted-foreground">
            From cloud infrastructure to AI-powered analytics, we provide everything your business needs to thrive in the digital age.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, idx) => (
            <div
              key={s.title}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="glass-card rounded-2xl p-8 group hover:-translate-y-1 hover:shadow-xl transition-all duration-300 hover:border-primary/20"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <s.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
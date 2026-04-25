import { useEffect, useRef } from "react";
import {
  Clock,
  AlertCircle,
  DollarSign,
  Users,
  Shield,
  BarChart,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const painPoints = [
  { 
    icon: Clock, 
    title: "Manual Processes", 
    desc: "Hours wasted on repetitive manual tasks that could be automated, slowing down your team's productivity." 
  },
  { 
    icon: AlertCircle, 
    title: "Data Silos", 
    desc: "Critical information trapped in disconnected systems, making it impossible to get a complete view of your business." 
  },
  { 
    icon: DollarSign, 
    title: "Rising Costs", 
    desc: "Increasing operational expenses due to inefficient workflows and outdated technology solutions." 
  },
  { 
    icon: Users, 
    title: "Team Collaboration Gaps", 
    desc: "Poor communication and collaboration tools leading to missed deadlines and frustrated employees." 
  },
  { 
    icon: Shield, 
    title: "Security Vulnerabilities", 
    desc: "Outdated security measures putting your sensitive business and customer data at risk." 
  },
  { 
    icon: BarChart, 
    title: "Lack of Insights", 
    desc: "No real-time analytics or actionable data to make informed business decisions quickly." 
  },
];

const PainPoints = () => {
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
    <section ref={sectionRef} id="pain-points" className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto">
        <div ref={headerRef} className="text-center max-w-xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2  px-4 py-2 rounded-full mb-4">
            
            <span className="text-sm font-semibold text-red-600 uppercase tracking-wider">
              The Challenges
            </span>
          </div>
          <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-foreground">
            Common Pain Points We Solve
          </h2>
          <p className="mt-4 text-muted-foreground">
            Traditional software solutions create more problems than they solve. Here's what our clients struggled with before switching to us.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {painPoints.map((point, idx) => (
            <div
              key={point.title}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="glass-card rounded-2xl p-8 group hover:-translate-y-1 hover:shadow-xl transition-all duration-300 hover:border-red-200 bg-white border border-gray-100"
            >
              <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mb-5 group-hover:bg-red-100 transition-colors">
                <point.icon className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-2">{point.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{point.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PainPoints;
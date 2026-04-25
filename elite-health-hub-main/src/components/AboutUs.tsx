import { useEffect, useRef } from "react";
import { CheckCircle, Award, Users, TrendingUp } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import aboutImage from "@/assets/about.webp";

gsap.registerPlugin(ScrollTrigger);

const AboutUs = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);

  const stats = [
    { icon: Users, value: "500+", label: "Happy Clients" },
    { icon: Award, value: "50+", label: "Awards Won" },
    { icon: TrendingUp, value: "98%", label: "Retention Rate" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image animation
      gsap.from(imageRef.current, {
        x: -100,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Content animation
      gsap.from(contentRef.current, {
        x: 100,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Stats stagger animation
      statsRef.current.forEach((stat, index) => {
        if (stat) {
          gsap.from(stat, {
            y: 50,
            opacity: 0,
            duration: 0.6,
            delay: index * 0.2,
            scrollTrigger: {
              trigger: stat,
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
    <section ref={sectionRef} id="about" className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image */}
          <div
            ref={imageRef}
            className="relative overflow-hidden rounded-2xl shadow-2xl group"
          >
            <div className="absolute inset-0 bg-primary/10 rounded-2xl z-10" />
            <img
              src={aboutImage}
              alt="About Our Company"
              className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
            />
            
            {/* Floating Badge */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg z-20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">10+ Years of Excellence</p>
                  <p className="text-xs text-muted-foreground">Trusted by industry leaders</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div ref={contentRef}>
            <div className="mb-6">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                About Us
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                Transforming Businesses Through Innovation
              </h2>
              <div className="w-20 h-1 bg-primary rounded-full mb-6" />
            </div>

            <p className="text-muted-foreground leading-relaxed mb-4">
              Founded in 2014, Your Software Company has been at the forefront of digital transformation, 
              helping businesses leverage cutting-edge technology to achieve their goals. We're not just 
              software developers; we're strategic partners committed to your success.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Our team of 150+ experts combines technical excellence with deep industry knowledge to deliver 
              solutions that drive real business outcomes. From startups to enterprises, we've helped over 
              500 clients transform their operations and scale new heights.
            </p>

            {/* Key Points */}
            <div className="space-y-3 mb-8">
              {[
                "Custom solutions tailored to your unique needs",
                "Agile development methodology for rapid delivery",
                "24/7 dedicated support and maintenance",
                "Proven track record of 98% client retention"
              ].map((point, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{point}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  ref={(el) => (statsRef.current[idx] = el)}
                  className="text-center"
                >
                  <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
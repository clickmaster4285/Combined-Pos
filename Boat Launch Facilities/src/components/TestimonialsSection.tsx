import { useInView } from "@/hooks/useInView";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Alexandra M.",
    role: "Private Charter Guest",
    quote: "An absolutely transformative experience. Every moment on the water was pure magic — the crew, the yacht, the sunset. Unforgettable.",
    rating: 5,
  },
  {
    name: "James & Sarah W.",
    role: "Anniversary Cruise",
    quote: "We've traveled the world, but nothing compares to the intimacy and luxury of our Mediterranean charter. Simply flawless.",
    rating: 5,
  },
  {
    name: "Richard T.",
    role: "Corporate Event Host",
    quote: "Hosted 40 guests for our annual retreat. The attention to detail was extraordinary — from the catering to the route planning. Exceptional.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const { ref, inView } = useInView();

  return (
    <section id="testimonials" className="section-padding gradient-ocean relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-96 h-96 opacity-8"
        style={{ background: "radial-gradient(circle, hsla(30,65%,47%,0.06), transparent 70%)" }} />

      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className={`text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body transition-all duration-700 ${inView ? "opacity-100" : "opacity-0"}`}>
            Voices of Our Guests
          </p>
          <h2 className={`font-heading text-4xl md:text-5xl lg:text-6xl font-light text-foreground transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            Stories from <span className="text-gradient-sunset italic font-medium">the Sea</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`glass-card p-8 transition-all duration-700 animate-glow-pulse ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${300 + i * 200}ms`, animationDelay: `${i * 1.5}s` }}
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-copper text-copper" />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed mb-8 font-body italic">"{t.quote}"</p>
              <div>
                <p className="font-heading text-lg font-medium text-foreground">{t.name}</p>
                <p className="text-sm text-primary font-body">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

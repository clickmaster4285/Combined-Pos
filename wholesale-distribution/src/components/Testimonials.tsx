import { Star } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    name: "Ahmed Khan",
    role: "Wholesale Club Owner",
    text: "Their distribution network has transformed our supply chain. We never worry about stock shortages anymore.",
    rating: 5,
  },
  {
    name: "Sarah Malik",
    role: "Restaurant Chain Manager",
    text: "Reliable, fast, and always professional. They handle our restaurant supply with precision and care.",
    rating: 5,
  },
  {
    name: "Usman Ali",
    role: "Retail Chain Director",
    text: "The best wholesale partner we've ever worked with. Their logistics coordination is world-class.",
    rating: 5,
  },
  {
    name: "Fatima Noor",
    role: "Cash & Carry Store Owner",
    text: "Competitive pricing and incredibly consistent delivery schedules. Highly recommended for bulk buyers.",
    rating: 4,
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3">
            Trusted by Industry Leaders
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <div key={t.name} className="bg-secondary rounded-xl p-6 border border-border hover-lift">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <Star
                      key={si}
                      className={`h-4 w-4 ${si < t.rating ? "text-accent fill-accent" : "text-muted"}`}
                    />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed mb-4 italic">"{t.text}"</p>
                <div>
                  <div className="font-semibold text-foreground">{t.name}</div>
                  <div className="text-muted-foreground text-sm">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

import { useInView } from "@/hooks/useInView";
import { Compass, Sun, Waves, PartyPopper } from "lucide-react";
import yachtAerial from "@/assets/yacht-aerial.jpg";
import destinationSunset from "@/assets/destination-sunset.jpg";
import deepSea from "@/assets/deep-sea.jpg";
import yachtNight from "@/assets/yacht-night.jpg";

const experiences = [
  {
    icon: Compass,
    title: "Private Yacht Charters",
    description: "Exclusive voyages tailored to your desires, with world-class crews and bespoke itineraries.",
    image: yachtAerial,
  },
  {
    icon: Sun,
    title: "Sunset Cruises",
    description: "Watch the horizon ignite in gold and amber from the deck of a luxury vessel.",
    image: destinationSunset,
  },
  {
    icon: Waves,
    title: "Deep Sea Adventures",
    description: "Explore the untamed ocean with thrilling excursions guided by seasoned experts.",
    image: deepSea,
  },
  {
    icon: PartyPopper,
    title: "Luxury Events on Water",
    description: "Host unforgettable celebrations aboard stunning superyachts with full-service catering.",
    image: yachtNight,
  },
];

const ExperiencesSection = () => {
  const { ref, inView } = useInView();

  return (
    <section id="experiences" className="section-padding gradient-ocean relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] opacity-5"
        style={{ background: "radial-gradient(circle, hsl(30,65%,47%), transparent 70%)" }} />

      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className={`text-sm tracking-[0.3em] uppercase text-primary mb-4 font-body transition-all duration-700 ${inView ? "opacity-100" : "opacity-0"}`}>
            What We Offer
          </p>
          <h2 className={`font-heading text-4xl md:text-5xl lg:text-6xl font-light text-foreground transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            Unforgettable <span className="text-gradient-sunset italic font-medium">Experiences</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {experiences.map((exp, i) => (
            <div
              key={exp.title}
              className={`glass-card group overflow-hidden transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${300 + i * 150}ms` }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  width={1280}
                  height={960}
                />
                <div className="absolute inset-0" style={{
                  background: "linear-gradient(180deg, transparent 40%, hsla(210,80%,4%,0.8) 100%)"
                }} />
                <exp.icon className="absolute bottom-4 left-6 w-8 h-8 text-primary" />
              </div>
              <div className="p-6">
                <h3 className="font-heading text-2xl font-medium text-foreground mb-2">{exp.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-body">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperiencesSection;

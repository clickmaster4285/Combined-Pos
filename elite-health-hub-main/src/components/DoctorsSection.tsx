import { Button } from "@/components/ui/button";
import drFatimaKhan from "@/assets/dr-fatima-khan.jpg";

const team = [
  { name: "Sarah Chen", role: "CEO & Co-founder", experience: "15 Years in Tech", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face" },
  { name: "James Wilson", role: "CTO", experience: "12 Years Development", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face" },
  { name: "Maria Rodriguez", role: "Head of Product", experience: "10 Years Product Mgmt", img: drFatimaKhan },
  { name: "David Kim", role: "Lead Developer", experience: "18 Years Engineering", img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face" },
];

const DoctorsSection = () => (
  <section id="doctors" className="section-padding">
    <div className="container mx-auto">
      <div className="text-center max-w-xl mx-auto mb-16">
        <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Team</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-foreground">
          Meet Our Expert Team
        </h2>
        <p className="mt-4 text-muted-foreground">
          Our team of industry veterans is dedicated to delivering exceptional software solutions.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {team.map((d) => (
          <div
            key={d.name}
            className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
          >
            <div className="relative overflow-hidden">
              <img
                src={d.img}
                alt={d.name}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                width={400}
                height={400}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                <Button variant="hero" size="sm" asChild>
                  <a href="#appointment">Book Demo</a>
                </Button>
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-heading font-semibold text-foreground">{d.name}</h3>
              <p className="text-sm text-primary font-medium">{d.role}</p>
              <p className="text-xs text-muted-foreground mt-1">{d.experience}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default DoctorsSection;

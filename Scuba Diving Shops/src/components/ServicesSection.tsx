import { motion } from "framer-motion";
import { GraduationCap, Anchor, Ship, Wrench, Camera, Users } from "lucide-react";

const services = [
  { icon: GraduationCap, title: "Dive Certification", desc: "PADI Open Water to Divemaster — full certification courses for all levels.", price: "From $299" },
  { icon: Anchor, title: "Guided Dive Tours", desc: "Expert-led excursions to coral reefs, shipwrecks, and underwater caves.", price: "From $149" },
  { icon: Ship, title: "Boat Charters", desc: "Private & group boat trips to premier dive sites with luxury amenities.", price: "From $499" },
  { icon: Wrench, title: "Equipment Rental", desc: "Full scuba gear sets — BCDs, regulators, wetsuits, and accessories.", price: "From $59/day" },
  { icon: Camera, title: "Underwater Photography", desc: "Professional photo & video packages to capture your dive memories.", price: "From $199" },
  { icon: Users, title: "Group Packages", desc: "Corporate retreats, team-building, and family dive experiences.", price: "Custom" },
];

const ServicesSection = () => (
  <section id="services" className="section-padding bg-ocean-gradient">
    <div className="container mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
        <span className="text-secondary text-sm font-semibold uppercase tracking-widest">Our Services</span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2">Dive Into Our Offerings</h2>
      </motion.div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="glass rounded-2xl p-6 hover:border-secondary/30 transition-all group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
              <s.icon className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="font-heading text-lg font-semibold mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground mb-4">{s.desc}</p>
            <span className="text-secondary font-semibold text-sm">{s.price}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;

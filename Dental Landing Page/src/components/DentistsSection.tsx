import { motion } from "framer-motion";
import dentist1 from "@/assets/dentist-1.jpg";
import dentist2 from "@/assets/dentist-2.jpg";
import dentist3 from "@/assets/dentist-3.jpg";

const dentists = [
  { name: "Dr. Ahmed Khan", role: "General Dentistry", exp: "15+ Years", badge: "Certified", img: dentist1 },
  { name: "Dr. Sarah Malik", role: "Cosmetic Dentistry", exp: "12+ Years", badge: "Expert", img: dentist2 },
  { name: "Dr. Hassan Ali", role: "Orthodontics", exp: "10+ Years", badge: "Specialist", img: dentist3 },
];

const DentistsSection = () => {
  return (
    <section id="dentists" className="section-padding dental-gradient">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-primary mb-3 block">Our Team</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Meet Our <span className="text-gradient-dental">Expert Dentists</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {dentists.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="glass-card rounded-3xl overflow-hidden group cursor-default"
            >
              <div className="relative overflow-hidden">
                <img
                  src={d.img}
                  alt={d.name}
                  className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  width={512}
                  height={640}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
                  <a href="#booking" className="btn-dental-primary text-sm !py-2.5 !px-6">Book Now</a>
                </div>
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-dental-mint/90 text-xs font-semibold text-foreground">{d.badge}</span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-foreground">{d.name}</h3>
                <p className="text-primary text-sm font-medium">{d.role}</p>
                <p className="text-muted-foreground text-xs mt-1">{d.exp} Experience</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DentistsSection;

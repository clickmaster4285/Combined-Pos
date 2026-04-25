import { motion } from "framer-motion";
import { ShoppingBag, Apple, Building2, Landmark, HandHeart, Package } from "lucide-react";

const programs = [
  { icon: ShoppingBag, title: "Thrift Store Support", desc: "Providing affordable clothing and household essentials to families in need through our community thrift stores." },
  { icon: Apple, title: "Food Bank Distribution", desc: "Distributing nutritious meals and groceries to families, ensuring no one in our community goes hungry." },
  { icon: Building2, title: "Community Programs", desc: "Organizing workshops, events, and support groups that bring people together and build stronger neighborhoods." },
  { icon: Landmark, title: "Museum Gift Shop Support", desc: "Supporting cultural preservation and accessibility through community museum partnerships and gift shop initiatives." },
  { icon: HandHeart, title: "Volunteer Initiatives", desc: "Connecting passionate individuals with meaningful volunteer opportunities that make a real difference." },
  { icon: Package, title: "Donation Management", desc: "Efficiently collecting, organizing, and distributing donations to maximize impact in the community." },
];

const ProgramsSection = () => (
  <section id="programs" className="py-20 lg:py-28 bg-secondary">
    <div className="container mx-auto px-4 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <span className="font-body text-sm font-semibold text-accent uppercase tracking-wider">Our Programs</span>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3">
          Programs That <span className="text-gradient">Make a Difference</span>
        </h2>
        <p className="font-body text-lg text-muted-foreground mt-4">
          We run impactful programs across our communities, supporting those who need it most.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {programs.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group bg-background rounded-2xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-border hover:border-primary/20"
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/15 transition-colors">
              <p.icon className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display text-xl font-semibold text-foreground mb-3">{p.title}</h3>
            <p className="font-body text-muted-foreground leading-relaxed">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProgramsSection;

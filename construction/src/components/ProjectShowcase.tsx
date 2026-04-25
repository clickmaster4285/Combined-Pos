import { motion } from "framer-motion";
import { Eye } from "lucide-react";
import project1 from "@/assets/project1.jpg";
import project2 from "@/assets/project2.jpg";
import project3 from "@/assets/project3.jpg";

const projects = [
  { img: project1, title: "Commercial Office Complex", category: "Commercial Build", value: "$2.4M Materials" },
  { img: project2, title: "Residential Housing Development", category: "Residential", value: "$1.8M Materials" },
  { img: project3, title: "Industrial Warehouse Facility", category: "Industrial", value: "$3.1M Materials" },
];

const ProjectShowcase = () => (
  <section id="projects" className="py-20 md:py-28 bg-background industrial-texture">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Portfolio</span>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mt-3">
          Trusted by Builders & Contractors
        </h2>
        <div className="w-16 h-1 gradient-cta mx-auto mt-4 rounded-full" />
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="group relative rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all"
          >
            <img src={p.img} alt={p.title} loading="lazy" width={800} height={600} className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-steel via-steel/40 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-14 h-14 rounded-full gradient-cta flex items-center justify-center shadow-lg">
                <Eye className="w-6 h-6 text-accent-foreground" strokeWidth={1.5} />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 p-6">
              <span className="inline-block gradient-cta text-accent-foreground text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-2">{p.category}</span>
              <h3 className="font-display text-2xl text-primary-foreground">{p.title}</h3>
              <p className="text-concrete/60 text-sm mt-1">{p.value}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectShowcase;

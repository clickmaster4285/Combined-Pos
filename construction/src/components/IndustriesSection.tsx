import { motion } from "framer-motion";
import { Hammer, LayoutGrid, Layers3, PaintBucket, Cable, Pipette } from "lucide-react";

const industries = [
  { icon: Hammer, title: "Lumber Yards", desc: "Premium wood, timber, and framing materials for residential and commercial builds." },
  { icon: LayoutGrid, title: "Tile & Ceramic Showrooms", desc: "High-quality ceramic, porcelain, and mosaic tiles in bulk quantities." },
  { icon: Layers3, title: "Flooring Stores", desc: "Hardwood, laminate, vinyl, and engineered flooring solutions." },
  { icon: PaintBucket, title: "Paint Supply Stores", desc: "Industrial and commercial-grade paints, primers, and coatings." },
  { icon: Cable, title: "Electrical Supply Stores", desc: "Wiring, panels, conduits, fixtures, and electrical components." },
  { icon: Pipette, title: "Plumbing Supply Stores", desc: "Pipes, fittings, valves, fixtures, and plumbing accessories." },
];

const IndustriesSection = () => (
  <section id="industries" className="py-20 md:py-28 bg-background industrial-texture">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Industries We Serve</span>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mt-3">
          Built For Every Trade
        </h2>
        <div className="w-16 h-1 gradient-cta mx-auto mt-4 rounded-full" />
        <p className="text-muted-foreground mt-6 max-w-2xl mx-auto text-lg">
          Supplying essential construction materials to the core industries that build our world.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {industries.map((ind, i) => (
          <motion.div
            key={ind.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group bg-card rounded-2xl p-8 shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-all duration-300 border border-border relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-accent/10 transition-colors" />
            <div className="relative">
              <div className="w-14 h-14 rounded-xl gradient-cta flex items-center justify-center mb-5 shadow-md">
                <ind.icon className="w-7 h-7 text-accent-foreground" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-2xl text-foreground mb-3">{ind.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{ind.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default IndustriesSection;

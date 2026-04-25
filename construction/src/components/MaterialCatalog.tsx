import { motion } from "framer-motion";
import { Hammer, LayoutGrid, Layers3, PaintBucket, Cable, Pipette, ArrowRight } from "lucide-react";

const materials = [
  { icon: Hammer, category: "Lumber & Timber", items: ["Softwood Framing", "Hardwood Beams", "Plywood Sheets", "OSB Panels", "Treated Lumber"] },
  { icon: LayoutGrid, category: "Tiles & Ceramics", items: ["Porcelain Tiles", "Ceramic Wall Tiles", "Mosaic Tiles", "Natural Stone", "Grout & Adhesive"] },
  { icon: Layers3, category: "Flooring", items: ["Hardwood Flooring", "Laminate", "Vinyl Plank", "Engineered Wood", "Underlayment"] },
  { icon: PaintBucket, category: "Paints & Coatings", items: ["Interior Paint", "Exterior Paint", "Primers", "Stains & Sealers", "Industrial Coatings"] },
  { icon: Cable, category: "Electrical", items: ["Wiring & Cable", "Panels & Breakers", "Conduit & Fittings", "LED Fixtures", "Switches & Outlets"] },
  { icon: Pipette, category: "Plumbing", items: ["PVC Pipes", "Copper Fittings", "Valves & Controls", "Fixtures", "Water Heaters"] },
];

const MaterialCatalog = () => (
  <section id="products" className="py-20 md:py-28 bg-background industrial-texture">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">Product Range</span>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mt-3">
          Material Catalog
        </h2>
        <div className="w-16 h-1 gradient-cta mx-auto mt-4 rounded-full" />
        <p className="text-muted-foreground mt-6 max-w-2xl mx-auto text-lg">
          Comprehensive range of construction materials sourced from certified manufacturers.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {materials.map((m, i) => (
          <motion.div
            key={m.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="bg-card rounded-2xl border border-border overflow-hidden group hover:shadow-card-hover transition-all duration-300"
          >
            <div className="gradient-cta p-5 flex items-center gap-3">
              <m.icon className="w-6 h-6 text-accent-foreground" strokeWidth={1.5} />
              <h3 className="font-display text-xl text-accent-foreground">{m.category}</h3>
            </div>
            <div className="p-6">
              <ul className="space-y-2.5">
                {m.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-muted-foreground text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="inline-flex items-center gap-1 text-accent font-semibold text-sm mt-5 hover:underline">
                Request Pricing <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default MaterialCatalog;

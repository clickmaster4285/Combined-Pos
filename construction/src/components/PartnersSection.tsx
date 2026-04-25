import { motion } from "framer-motion";

const partners = [
  "National Lumber Co.", "Premium Tiles Ltd.", "ElectroPro Supply",
  "PlumbMaster Wholesale", "CoatCraft Paints", "FloorTech Industries",
];

const PartnersSection = () => (
  <section className="py-16 bg-background industrial-texture border-y border-border">
    <div className="container mx-auto px-4">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center text-muted-foreground text-sm font-medium tracking-widest uppercase mb-8"
      >
        Trusted By Leading Trade Businesses
      </motion.p>
      <div className="flex flex-wrap justify-center gap-8 md:gap-12">
        {partners.map((p, i) => (
          <motion.div
            key={p}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="font-display text-xl md:text-2xl text-muted-foreground/40 hover:text-accent transition-colors cursor-default"
          >
            {p}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default PartnersSection;

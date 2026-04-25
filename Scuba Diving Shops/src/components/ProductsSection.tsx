import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useRef } from "react";

const products = [
  { name: "Pro Dive Mask", price: "$89", category: "Masks", emoji: "🤿" },
  { name: "Titanium Regulator", price: "$349", category: "Regulators", emoji: "⚙️" },
  { name: "Neoprene Wetsuit 5mm", price: "$199", category: "Wetsuits", emoji: "🧤" },
  { name: "Dive Computer Pro", price: "$429", category: "Electronics", emoji: "📟" },
  { name: "Carbon Fins Elite", price: "$159", category: "Fins", emoji: "🏊" },
  { name: "Underwater Torch 2000L", price: "$79", category: "Accessories", emoji: "🔦" },
];

const ProductsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section id="products" className="section-padding bg-ocean-gradient">
      <div className="container mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
          <span className="text-secondary text-sm font-semibold uppercase tracking-widest">Featured Gear</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2">Premium Equipment</h2>
        </motion.div>
      </div>
      <div ref={scrollRef} className="flex gap-6 overflow-x-auto px-4 pb-4 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: "none" }}>
        {products.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-2xl p-6 min-w-[260px] snap-center flex-shrink-0 hover:border-secondary/30 transition-all group"
          >
            <div className="w-full h-36 rounded-xl bg-muted/30 flex items-center justify-center text-5xl mb-4">
              {p.emoji}
            </div>
            <span className="text-xs text-secondary font-medium">{p.category}</span>
            <h3 className="font-heading text-lg font-semibold mt-1">{p.name}</h3>
            <div className="flex items-center justify-between mt-4">
              <span className="text-xl font-bold text-secondary">{p.price}</span>
              <button className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center hover:bg-secondary/20 transition-colors">
                <ShoppingBag className="w-4 h-4 text-secondary" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProductsSection;

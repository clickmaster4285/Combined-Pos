import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ShoppingCart, Star, Eye } from "lucide-react";

const categories = ["Pain Relief", "Antibiotics", "Vitamins", "Skincare"] as const;

const products: Record<string, Array<{ name: string; price: string; rating: number; image: string }>> = {
  "Pain Relief": [
    { name: "Panadol Extra", price: "Rs. 120", rating: 4.8, image: "💊" },
    { name: "Brufen 400mg", price: "Rs. 85", rating: 4.6, image: "💊" },
    { name: "Ponstan Forte", price: "Rs. 150", rating: 4.7, image: "💊" },
    { name: "Disprin", price: "Rs. 45", rating: 4.5, image: "💊" },
  ],
  Antibiotics: [
    { name: "Augmentin 625mg", price: "Rs. 450", rating: 4.9, image: "💉" },
    { name: "Amoxil 500mg", price: "Rs. 280", rating: 4.7, image: "💉" },
    { name: "Ciprofloxacin", price: "Rs. 320", rating: 4.6, image: "💉" },
    { name: "Azithromycin", price: "Rs. 380", rating: 4.8, image: "💉" },
  ],
  Vitamins: [
    { name: "Centrum Multivitamin", price: "Rs. 850", rating: 4.9, image: "🧬" },
    { name: "Vitamin D3 1000IU", price: "Rs. 450", rating: 4.8, image: "🧬" },
    { name: "Omega-3 Fish Oil", price: "Rs. 750", rating: 4.7, image: "🧬" },
    { name: "Vitamin C 1000mg", price: "Rs. 350", rating: 4.6, image: "🧬" },
  ],
  Skincare: [
    { name: "CeraVe Moisturizer", price: "Rs. 2,200", rating: 4.9, image: "🧴" },
    { name: "Neutrogena SPF50", price: "Rs. 1,800", rating: 4.8, image: "🧴" },
    { name: "The Ordinary Serum", price: "Rs. 1,500", rating: 4.7, image: "🧴" },
    { name: "Bioderma Cleanser", price: "Rs. 2,500", rating: 4.8, image: "🧴" },
  ],
};

export default function ProductShowcase() {
  const [active, setActive] = useState<string>("Pain Relief");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="products" className="section-padding bg-muted/50">
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Shop Medicines
          </span>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-5xl">
            Browse Our <span className="text-gradient-emerald">Products</span>
          </h2>
        </motion.div>

        {/* Category tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-2xl px-6 py-3 text-sm font-medium transition ${
                active === cat
                  ? "gradient-emerald text-white shadow-lg glow-emerald"
                  : "bg-card text-muted-foreground hover:bg-accent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {products[active].map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="glass-card group cursor-pointer overflow-hidden bg-card p-6"
              >
                <div className="mb-4 flex h-28 items-center justify-center rounded-2xl bg-muted text-5xl">
                  {p.image}
                </div>
                <div className="flex items-center gap-1 text-gold">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <span className="text-xs font-medium">{p.rating}</span>
                </div>
                <h4 className="mt-2 font-semibold text-foreground">{p.name}</h4>
                <p className="mt-1 text-lg font-bold text-primary">{p.price}</p>
                <div className="mt-4 flex gap-2">
                  <button className="flex-1 rounded-xl gradient-emerald px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-90">
                    <ShoppingCart className="mr-1 inline h-3.5 w-3.5" /> Add
                  </button>
                  <button className="rounded-xl border border-border px-3 py-2.5 text-muted-foreground transition hover:bg-accent">
                    <Eye className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

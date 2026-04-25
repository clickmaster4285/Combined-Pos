import { motion } from "framer-motion";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

const images = [
  { src: gallery1, alt: "Sea turtle swimming near coral reef" },
  { src: gallery2, alt: "Colorful tropical fish on coral reef" },
  { src: gallery3, alt: "Diver exploring underwater cave" },
  { src: gallery4, alt: "Bioluminescent jellyfish in deep ocean" },
];

const GallerySection = () => (
  <section id="gallery" className="section-padding bg-ocean-gradient">
    <div className="container mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
        <span className="text-secondary text-sm font-semibold uppercase tracking-widest">Gallery</span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2">Beneath the Surface</h2>
      </motion.div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative rounded-2xl overflow-hidden group cursor-pointer aspect-square"
          >
            <img src={img.src} alt={img.alt} loading="lazy" width={800} height={600} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors duration-300 flex items-end p-4">
              <span className="text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">{img.alt}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;

import { motion } from "framer-motion";
import communityCenter from "@/assets/community-center.jpg";
import communityMuseum from "@/assets/community-museum.jpg";
import communityThrift from "@/assets/community-thrift.jpg";

const spaces = [
  { image: communityCenter, title: "Community Centers", desc: "Safe spaces for learning, growing, and connecting with neighbors." },
  { image: communityMuseum, title: "Museum Shops", desc: "Preserving culture and heritage through accessible community museums." },
  { image: communityThrift, title: "Local Outreach Programs", desc: "Direct support for families through thrift stores and resource centers." },
];

const CommunitySpacesSection = () => (
  <section className="py-20 lg:py-28 bg-background">
    <div className="container mx-auto px-4 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <span className="font-body text-sm font-semibold text-accent uppercase tracking-wider">Our Spaces</span>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3">
          Community <span className="text-gradient">Spaces</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        {spaces.map((space, i) => (
          <motion.div
            key={space.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group relative rounded-2xl overflow-hidden shadow-md"
          >
            <img src={space.image} alt={space.title} loading="lazy" width={800} height={600} className="w-full h-72 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="font-display text-xl font-semibold text-primary-foreground mb-1">{space.title}</h3>
              <p className="font-body text-sm text-primary-foreground/80">{space.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CommunitySpacesSection;

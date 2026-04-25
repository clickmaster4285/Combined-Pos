import { motion } from "framer-motion";
import aboutImg from "@/assets/about-diving.jpg";

const AboutSection = () => (
  <section id="about" className="section-padding bg-ocean-gradient">
    <div className="container mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="rounded-3xl overflow-hidden">
            <img src={aboutImg} alt="Scuba diver exploring reef" loading="lazy" width={800} height={1024} className="w-full h-auto object-cover" />
          </div>
          <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl bg-secondary/10 border border-secondary/20 -z-10" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-secondary text-sm font-semibold uppercase tracking-widest">About Us</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2 mb-6">
            A Decade of Underwater Excellence
          </h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            Founded with a passion for the ocean, DeepBlue has been guiding divers through the world's most breathtaking underwater landscapes for over 10 years. Our mission is to make scuba diving accessible, safe, and unforgettable.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Whether you're a first-time diver or a seasoned explorer, our certified team and premium gear ensure every dive is an extraordinary adventure.
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;

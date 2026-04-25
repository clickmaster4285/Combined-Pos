import { motion } from "framer-motion";
import { Target, Eye, Compass } from "lucide-react";

const MissionVisionSection = () => (
  <section className="py-20 lg:py-28 bg-background">
    <div className="container mx-auto px-4 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <span className="font-body text-sm font-semibold text-accent uppercase tracking-wider">Who We Are</span>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3">
          Our Mission & <span className="text-gradient">Vision</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        {[
          {
            icon: Target,
            title: "Our Mission",
            desc: "To empower communities by providing essential resources, fostering connections, and creating opportunities for growth and support through accessible programs.",
            gradient: "from-primary to-accent",
          },
          {
            icon: Eye,
            title: "Our Vision",
            desc: "A world where every community has access to the resources they need to thrive — where no family goes hungry, and every individual feels supported and valued.",
            gradient: "from-accent to-highlight",
          },
          {
            icon: Compass,
            title: "Our Values",
            desc: "Compassion, transparency, inclusivity, and sustainability guide everything we do. We believe in the power of community-driven solutions and collective action.",
            gradient: "from-highlight to-primary",
          },
        ].map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="group relative bg-secondary rounded-2xl p-8 lg:p-10 border border-border overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient}`} />
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <item.icon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-4">{item.title}</h3>
            <p className="font-body text-muted-foreground leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default MissionVisionSection;

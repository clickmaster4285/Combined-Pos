import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import teamImg from "@/assets/team.jpg";

const highlights = [
  "15+ years of construction supply experience",
  "Direct manufacturer partnerships",
  "Quality-certified material sourcing",
  "Dedicated account managers",
  "24/7 logistics coordination",
  "Scalable supply for any project size",
];

const AboutSection = () => (
  <section id="about" className="py-20 md:py-28 bg-background industrial-texture">
    <div className="container mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <img src={teamImg} alt="Our team" loading="lazy" width={1280} height={720} className="rounded-2xl shadow-lg w-full object-cover" />
          <div className="absolute -bottom-6 -right-6 w-40 h-40 gradient-cta rounded-2xl flex flex-col items-center justify-center shadow-lg hidden md:flex">
            <span className="font-display text-4xl text-accent-foreground">15+</span>
            <span className="text-accent-foreground text-xs font-medium">Years Experience</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <span className="text-accent font-semibold text-sm tracking-widest uppercase">About Us</span>
          <h2 className="font-display text-4xl md:text-5xl text-foreground leading-tight">
            Building Trust,
            <br />
            <span className="text-gradient-accent">Delivering Excellence</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed text-lg">
            We are a trusted construction and trade supply network providing essential building
            materials to contractors, retailers, and industrial suppliers with speed, accuracy,
            and reliability.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            With years of experience in the construction supply chain, we understand the demands
            of the industry. Our commitment is to keep your projects on schedule and within budget.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 pt-2">
            {highlights.map((h) => (
              <div key={h} className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" strokeWidth={2} />
                <span className="text-foreground text-sm">{h}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border mt-6">
            {[
              { num: "1000+", label: "Orders Fulfilled" },
              { num: "99%", label: "On-Time Delivery" },
              { num: "200+", label: "Trade Partners" },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl text-accent">{s.num}</p>
                <p className="text-muted-foreground text-xs mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;

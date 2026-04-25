import { motion } from "framer-motion";
import teamPhoto from "@/assets/team-photo.jpg";

const AboutSection = () => (
  <section id="about" className="py-20 lg:py-28 bg-secondary">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <img src={teamPhoto} alt="Our team of dedicated community workers" loading="lazy" width={1200} height={700} className="rounded-2xl shadow-lg w-full object-cover" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <span className="font-body text-sm font-semibold text-accent uppercase tracking-wider">About Us</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Dedicated to <span className="text-gradient">Our Community</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground leading-relaxed">
            We are dedicated to supporting communities through meaningful programs that provide essential resources, create opportunities, and bring people together.
          </p>
          <p className="font-body text-muted-foreground leading-relaxed">
            For over a decade, our team of passionate volunteers and staff have worked tirelessly to ensure that every family in our community has access to food, clothing, educational resources, and a strong support network. We believe in the power of collective action and the strength of human connection.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-4">
            {[
              { num: "12+", label: "Years of Service" },
              { num: "15", label: "Community Programs" },
              { num: "200+", label: "Active Volunteers" },
              { num: "8", label: "Partner Organizations" },
            ].map((s) => (
              <div key={s.label} className="bg-background rounded-xl p-4 border border-border">
                <p className="font-display text-2xl font-bold text-primary">{s.num}</p>
                <p className="font-body text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;

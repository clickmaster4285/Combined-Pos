import { motion } from "framer-motion";
import { Users, Heart, Handshake, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const options = [
  { icon: Users, title: "Volunteer", desc: "Join our network of dedicated volunteers and help make a difference in your community.", cta: "Become a Volunteer" },
  { icon: Heart, title: "Donate", desc: "Your financial contributions directly support programs that help families and individuals in need.", cta: "Make a Donation" },
  { icon: Handshake, title: "Partner With Us", desc: "Organizations and businesses can partner with us to amplify community impact together.", cta: "Partner With Us" },
];

const GetInvolvedSection = () => (
  <section id="get-involved" className="py-20 lg:py-28 bg-background">
    <div className="container mx-auto px-4 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <span className="font-body text-sm font-semibold text-accent uppercase tracking-wider">Get Involved</span>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3">
          Join Our <span className="text-gradient">Mission</span>
        </h2>
        <p className="font-body text-lg text-muted-foreground mt-4">There are many ways you can contribute to building a stronger community.</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        {options.map((opt, i) => (
          <motion.div
            key={opt.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-secondary rounded-2xl p-8 text-center border border-border hover:border-primary/20 transition-colors"
          >
            <div className="w-16 h-16 rounded-full gradient-cta flex items-center justify-center mx-auto mb-6">
              <opt.icon className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="font-display text-xl font-semibold text-foreground mb-3">{opt.title}</h3>
            <p className="font-body text-muted-foreground mb-6">{opt.desc}</p>
            <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-primary/5 font-body">
              {opt.cta} <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default GetInvolvedSection;

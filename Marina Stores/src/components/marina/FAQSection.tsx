import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "Do you ship nationwide?", a: "Yes! We offer fast nationwide shipping across Pakistan. Most orders are dispatched within 24 hours and delivered within 3–5 business days." },
  { q: "Can I visit your store in person?", a: "Absolutely. Our flagship store is located on Main PWD Rd, Islamabad. Walk in anytime for hands-on product demos and expert consultations." },
  { q: "Do you offer returns and exchanges?", a: "Yes, we have a hassle-free 30-day return policy. Marina Pro members enjoy an extended 90-day return window." },
  { q: "Are your products genuine and certified?", a: "Every product is sourced directly from authorized manufacturers and comes with full warranty and certification." },
  { q: "Do you offer bulk or fleet pricing?", a: "Yes, our Fleet plan is designed for yacht clubs, marinas, and commercial operations. Contact us for custom quotes." },
  { q: "How can I get expert advice on which gear to buy?", a: "Our marine specialists are available via phone, email, or in-store. Marina Pro members get a dedicated specialist assigned to their account." },
];

const FAQSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32 bg-ocean-midnight overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsla(174,100%,56%,0.03),transparent_50%)]" />

      <div className="container mx-auto px-6 md:px-16 relative z-10 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-copper font-sans text-sm tracking-[0.3em] uppercase mb-3">FAQ</p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">
            Common <span className="text-gradient-aqua-copper">Questions</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="glass-card border-glass-border/20 px-6 rounded-xl"
              >
                <AccordionTrigger className="text-foreground font-serif text-sm md:text-base hover:no-underline hover:text-aqua transition-colors">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;

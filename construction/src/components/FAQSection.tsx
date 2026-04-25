import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  { q: "Do you supply bulk construction materials?", a: "Yes, we specialize in bulk supply of construction materials including lumber, tiles, flooring, paint, electrical, and plumbing supplies for contractors and retailers." },
  { q: "Which industries do you serve?", a: "We serve lumber yards, tile showrooms, flooring stores, paint supply stores, electrical supply stores, and plumbing supply stores across the nation." },
  { q: "Do you offer site delivery?", a: "Absolutely. We provide direct-to-site delivery for construction projects as well as store delivery for retail partners." },
  { q: "Can I request custom orders?", a: "Yes, we offer custom contractor orders tailored to your specific project requirements, materials, and quantities." },
  { q: "What is your delivery time?", a: "Standard delivery takes 2-5 business days depending on location and order size. Express options are available for urgent needs." },
];

const FAQSection = () => (
  <section className="py-20 md:py-28 gradient-hero">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <span className="text-accent font-semibold text-sm tracking-widest uppercase">FAQ</span>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary-foreground mt-3">
          Frequently Asked Questions
        </h2>
      </motion.div>

      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="border border-accent/10 rounded-xl px-6 overflow-hidden"
            >
              <AccordionTrigger className="text-primary-foreground font-semibold text-left hover:text-accent py-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-concrete/70 pb-5">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  </section>
);

export default FAQSection;

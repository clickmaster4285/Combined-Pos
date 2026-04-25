import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Do I need prior experience to dive?", a: "Not at all! Our beginner courses start from scratch. Our certified instructors will guide you through every step, from pool training to your first open water dive." },
  { q: "What certifications do you offer?", a: "We offer PADI and SSI certifications including Open Water Diver, Advanced Open Water, Rescue Diver, and Divemaster programs." },
  { q: "Is scuba diving safe?", a: "Absolutely. Safety is our top priority. We maintain a 100% safety record, use only premium equipment, and follow strict international safety protocols on every dive." },
  { q: "What equipment do I need to bring?", a: "We provide all necessary scuba equipment. Just bring your swimsuit, towel, and sunscreen. You can also rent or purchase gear from our shop." },
  { q: "How long does a typical dive session last?", a: "A recreational dive typically lasts 45-60 minutes underwater. Including briefing, gearing up, and debriefing, plan for about 3-4 hours total." },
  { q: "Can I dive if I wear glasses or contacts?", a: "Yes! We offer prescription dive masks, and many divers successfully use contact lenses under their masks." },
];

const FAQSection = () => (
  <section id="faq" className="section-padding bg-ocean-gradient">
    <div className="container mx-auto max-w-3xl">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
        <span className="text-secondary text-sm font-semibold uppercase tracking-widest">FAQ</span>
        <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2">Common Questions</h2>
      </motion.div>
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
            <AccordionItem value={`faq-${i}`} className="glass rounded-2xl px-6 border-none">
              <AccordionTrigger className="text-left font-heading font-semibold hover:text-secondary hover:no-underline py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQSection;

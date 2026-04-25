import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "Is it easy to use?", a: "Absolutely! Our intuitive interface is designed for non-technical users. Most clinics are fully operational within a day of setup." },
  { q: "Can I manage multiple clinics?", a: "Yes! Our Enterprise plan supports unlimited branches with centralized management and reporting across all locations." },
  { q: "Is my data secure?", a: "Your data is protected with end-to-end encryption, daily cloud backups, and role-based access controls meeting healthcare industry standards." },
  { q: "Do you offer support?", a: "We provide 24/7 customer support via chat, email, and phone. Enterprise clients get a dedicated account manager." },
  { q: "Can I customize features?", a: "Yes! The platform is highly configurable. Enterprise clients can request custom integrations and workflows tailored to their needs." },
];

export default function FAQSection() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">FAQ</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="glass-card rounded-2xl border-none px-6 shadow-warm"
              >
                <AccordionTrigger className="font-heading font-semibold text-foreground hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

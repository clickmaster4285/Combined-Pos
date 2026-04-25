import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "Do you handle bulk wholesale orders?", a: "Yes, we specialize in large-scale wholesale orders for businesses of all sizes. Our infrastructure is built to handle high-volume requirements efficiently." },
  { q: "What regions do you supply?", a: "We operate a nationwide distribution network covering all major cities and regional hubs, with plans for international expansion." },
  { q: "Do you support restaurant supply chains?", a: "Absolutely. We provide dedicated supply chain solutions for restaurants, including fresh produce, dry goods, and specialty ingredients." },
  { q: "Can I request custom orders?", a: "Yes, we offer flexible custom ordering to meet your unique product specifications, quantities, and delivery schedules." },
  { q: "How fast is delivery?", a: "Standard delivery is within 2-5 business days. We also offer express same-day and next-day dispatch for urgent requirements." },
];

const FAQ = () => (
  <section className="py-24 bg-secondary">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-accent font-semibold text-sm uppercase tracking-widest">FAQ</span>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="bg-card rounded-xl border border-border px-6"
            >
              <AccordionTrigger className="text-foreground font-semibold text-left hover:text-accent transition-colors">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  </section>
);

export default FAQ;

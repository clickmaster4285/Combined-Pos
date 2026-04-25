import { motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "How can I donate?", a: "You can donate through our website by clicking the 'Donate Now' button, or you can drop off physical donations at any of our community centers and thrift store locations during operating hours." },
  { q: "Where do donations go?", a: "100% of donations go directly to our community programs. This includes food bank operations, thrift store supplies, community center activities, and volunteer program support. We maintain full transparency in fund allocation." },
  { q: "Can I volunteer locally?", a: "Absolutely! We have volunteer opportunities at all of our locations including food banks, thrift stores, community centers, and museum gift shops. Contact us to find the nearest location and available roles." },
  { q: "What programs do you run?", a: "We run six main programs: Thrift Store Support, Food Bank Distribution, Community Programs, Museum Gift Shop Support, Volunteer Initiatives, and Donation Management. Each program is designed to address specific community needs." },
  { q: "How can businesses partner with us?", a: "Businesses can partner through corporate sponsorships, employee volunteer programs, in-kind donations, or joint community events. Contact our partnerships team to explore collaboration opportunities." },
  { q: "Is my donation tax-deductible?", a: "Yes, all donations are fully tax-deductible. You will receive a receipt via email for your records. Our organization is a registered 501(c)(3) nonprofit." },
];

const FAQSection = () => (
  <section className="py-20 lg:py-28 bg-surface">
    <div className="container mx-auto px-4 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
          <HelpCircle className="w-4 h-4 text-primary" />
          <span className="font-body text-sm font-medium text-primary">Have Questions?</span>
        </div>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3">
          Frequently Asked <span className="text-gradient">Questions</span>
        </h2>
        <p className="font-body text-lg text-muted-foreground mt-4">
          Find answers to common questions about our programs, donations, and how to get involved.
        </p>
      </motion.div>

      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <AccordionItem
                value={`faq-${i}`}
                className="bg-background rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow px-0 overflow-hidden data-[state=open]:border-primary/20 data-[state=open]:shadow-md"
              >
                <AccordionTrigger className="font-display text-base lg:text-lg font-semibold text-foreground hover:no-underline py-5 px-6 lg:px-8 [&[data-state=open]>svg]:rotate-180 gap-4">
                  <div className="flex items-center gap-4 text-left">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-primary/8 flex items-center justify-center">
                      <span className="font-display text-sm font-bold text-primary">0{i + 1}</span>
                    </div>
                    {faq.q}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 lg:px-8 pb-6">
                  <div className="pl-14 border-l-2 border-primary/15 ml-0.5">
                    <p className="font-body text-muted-foreground leading-relaxed pl-4">
                      {faq.a}
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </div>
  </section>
);

export default FAQSection;

import { motion } from "framer-motion";
import { MessageCircle, Mail, CreditCard, Calculator, Bell } from "lucide-react";

const integrations = [
  { icon: MessageCircle, name: "WhatsApp Notifications" },
  { icon: Bell, name: "SMS Reminders" },
  { icon: CreditCard, name: "Payment Gateways" },
  { icon: Mail, name: "Email Automation" },
  { icon: Calculator, name: "Accounting Tools" },
];

export default function IntegrationsSection() {
  return (
    <section className="py-24 gradient-champagne">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Integrations</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4">
            Connect With Your Favorite Tools
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-16">
            Seamless integrations with popular tools to enhance your workflow.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6">
          {integrations.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card px-6 py-5 rounded-3xl flex items-center gap-3 hover-lift shadow-warm"
            >
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                <item.icon className="w-5 h-5 text-gold" />
              </div>
              <span className="font-medium text-foreground">{item.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

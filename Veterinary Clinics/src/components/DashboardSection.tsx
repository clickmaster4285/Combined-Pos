import { motion } from "framer-motion";
import dashboardImg from "@/assets/dashboard-preview.jpg";

export default function DashboardSection() {
  return (
    <section id="dashboard" className="py-24 gradient-champagne overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold text-sm uppercase tracking-wider">Dashboard</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-3">
            Powerful Dashboard for Full Clinic Control
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Monitor appointments, revenue, pet records, and inventory alerts — all from one beautiful interface.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="rounded-3xl overflow-hidden shadow-glow-gold border border-champagne/50">
            <img
              src={dashboardImg}
              alt="Veterinary clinic management dashboard showing appointments, revenue, pet records, and inventory"
              width={1920}
              height={1080}
              loading="lazy"
              className="w-full h-auto"
            />
          </div>
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 glass-card px-6 py-3 rounded-2xl shadow-warm">
            <p className="text-sm font-medium text-foreground">
              📊 Real-time analytics • 🐾 Pet records • 💳 Revenue tracking • 📦 Inventory alerts
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

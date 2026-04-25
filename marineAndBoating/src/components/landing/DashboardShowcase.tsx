import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function DashboardShowcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 gradient-ocean-radial" />
      {/* Spotlight */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 50% 60%, oklch(0.5 0.14 185 / 10%) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-aqua tracking-widest uppercase mb-3">Dashboard</p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold mb-4">
            Your command center,{" "}
            <span className="text-gradient-aqua-copper">beautifully crafted</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Every metric, booking, and guest detail — organized in one elegant interface.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* Device frame */}
          <div className="glass-panel-strong p-3 sm:p-4 rounded-2xl border-glow">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[oklch(0.3_0.03_220_/_30%)]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-accent/40" />
                <div className="w-3 h-3 rounded-full bg-primary/40" />
              </div>
              <div className="flex-1 mx-4">
                <div className="glass-panel rounded-md px-4 py-1.5 text-xs text-muted-foreground text-center max-w-xs mx-auto">
                  app.marineboating.com/dashboard
                </div>
              </div>
            </div>

            {/* Dashboard mockup */}
            <div className="p-4 sm:p-6 space-y-4">
              {/* Top bar */}
              <div className="flex items-center justify-between">
                <div className="font-display text-lg font-semibold">Dashboard Overview</div>
                <div className="flex gap-2">
                  <div className="glass-panel px-3 py-1.5 rounded-lg text-xs text-muted-foreground">Today</div>
                  <div className="gradient-aqua-copper px-3 py-1.5 rounded-lg text-xs text-primary-foreground">This Week</div>
                </div>
              </div>

              {/* Stat cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { label: "Revenue", val: "$124,500", change: "+12%" },
                  { label: "Bookings", val: "48", change: "+8%" },
                  { label: "Guests", val: "3,240", change: "+15%" },
                  { label: "Rating", val: "4.9★", change: "+0.2" },
                ].map((s) => (
                  <div key={s.label} className="glass-panel p-4 rounded-xl">
                    <div className="text-xs text-muted-foreground mb-1">{s.label}</div>
                    <div className="font-display text-xl font-bold">{s.val}</div>
                    <div className="text-xs text-aqua mt-1">{s.change}</div>
                  </div>
                ))}
              </div>

              {/* Chart placeholder */}
              <div className="glass-panel rounded-xl p-6 h-40 flex items-end gap-1.5 overflow-hidden">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t gradient-aqua-copper opacity-70"
                    style={{ height: `${30 + Math.sin(i * 0.6) * 25 + Math.random() * 30}%` }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Glow behind device */}
          <div className="absolute -inset-8 -z-10 rounded-3xl bg-aqua/5 blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}

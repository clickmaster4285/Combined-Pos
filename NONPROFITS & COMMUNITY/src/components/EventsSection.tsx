import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const events = [
  {
    date: "Apr 20, 2026",
    time: "9:00 AM - 2:00 PM",
    title: "Community Food Drive",
    location: "Main Community Center, Islamabad",
    desc: "Join us for our quarterly food drive. Help us collect and distribute nutritious meals to families in need.",
    tag: "Upcoming",
  },
  {
    date: "May 5, 2026",
    time: "10:00 AM - 4:00 PM",
    title: "Thrift Store Donation Day",
    location: "CommunityCare Thrift Store",
    desc: "Drop off gently used clothing, furniture, and household items. All proceeds support community programs.",
    tag: "Upcoming",
  },
  {
    date: "May 18, 2026",
    time: "6:00 PM - 9:00 PM",
    title: "Annual Fundraising Gala",
    location: "Grand Hall, PWD Society",
    desc: "An evening of inspiration, awards, and community celebration. Tickets available now.",
    tag: "Featured",
  },
];

const EventsSection = () => (
  <section className="py-20 lg:py-28 bg-background">
    <div className="container mx-auto px-4 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <span className="font-body text-sm font-semibold text-accent uppercase tracking-wider">Events</span>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3">
          Upcoming <span className="text-gradient">Community Events</span>
        </h2>
        <p className="font-body text-lg text-muted-foreground mt-4">
          Join us at our upcoming events and be part of the change.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        {events.map((event, i) => (
          <motion.div
            key={event.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-secondary rounded-2xl border border-border overflow-hidden hover:shadow-md transition-shadow group"
          >
            <div className="gradient-cta p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary-foreground" />
                <span className="font-body text-sm font-semibold text-primary-foreground">{event.date}</span>
              </div>
              <span className="font-body text-xs font-semibold text-primary-foreground/80 bg-primary-foreground/15 rounded-full px-3 py-1">
                {event.tag}
              </span>
            </div>
            <div className="p-6">
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">{event.title}</h3>
              <p className="font-body text-sm text-muted-foreground mb-4 leading-relaxed">{event.desc}</p>
              <div className="space-y-2 mb-5">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4 text-accent" />
                  <span className="font-body text-sm">{event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4 text-accent" />
                  <span className="font-body text-sm">{event.location}</span>
                </div>
              </div>
              <Button variant="outline" size="sm" className="rounded-full border-primary text-primary hover:bg-primary/5 font-body w-full">
                Learn More <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default EventsSection;

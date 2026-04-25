const Footer = () => (
  <footer className="relative py-16 px-6 overflow-hidden">
    <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, hsl(220 30% 6%) 0%, hsl(220 35% 4%) 100%)" }} />
    <div className="relative z-10 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        <div>
          <div className="font-display text-2xl font-bold mb-4">
            <span className="text-gradient-flame">DEEPCAST</span>
            <span className="text-foreground/80 ml-2 font-light text-lg">CHARTERS</span>
          </div>
          <p className="text-muted-foreground font-body text-sm leading-relaxed max-w-xs">
            Premium fishing charters built for thrill, precision, and unforgettable ocean adventures.
          </p>
        </div>
        <div>
          <h4 className="font-display text-base font-bold mb-5 text-foreground/90">Quick Links</h4>
          <div className="space-y-3 font-body text-sm">
            <a href="#charters" className="block text-muted-foreground hover:text-primary transition-colors">Our Charters</a>
            <a href="#catch" className="block text-muted-foreground hover:text-primary transition-colors">Target Catch</a>
            <a href="#gallery" className="block text-muted-foreground hover:text-primary transition-colors">Gallery</a>
            <a href="#booking" className="block text-muted-foreground hover:text-primary transition-colors">Book a Trip</a>
          </div>
        </div>
        <div>
          <h4 className="font-display text-base font-bold mb-5 text-foreground/90">Contact</h4>
          <div className="space-y-3 font-body text-sm text-muted-foreground">
            <p>📞 0332-5394285</p>
            <p>📞 0333-1116842</p>
            <p>✉️ sales@clickmasters.pk</p>
            <p>📍 PWD Society, Islamabad, Pakistan</p>
          </div>
        </div>
      </div>
      <div className="border-t border-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-muted-foreground/60 font-body text-xs">
          © 2026 DeepCast Charters. All rights reserved.
        </p>
        <div className="flex gap-6 font-body text-xs text-muted-foreground/60">
          <a href="#" className="hover:text-primary transition-colors">Privacy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;

import { Instagram, Facebook, Twitter, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <a href="#" className="inline-block mb-6">
              <span className="font-serif text-3xl font-medium tracking-wide">
                Lumina
              </span>
              <span className="block text-[0.65rem] tracking-[0.2em] uppercase text-background/60 mt-1">
                Makeup Studio
              </span>
            </a>
            <p className="text-background/70 font-light text-sm leading-relaxed mb-6">
              An intimate atelier crafting timeless beauty and confidence for your most cherished celebrations.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-background/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-background/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-background/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg mb-6">Explore</h4>
            <ul className="space-y-4 text-sm font-light text-background/70">
              <li><a href="#about" className="hover:text-primary transition-colors">The Studio</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">Portfolio</a></li>
              <li><a href="#faq" className="hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Book Session</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg mb-6">Services</h4>
            <ul className="space-y-4 text-sm font-light text-background/70">
              <li>Bridal Makeup</li>
              <li>Pre-Wedding Shoots</li>
              <li>Airbrush & HD</li>
              <li>Party Glamour</li>
              <li>Hairstyling</li>
            </ul>
          </div>

          {/* Visit */}
          <div>
            <h4 className="font-serif text-lg mb-6">Visit</h4>
            <ul className="space-y-4 text-sm font-light text-background/70">
              <li>124 Luxury Lane, Suite 300</li>
              <li>Beverly Hills, CA 90210</li>
              <li className="pt-2 text-primary font-medium">By Appointment Only</li>
              <li className="pt-2"><a href="mailto:hello@luminastudio.com" className="hover:text-primary transition-colors">hello@luminastudio.com</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/50 text-xs font-light">
            &copy; {currentYear} Lumina Makeup Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-background/50 text-xs font-light">
            Crafted with <Heart size={12} className="text-primary fill-primary" /> for beauty.
          </div>
        </div>
      </div>
    </footer>
  );
}

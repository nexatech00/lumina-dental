import { Sparkles, Instagram, Facebook, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-primary text-primary-foreground pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,oklch(0.72_0.13_195)/30%,transparent_50%)]" />
      <div className="relative container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg">
              <span className="grid h-9 w-9 place-items-center rounded-xl gradient-cta text-white shadow-glow">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="font-[Poppins]">Lumina<span className="text-secondary">Dental</span></span>
            </div>
            <p className="mt-4 text-white/70 text-sm leading-relaxed">
              Luxury cosmetic and family dentistry, designed around your comfort and confidence.
            </p>
            <div className="mt-5 flex gap-2">
              {[Instagram, Facebook, Twitter, Youtube].map((I, i) => (
                <a key={i} href="#" aria-label="social" className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 hover:bg-secondary transition">
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/70">
              {["Home","About","Services","Gallery","Pricing","Contact"].map((l) => (
                <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-secondary transition">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-white/70">
              {["Teeth Whitening","Veneers","Invisalign","Implants","Smile Makeover","Emergency Care"].map((l) => (
                <li key={l}><a href="#services" className="hover:text-secondary transition">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>200 Smile Avenue, Suite 400</li>
              <li>New York, NY 10001</li>
              <li>+1 (555) 010-2024</li>
              <li>hello@luminadental.com</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-3 justify-between text-xs text-white/50">
          <p>© {new Date().getFullYear()} Lumina Dental. All rights reserved.</p>
          <p>Crafted with care for healthier, happier smiles.</p>
        </div>
      </div>
    </footer>
  );
}
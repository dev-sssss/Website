import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import logoAsset from "@/assets/logo.asset.json";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border bg-card/40">
      <div className="container-x py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={logoAsset.url} alt="Sensetronix" className="h-10 w-10 rounded-md" />
            <span className="font-display text-lg tracking-[0.15em] text-gradient-brand">SENSETRONIX</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-md">
            Engineering tomorrow's software, today. Sensetronix Software Services builds modern web, mobile, cloud and AI solutions for ambitious teams.
          </p>
          <div className="mt-5 space-y-2 text-sm">
            <a href="mailto:contact@sssss.co.in" className="flex items-center gap-2 hover:text-[var(--brand-blue)]">
              <Mail className="h-4 w-4" /> contact@sssss.co.in
            </a>
            <a href="tel:+916383114161" className="flex items-center gap-2 hover:text-[var(--brand-blue)]">
              <Phone className="h-4 w-4" /> +91 63831 14161
            </a>
            <p className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" /> India
            </p>
          </div>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold mb-3">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground">About</Link></li>
            <li><Link to="/services" className="hover:text-foreground">Services</Link></li>
            <li><Link to="/blog" className="hover:text-foreground">Blog</Link></li>
            <li><Link to="/reviews" className="hover:text-foreground">Reviews</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold mb-3">Legal</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/privacy" className="hover:text-foreground">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-foreground">Terms & Conditions</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="container-x py-5 flex flex-col sm:flex-row justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Sensetronix Software Services. All rights reserved.</p>
          <p>Crafted with precision in India.</p>
        </div>
      </div>
    </footer>
  );
}

import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logoAsset from "@/assets/logo.asset.json";
import "./GlitchNav.css";
import { SpaceButton } from "./SpaceButton";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/blog", label: "Blog" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/60"
    >
      <div className="container-x flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2.5 group">
          <img src={logoAsset.url} alt="Sensetronix" className="h-9 w-9 rounded-md transition-transform group-hover:rotate-12" />
          <span className="font-display text-base sm:text-lg tracking-[0.15em] text-gradient-brand">
            SENSETRONIX
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 glitch-nav-container">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="radio-wrapper"
              activeProps={{ className: "is-active" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              <div className="btn">
                {l.label}
                <div className="btn__glitch"></div>
              </div>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SpaceButton to="/contact" className="hidden md:flex scale-75 origin-right">
            Get a Quote
          </SpaceButton>
          <button
            className="md:hidden p-2 rounded-md hover:bg-muted"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="md:hidden border-t border-border bg-background/95"
        >
          <div className="container-x py-3 flex flex-col">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium border-b border-border/40 last:border-0"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}

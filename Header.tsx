import { Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact";

export function Header() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-md bg-background/70 border-b border-border/60">
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
        <a href="#hero" className="font-display font-bold tracking-tight text-base md:text-lg">
          JEREMY POMARES <span className="text-primary">TP</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#services" className="hover:text-foreground transition-colors">Services</a>
          <a href="#galerie" className="hover:text-foreground transition-colors">Galerie</a>
          <a href="#avis" className="hover:text-foreground transition-colors">Avis</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
        </nav>
        <a
          href={PHONE_TEL}
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold hover:opacity-90 transition"
        >
          <Phone className="w-4 h-4" />
          {PHONE_DISPLAY}
        </a>
      </div>
    </header>
  );
}

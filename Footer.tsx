import { Facebook, MapPin } from "lucide-react";
import { COMPANY, SIRET, ADDRESS, FACEBOOK_URL, MAPS_URL } from "@/lib/contact";

export function Footer() {
  return (
    <footer className="border-t border-border py-12 px-5 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-muted-foreground">
        <div className="text-center md:text-left">
          <p className="font-display font-semibold text-foreground">{COMPANY}</p>
          <p className="mt-1">SIRET {SIRET} · {ADDRESS}</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
          >
            <Facebook className="w-4 h-4" />
          </a>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Maps"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
          >
            <MapPin className="w-4 h-4" />
          </a>
        </div>

        <p>© 2025 {COMPANY}</p>
      </div>
    </footer>
  );
}

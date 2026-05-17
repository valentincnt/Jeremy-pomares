import { MapPin } from "lucide-react";
import { MAPS_URL, ADDRESS } from "@/lib/contact";
import { Reveal } from "./Reveal";

export function MapSection() {
  return (
    <section id="map" className="px-5 md:px-8 pb-16 md:pb-24">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="relative rounded-2xl overflow-hidden border border-border group">
            <iframe
              title="Localisation Jeremy Pomares TP — Cavaillon"
              src="https://www.google.com/maps?q=Jeremy+Pomares+TP,+660+Chemin+du+Vieux+Taillades,+84300+Cavaillon&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[360px] md:h-[460px] grayscale contrast-110 transition-all duration-500 group-hover:grayscale-0"
            />
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold shadow-lg hover:scale-105 transition-transform"
            >
              <MapPin className="w-4 h-4" />
              Ouvrir dans Google Maps
            </a>
            <div className="absolute top-4 left-4 bg-background/80 backdrop-blur rounded-lg px-3 py-2 text-xs text-foreground border border-border">
              {ADDRESS}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

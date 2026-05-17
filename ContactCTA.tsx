import { Phone, MapPin, Clock } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, ADDRESS, HOURS } from "@/lib/contact";
import { Reveal } from "./Reveal";

export function ContactCTA() {
  return (
    <section id="contact" className="py-24 md:py-36 px-5 md:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <Reveal>
          <p className="text-primary uppercase tracking-[0.3em] text-xs font-medium mb-5">
            Contact direct
          </p>
          <h2 className="font-display font-bold text-4xl md:text-6xl leading-[1.05] mb-10">
            Un projet ?<br />
            <span className="text-primary">Appelez directement.</span>
          </h2>

          <a
            href={PHONE_TEL}
            className="group inline-flex items-center gap-3 md:gap-4 rounded-full bg-primary text-primary-foreground px-8 py-5 md:px-12 md:py-7 text-xl md:text-3xl font-display font-bold shadow-2xl shadow-black/30 hover:scale-[1.03] active:scale-[0.98] transition-transform"
          >
            <Phone className="w-6 h-6 md:w-8 md:h-8" />
            {PHONE_DISPLAY}
          </a>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 text-sm md:text-base text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>{HOURS}</span>
            </div>
            <div className="flex items-center gap-2 text-center">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{ADDRESS}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, ChevronDown } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact";
import heroImg from "@/assets/gallery/pelleteuse-hero.jpg";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);
  const scale = useTransform(scrollY, [0, 600], [1.05, 1.15]);

  return (
    <section id="hero" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src={heroImg}
          alt="Pelleteuse Jeremy Pomares TP sur chantier de terrassement"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Overlay anthracite */}
      <div className="absolute inset-0 bg-background/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/40 to-background" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-5">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-primary uppercase tracking-[0.3em] text-xs md:text-sm font-medium mb-6"
        >
          Cavaillon · Provence-Alpes-Côte d'Azur
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="font-display font-bold text-5xl sm:text-6xl md:text-8xl leading-[0.95] max-w-5xl"
        >
          JEREMY POMARES <span className="text-primary">TP</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 text-base md:text-xl text-muted-foreground max-w-2xl"
        >
          Terrassement & Travaux Publics —{" "}
          <span className="text-foreground">artisan de confiance depuis plus de 10 ans.</span>
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          href={PHONE_TEL}
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground px-7 py-4 md:px-10 md:py-5 text-lg md:text-xl font-semibold shadow-xl shadow-black/30 hover:scale-[1.03] active:scale-[0.98] transition-transform"
        >
          <Phone className="w-5 h-5 md:w-6 md:h-6" />
          {PHONE_DISPLAY}
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="text-[10px] uppercase tracking-[0.3em]">Découvrir</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

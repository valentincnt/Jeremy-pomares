import { Star } from "lucide-react";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="apropos" className="py-24 md:py-32 px-5 md:px-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <Reveal>
          <p className="text-primary uppercase tracking-[0.3em] text-xs font-medium mb-5">
            À propos
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl leading-tight mb-6">
            Un artisan de terrain.<br />
            <span className="text-muted-foreground">Pas un commercial.</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Basé à Cavaillon, j'interviens dans tout le Vaucluse et la région PACA
            pour vos chantiers de terrassement et travaux publics. Devis clair,
            intervention rapide, travail soigné — c'est aussi simple que ça.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="bg-card border border-border rounded-2xl p-8 md:p-10">
            <div className="flex items-center gap-2 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <div className="font-display font-bold text-6xl md:text-7xl mb-2">5,0</div>
            <p className="text-muted-foreground">
              Note Google moyenne · <span className="text-foreground">3 avis vérifiés</span>
            </p>
            <div className="mt-6 pt-6 border-t border-border text-sm text-muted-foreground">
              « Travail très soigné et très professionnel. Je recommande. »
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

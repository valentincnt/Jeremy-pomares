import { Star, Quote } from "lucide-react";
import { Reveal } from "./Reveal";

const reviews = [
  {
    name: "Maeva Gauvin",
    text: "Jeremy fait un travail super pro, il nous a fait énormément de choses chez nous, on n'est jamais déçu. Je recommande vraiment les yeux fermés.",
  },
  {
    name: "Canis Land",
    text: "Très jolis travaux d'aménagement réalisés à l'entrée du magasin, je recommande pour son professionnalisme.",
  },
  {
    name: "Julie Pomares",
    text: "Travail très soigné et très professionnel. Je vous recommande.",
  },
];

export function Reviews() {
  return (
    <section id="avis" className="py-24 md:py-32 px-5 md:px-8 bg-card/40">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center mb-14 md:mb-20">
          <p className="text-primary uppercase tracking-[0.3em] text-xs font-medium mb-5">
            Avis Google
          </p>
          <div className="flex items-center justify-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-7 h-7 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <div className="font-display font-bold text-5xl md:text-6xl">5,0 / 5</div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1}>
              <div className="h-full p-7 md:p-8 rounded-2xl bg-card border border-border relative">
                <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/20" />
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-foreground/90 leading-relaxed mb-6">« {r.text} »</p>
                <p className="font-display font-semibold text-sm">{r.name}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

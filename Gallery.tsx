import { Reveal } from "./Reveal";
import img1 from "@/assets/gallery/chantier-mini-pelle.jpg";
import img2 from "@/assets/gallery/assainissement.jpg";
import img3 from "@/assets/gallery/terrain-pierres.jpg";
import img4 from "@/assets/gallery/amenagement-cour.jpg";
import img5 from "@/assets/gallery/pelleteuse-hero.jpg";
import img6 from "@/assets/gallery/tranchee.jpg";
import img7 from "@/assets/gallery/chantier-large.jpg";

const photos = [
  { src: img1, alt: "Mini-pelle Kubota sur chantier de terrassement" },
  { src: img2, alt: "Installation d'assainissement, cuves" },
  { src: img7, alt: "Chantier de terrassement à grande échelle" },
  { src: img3, alt: "Déblaiement de pierres sur terrain" },
  { src: img6, alt: "Tranchée pour fondations et réseaux" },
  { src: img4, alt: "Aménagement de cour empierrée" },
  { src: img5, alt: "Pelleteuse en action sur tas de terre" },
];

export function Gallery() {
  return (
    <section id="galerie" className="py-24 md:py-32 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <Reveal className="max-w-2xl mb-14 md:mb-20">
          <p className="text-primary uppercase tracking-[0.3em] text-xs font-medium mb-5">
            Réalisations
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl leading-tight">
            Chantiers récents<br />
            <span className="text-muted-foreground">en Provence.</span>
          </h2>
        </Reveal>

        <Reveal>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-5 [column-fill:_balance]">
            {photos.map((p, i) => (
              <div
                key={i}
                className="mb-4 md:mb-5 break-inside-avoid overflow-hidden rounded-2xl group relative bg-card"
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/30 transition-colors duration-500" />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import {
  Home, Waves, LayoutGrid, Droplets, Building2, Drill, Trees, Sprout,
} from "lucide-react";
import { Reveal } from "./Reveal";

const services = [
  { icon: Home, title: "Terrassement maison", desc: "Préparation de terrain, plateforme, accès." },
  { icon: Waves, title: "Terrassement piscine", desc: "Excavation, mise à niveau, évacuation." },
  { icon: LayoutGrid, title: "Aménagement de cours", desc: "Empierrement, nivellement, finitions." },
  { icon: Droplets, title: "Assainissement", desc: "Fosses, micro-stations, raccordements." },
  { icon: Building2, title: "Fondations", desc: "Semelles, tranchées, terrassement précis." },
  { icon: Drill, title: "Forage", desc: "Travaux de forage et sondage adaptés." },
  { icon: Trees, title: "Aménagements extérieurs", desc: "Allées, murets, terrasses, talus." },
  { icon: Sprout, title: "Petits travaux de jardin", desc: "Débroussaillage, évacuation, modelage." },
];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-5 md:px-8 bg-card/40">
      <div className="max-w-7xl mx-auto">
        <Reveal className="max-w-2xl mb-14 md:mb-20">
          <p className="text-primary uppercase tracking-[0.3em] text-xs font-medium mb-5">
            Services
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl leading-tight">
            Tout ce qui touche au sol,<br />
            <span className="text-muted-foreground">on s'en occupe.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 4) * 0.08}>
              <div className="group h-full p-6 md:p-7 rounded-2xl bg-card border border-border hover:border-primary/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30">
                <s.icon
                  className="w-8 h-8 text-primary mb-5 transition-transform group-hover:scale-110"
                  strokeWidth={1.6}
                />
                <h3 className="font-display font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

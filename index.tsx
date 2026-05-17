import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Gallery } from "@/components/sections/Gallery";
import { Reviews } from "@/components/sections/Reviews";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { MapSection } from "@/components/sections/MapSection";
import { Footer } from "@/components/sections/Footer";
import { FloatingCallButton } from "@/components/FloatingCallButton";

const TITLE =
  "Jeremy Pomares TP — Terrassement & Travaux Publics à Cavaillon (84)";
const DESCRIPTION =
  "Entreprise de terrassement à Cavaillon : terrassement maison & piscine, assainissement, fondations, forage, aménagements extérieurs. Devis clair, intervention rapide en Provence. ☎ 06 68 16 09 11";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Jeremy Pomares TP",
          image: "/og.jpg",
          telephone: "+33668160911",
          address: {
            "@type": "PostalAddress",
            streetAddress: "660 Chemin du Vieux Taillades",
            postalCode: "84300",
            addressLocality: "Cavaillon",
            addressCountry: "FR",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              opens: "08:00",
              closes: "18:00",
            },
          ],
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "5.0",
            reviewCount: "3",
          },
          areaServed: "Provence-Alpes-Côte d'Azur",
          description: DESCRIPTION,
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Reviews />
        <ContactCTA />
        <MapSection />
      </main>
      <Footer />
      <FloatingCallButton />
    </div>
  );
}

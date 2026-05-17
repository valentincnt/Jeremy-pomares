# Plan — Site vitrine Jeremy Pomares TP

Site one-page React, ambiance anthracite + vert kaki, orienté 100% appel téléphonique.

## Direction artistique
- **Palette** (tokens `src/styles.css`, format oklch) :
  - `--background` anthracite #1a1d1a
  - `--card` #232623
  - `--primary` vert kaki #8a9479 (CTA, accents, étoiles)
  - `--foreground` blanc cassé #f0ede8
  - `--muted-foreground` gris #a8a8a3
- **Typo** : Space Grotesk (titres, imposant) + Inter (corps), via Google Fonts.
- **Animations** : Framer Motion — fade-in / slide-up subtils au scroll sur chaque section, flèche scroll animée dans le hero, hover zoom léger sur cards/galerie.

## Assets
- Copier les 7 photos uploadées dans `src/assets/gallery/` (chantiers, engins, fosses, fondations, tranchée).
- Hero : image parallax depuis une des photos les plus impactantes (mini-pelle Kubota orange ou pelleteuse Hyundai sur ciel bleu). Pas de vidéo (pas fournie), parallax léger au scroll sur image haute résolution.
- Aucune image Unsplash nécessaire — assez de photos fournies pour galerie de 7.

## Structure (un seul fichier route `src/routes/index.tsx`, sections en composants dans `src/components/sections/`)

1. **Header sticky** — logo texte "JEREMY POMARES TP" à gauche, bouton CTA vert kaki "📞 06 68 16 09 11" à droite (visible desktop ≥ md).
2. **Hero plein écran** — image parallax + overlay anthracite 65%, titre énorme animé en fondu, sous-titre, gros CTA téléphone, flèche scroll animée.
3. **À propos** — bloc sobre 2 colonnes : texte court (artisan de confiance, intervention rapide PACA) + encart note Google **5,0/5** avec 5 étoiles vert kaki et "3 avis".
4. **Services** — grille responsive 2/4 colonnes, 8 cards minimalistes avec icônes lucide (Home, Waves, LayoutGrid, Droplets, Building2, Drill, Trees, Sprout). Hover : zoom 1.02 + bordure vert kaki.
5. **Galerie** — masonry CSS columns (1/2/3 colonnes), 7 photos chantiers, lazy loading, hover zoom + assombrissement.
6. **Avis Google** — titre + 3 cards (Maeva Gauvin, Canis Land, Julie Pomares) avec 5 étoiles, citation, nom. Note moyenne 5,0/5 en grand au-dessus.
7. **Bloc contact final** — fond `--card` (légèrement plus clair), titre "Un projet ? Appelez directement.", énorme bouton tel:, adresse + horaires Lun-Ven 8h-18h en dessous.
8. **Footer** — 3 lignes : nom + SIRET + adresse ; 2 icônes (Facebook, Google Maps) ; "© 2025 Jeremy Pomares TP".

## Conversion permanente
- **Mobile** : bouton flottant fixe bas-droite, rond, vert kaki, icône Phone, `tel:+33668160911`, visible < md.
- **Desktop** : CTA téléphone dans header sticky.
- Tous les CTA = liens `tel:+33668160911`.

## SEO & meta (dans `head()` de la route index)
- title : "Jeremy Pomares TP — Terrassement & Travaux Publics à Cavaillon (84)"
- description : terrassement maison/piscine, assainissement, fondations, forage en Provence — appel direct.
- JSON-LD `LocalBusiness` (nom, téléphone, adresse, horaires, aggregateRating 5/3, areaServed PACA).
- `og:title`, `og:description`, `og:image` (photo hero), canonical.

## Stack & règles
- React + TanStack Start (déjà en place), Tailwind v4 via `styles.css`, lucide-react, framer-motion (`bun add framer-motion`).
- Tokens sémantiques uniquement, pas de classes couleur en dur.
- Mobile-first, lazy loading natif `loading="lazy"` sur galerie.
- Aucun formulaire, aucun lien externe hors Facebook + Google Maps en footer, pas de cookie banner.
- Remplace complètement le placeholder de `src/routes/index.tsx`.

## Fichiers créés/modifiés
- `src/styles.css` — palette anthracite/kaki + imports fonts.
- `src/routes/index.tsx` — assemblage des sections + head SEO + JSON-LD.
- `src/components/sections/` — Header, Hero, About, Services, Gallery, Reviews, ContactCTA, Footer.
- `src/components/FloatingCallButton.tsx`.
- `src/assets/gallery/*.jpg` — 7 photos copiées depuis user-uploads.
- `package.json` — ajout `framer-motion`.

Prêt à implémenter dès validation.
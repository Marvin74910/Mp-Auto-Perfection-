# MP Auto Perfection — site vitrine

Site Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Lucide React — https://mp-autoperfection.fr

## Modifier un texte, un tarif, une ville
**Tout est dans `src/data/site.ts`** : coordonnées, formules auto (70 € / 110 € et leurs 10 lignes),
prestations mobilier, villes SEO, FAQ (aussi envoyée à Google en JSON-LD), réalisations avant/après,
choix du formulaire de devis.

- **Photos avant / après** : déposez-les dans `public/realisations/` puis renseignez `before` / `after`
  (ex. `"/realisations/canape-avant.jpg"`) dans `realisations`.
- **SIRET** : renseignez `site.legal.siret` (page mentions légales).

## Couleurs
Palette « Luxe & Elegant » définie une seule fois en haut de `src/app/globals.css` (`--color-…`) :
Onyx `#000000`, Velvet `#222D52`, Champagne `#D2B68A`, Silk `#EEE5D9`, Marble `#E8E4E0`, Pearl `#FDFFFF`.
Changer une valeur met à jour tout le site. Classes Tailwind : `bg-onyx`, `bg-velvet`, `bg-champagne`,
`text-silk`, `border-marble/15`, `text-pearl`… Les boutons WhatsApp gardent le vert officiel `#25D366`.

## Formulaire de devis
Aucun serveur ni clé requis : la demande s'ouvre pré-remplie dans WhatsApp ou dans la messagerie e-mail
du client. Lien direct avec prestation présélectionnée : `/contact?service=canape`
(`interieur-complet`, `interieur-simple`, `canape`, `matelas`, `tapis`, `chaises`, `plusieurs`).

## Commandes
```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Déploiement Vercel
1. vercel.com → *Add New Project* → importer ce dépôt GitHub (framework détecté : Next.js, aucun réglage).
2. *Settings → Domains* : ajouter `mp-autoperfection.fr` (et `www`, redirigé vers le domaine principal).
3. Google Search Console : ajouter le domaine et soumettre `https://mp-autoperfection.fr/sitemap.xml`.

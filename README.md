# MP Auto Perfection — site vitrine

Site Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Lucide React — https://mp-autoperfection.fr

## Modifier un texte, un tarif, une ville
**Tout est dans `src/data/site.ts`** : coordonnées, formules auto (70 € / 110 € et leurs 10 lignes),
prestations mobilier, villes SEO, FAQ (aussi envoyée à Google en JSON-LD), réalisations avant/après,
choix du formulaire de devis.

- **Photos avant / après** : déposez-les dans `public/images/` puis renseignez `before` / `after`
  (ex. `"/images/canape-1-avant.jpg"`) dans `realisations`. Format conseillé : portrait 3:4, même cadrage avant et après.
- **SIRET** : renseignez `site.legal.siret` (page mentions légales).

## Couleurs
Palette « Luxe & Elegant » définie une seule fois en haut de `src/app/globals.css` (`--color-…`) :
Onyx `#000000`, Velvet `#222D52`, Champagne `#D2B68A`, Silk `#EEE5D9`, Marble `#E8E4E0`, Pearl `#FDFFFF`.
Changer une valeur met à jour tout le site. Classes Tailwind : `bg-onyx`, `bg-velvet`, `bg-champagne`,
`text-silk`, `border-marble/15`, `text-pearl`… Les boutons WhatsApp gardent le vert officiel `#25D366`.

## Formulaire de devis → e-mail automatique (Resend)
Chaque demande envoyée depuis `/contact` arrive par e-mail sur `mp.autoperfection74@gmail.com`, en HTML avec
toutes les informations saisies. Si le client a laissé son e-mail, il suffit de cliquer sur « Répondre ».
Service utilisé : **[Resend](https://resend.com)** (offre gratuite : 3 000 e-mails/mois), appelé par la route
`src/app/api/contact/route.ts`. Anti-spam : champ piège invisible (honeypot), validation serveur de tous les
champs, refus des envois venant d'un autre site.

### Mise en place (une seule fois, ~5 min)
1. Créez un compte sur https://resend.com **avec l'adresse `mp.autoperfection74@gmail.com`**.
2. Resend → **API Keys** → *Create API Key* (permission « Sending access ») → copiez la clé `re_…`.
3. Vercel → votre projet → **Settings → Environment Variables**, ajoutez (environnements Production, Preview et Development) :

| Variable | Valeur | Obligatoire |
| --- | --- | --- |
| `RESEND_API_KEY` | la clé `re_…` copiée à l'étape 2 | oui |
| `CONTACT_EMAIL` | `mp.autoperfection74@gmail.com` | non (c'est la valeur par défaut) |
| `RESEND_FROM` | `MP Auto Perfection <onboarding@resend.dev>` | non (c'est la valeur par défaut) |

4. Vercel → **Deployments** → *Redeploy* le dernier déploiement (les variables ne s'appliquent qu'aux nouveaux déploiements).
5. Testez le formulaire sur le site : l'e-mail arrive en quelques secondes (pensez à vérifier les spams la première fois).

> **Important** : tant que votre domaine n'est pas vérifié dans Resend, l'expéditeur `onboarding@resend.dev`
> ne peut écrire **qu'à l'adresse du compte Resend** — d'où l'étape 1. Pour un expéditeur à votre nom
> (ex. `devis@mp-autoperfection.fr`), ajoutez le domaine dans Resend → **Domains**, copiez les enregistrements
> DNS indiqués chez votre registraire, puis changez `RESEND_FROM`.

Pour tester en local : copiez `.env.example` en `.env.local` et renseignez votre clé (ce fichier n'est jamais envoyé sur GitHub).
Sans clé, le formulaire affiche un message d'erreur avec vos liens téléphone et WhatsApp.

Lien direct avec prestation présélectionnée : `/contact?service=canape`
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

## Avis clients Google

Les avis s'affichent sur l'accueil à partir de **3 avis réels**, copiés mot pour mot depuis la fiche Google.
Ajoutez-les dans `src/data/site.ts`, tableau `avisClients` (section 10) :

```ts
{ author: "Prénom N.", rating: 5, date: "Novembre 2025", text: "Texte exact de l'avis" },
```

Mettez aussi à jour `avisSummary` (note et nombre d'avis). En dessous de 3 avis, seul le bouton « Consulter mes avis clients sur Google » est affiché. N'ajoutez jamais d'avis inventé.

## Prix, durées et mentions légales

Tous les prix (formules auto et prix de départ textile), les durées (2h30, séchage 2 à 6 h), le matériel et les
informations légales (SIREN, SIRET, TVA, médiateur) sont centralisés dans `src/data/site.ts`.


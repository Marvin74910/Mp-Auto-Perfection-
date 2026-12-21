/**
 * ============================================================================
 *  MP AUTO PERFECTION — FICHIER DE DONNÉES CENTRAL
 * ============================================================================
 *  Tous les textes, tarifs, coordonnées, villes et prestations du site sont ici.
 *  Modifiez une valeur, enregistrez, poussez sur GitHub : Vercel redéploie seul.
 *
 *  Sommaire :
 *   1. Coordonnées & identité .......... `site`
 *   2. Points forts / réassurance ...... `strengths`
 *   3. Formules intérieur auto ......... `autoFeatures` + `autoFormulas`
 *   4. Prestations mobilier (devis) .... `furnitureServices`
 *   5. Zones & villes (SEO local) ...... `zones`
 *   6. FAQ ............................. `faq`
 *   7. Réalisations avant / après ...... `realisations`
 *   8. Formulaire de devis ............. `quoteServices`
 *   9. Navigation / pages .............. `navigation`
 *  10. Avis clients Google ............. `avisClients`
 * ============================================================================
 */

/* -------------------------------------------------------------------------- */
/* 1. COORDONNÉES & IDENTITÉ                                                  */
/* -------------------------------------------------------------------------- */

export const site = {
  name: "MP Auto Perfection",
  url: "https://mp-autoperfection.fr",
  /** Téléphone affiché */
  phoneDisplay: "06 43 40 02 12",
  /** Téléphone au format international (liens tel:, Schema.org) */
  phoneIntl: "+33643400212",
  /** Numéro WhatsApp sans le « + » (lien wa.me) */
  whatsapp: "33643400212",
  email: "mp.autoperfection74@gmail.com",
  /** Commune de base pour le rayon d'intervention */
  baseCity: "Saint-Germain-sur-Rhône",
  basePostalCode: "74910",
  baseRegion: "Haute-Savoie",
  /** Coordonnées GPS approximatives de la commune de base (Schema.org) */
  geo: { latitude: 46.0735, longitude: 5.8154 },
  radiusKm: 50,
  tagline: "Nettoyage intérieur auto & textile à domicile",
  shortDescription:
    "Nettoyage professionnel à domicile de l'intérieur des véhicules et de l'ameublement textile (canapés, fauteuils, matelas, tapis, chaises) dans un rayon de 50 km autour de Saint-Germain-sur-Rhône : Haute-Savoie, Ain et Savoie.",
  /** Horaires de joignabilité et délai de réponse (affichés partout sur le site) */
  hours: "Du lundi au samedi, de 8h à 20h (fermé le dimanche)",
  /** Horaires au format Schema.org (JSON-LD LocalBusiness) */
  openingHours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:00", closes: "20:00", short: "Mo-Sa 08:00-20:00" },
  responseTime: "réponse sous 2 h (lundi au samedi, 8h–20h)",
  /** Fiche Google Business (avis clients, Schema.org sameAs) */
  googleBusinessUrl: "https://share.google/3wOzDGOK4WhDazoQW",
  /** Date de création de l'entreprise */
  founded: { iso: "2025-08-01", label: "1er août 2025" },
  /** Déplacement inclus dans le rayon d'intervention */
  travelIncluded: "déplacement inclus",
  /** Date de dernière mise à jour du contenu (utilisée par le sitemap) */
  lastUpdated: "2026-12-21",
  /** Année affichée dans le pied de page */
  copyrightYear: 2026,
  /** Mentions légales (page /mentions-legales, en noindex) */
  legal: {
    owner: "MP Auto Perfection - Marvin Pretotto",
    ownerName: "Marvin Pretotto",
    status: "entrepreneur individuel (EI)",
    /** Adresse complète : affichée uniquement dans les mentions légales */
    street: "550 route des prés de Roget",
    siren: "989 685 102",
    siret: "989 685 102 00018",
    vat: "TVA non applicable, art. 293 B du CGI", // [À CONFIRMER]
    /** Médiateur de la consommation : nom + site web. Vide = bloc masqué. */
    mediator: "", // [À COMPLÉTER]
    host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
  },
} as const;

/** Matériel et produits professionnels utilisés (noms affichés sur tout le site) */
export const equipment = {
  extractor: "Kärcher Puzzi 8/1",
  tornador: "pistolet pneumatique Tornador",
  steam: "nettoyeur vapeur",
  ozone: "générateur d'ozone",
  products: "produits Koch Chemie",
} as const;

/** Durées affichées pour les formules auto et le textile */
export const timings = {
  autoDuration: "environ 2h30",
  autoDurationNote: "variable selon l'état du véhicule",
  drying: "2 à 6 h",
  dryingNote: "selon la saison : plus rapide par temps chaud et sec en été, plus long en hiver ou par temps froid",
} as const;

export const links = {
  tel: `tel:${site.phoneIntl}`,
  mail: `mailto:${site.email}`,
  whatsapp: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Bonjour MP Auto Perfection, je souhaite un devis pour : ",
  )}`,
};

/* -------------------------------------------------------------------------- */
/* 2. POINTS FORTS / RÉASSURANCE                                              */
/* -------------------------------------------------------------------------- */

export type StrengthIcon = "sparkles" | "shield" | "home" | "wind";

export const strengths: { icon: StrengthIcon; title: string; text: string }[] = [
  {
    icon: "sparkles",
    title: "Matériel & produits pro",
    text: "Injecteur-extracteur Kärcher Puzzi 8/1, pistolet Tornador, nettoyeur vapeur, générateur d'ozone et produits Koch Chemie.",
  },
  {
    icon: "shield",
    title: "Satisfait ou re-traité gratuitement",
    text: "Un détail ne vous convient pas ? Je reviens le reprendre, sans frais.",
  },
  {
    icon: "home",
    title: "Directement chez vous",
    text: "J'interviens à votre domicile ou sur votre lieu de travail, déplacement inclus : pas besoin de déposer votre voiture au garage.",
  },
  {
    icon: "wind",
    title: "Réponse sous 2 h",
    text: "Je réponds sous 2 h, du lundi au samedi de 8h à 20h. Intervention auto d'environ 2h30, résultat visible dès la fin.",
  },
];

/* -------------------------------------------------------------------------- */
/* 3. FORMULES INTÉRIEUR AUTOMOBILE                                           */
/* -------------------------------------------------------------------------- */
/*  Les 10 lignes ci-dessous s'affichent dans LES DEUX cartes, dans cet ordre. */
/*  Chaque formule liste les `id` qu'elle inclut : les autres apparaissent      */
/*  grisées et barrées pour montrer ce que le client rate.                     */

export const autoFeatures = [
  { id: "aspi-moquette", label: "Aspiration moquette" },
  { id: "plastiques", label: "Nettoyage des plastiques" },
  { id: "aspi-sieges", label: "Aspiration siège" },
  { id: "aspi-tapis", label: "Aspiration tapis" },
  { id: "injecteur-sieges", label: "Nettoyage des sièges en tissu à l'injecteur extracteur" },
  { id: "injecteur-tapis", label: "Nettoyage des tapis à l'injecteur extracteur" },
  { id: "vitres", label: "Nettoyage des vitres" },
  { id: "cuir-alcantara", label: "Nettoyage des sièges en cuir et alcantara" },
  { id: "vapeur", label: "Nettoyage vapeur pour sièges, moquette et tapis" },
  { id: "ozone", label: "Désinfection à l'ozone si besoin" },
] as const;

export type AutoFeatureId = (typeof autoFeatures)[number]["id"];

export type AutoFormula = {
  id: "interieur-simple" | "interieur-complet";
  name: string;
  price: number;
  /** Texte court sous le prix */
  subtitle: string;
  /** Carte mise en avant (badge + bordure rouge + bouton principal) */
  highlighted: boolean;
  badge?: string;
  includes: AutoFeatureId[];
  cta: string;
};

export const autoFormulas: AutoFormula[] = [
  {
    id: "interieur-simple",
    name: "Intérieur Simple",
    price: 70,
    subtitle: "L'entretien de base : aspiration & plastiques.",
    highlighted: false,
    includes: ["aspi-moquette", "plastiques", "aspi-sieges", "aspi-tapis"],
    cta: "Choisir l'Intérieur Simple",
  },
  {
    id: "interieur-complet",
    name: "Intérieur Complet",
    price: 110,
    subtitle: "Le nettoyage en profondeur : sièges, tapis, vapeur, vitres et odeurs.",
    highlighted: true,
    badge: "Le plus choisi",
    includes: [
      "aspi-moquette",
      "plastiques",
      "aspi-sieges",
      "aspi-tapis",
      "injecteur-sieges",
      "injecteur-tapis",
      "vitres",
      "cuir-alcantara",
      "vapeur",
      "ozone",
    ],
    cta: "Réserver un créneau (devis gratuit)",
  },
];

/** Petit argument affiché sous les formules pour pousser vers la 110 € */
export const autoUpsell =
  "Pour 40 € de plus, l'Intérieur Complet ajoute 6 prestations professionnelles : injection-extraction, vapeur, cuir & alcantara, vitres et ozone.";

/* -------------------------------------------------------------------------- */
/* 4. PRESTATIONS MOBILIER & AMEUBLEMENT TEXTILE — PRIX DE DÉPART              */
/* -------------------------------------------------------------------------- */

export type FurnitureIcon = "sofa" | "bed" | "rug" | "chair";

export type FurnitureService = {
  id: "canape" | "matelas" | "tapis" | "chaises";
  icon: FurnitureIcon;
  name: string;
  /** Titre SEO (h3) */
  title: string;
  description: string;
  benefits: string[];
  /** Prix de départ affiché sur la carte (ex. « dès 45 € ») */
  priceLabel: string;
  /** Ce qui fait varier le prix exact */
  priceFactors: string;
};

/**
 * Prix de départ textile — déplacement inclus dans le rayon de 50 km.
 * Affichés à l'identique sur /prestations-mobilier, /contact, la FAQ et la page canapé.
 */
export const furniturePrices: { id: string; label: string; price: number; unit?: string }[] = [
  { id: "canape", label: "Canapé 2–3 places", price: 45 },
  { id: "canape-angle", label: "Canapé d'angle", price: 75 },
  { id: "matelas", label: "Matelas 2 places", price: 45 },
  { id: "tapis", label: "Tapis", price: 35 },
  { id: "chaises", label: "Lot de chaises", price: 14, unit: "les 2 chaises" },
];

export const furniturePriceNotes = {
  travel: "Déplacement inclus dans un rayon de 50 km autour de Saint-Germain-sur-Rhône.",
  drying: "Séchage des canapés, matelas et tapis : 2 à 6 h au toucher selon la saison (plus long en hiver ou par temps froid, plus rapide en été).",
  cta: "Envoyez 2 photos sur WhatsApp : je confirme le prix exact avant de venir.",
};

export const furnitureServices: FurnitureService[] = [
  {
    id: "canape",
    icon: "sofa",
    name: "Canapés & fauteuils",
    title: "Nettoyage de canapé et fauteuil en tissu à domicile",
    description:
      "Injection-extraction en profondeur des canapés et fauteuils en tissu, microfibre, velours… pour retrouver une assise propre et fraîche.",
    benefits: ["Taches & auréoles", "Odeurs", "Poussière & acariens", "Ravivage des couleurs"],
    priceLabel: "dès 45 €",
    priceFactors: "Canapé 2–3 places dès 45 €, canapé d'angle dès 75 €. Le prix exact dépend du nombre de places, du tissu et de l'état.",
  },
  {
    id: "matelas",
    icon: "bed",
    name: "Matelas",
    title: "Nettoyage et désinfection de matelas",
    description:
      "Nettoyage en profondeur à la vapeur et par injection-extraction pour assainir le textile et retrouver un couchage frais.",
    benefits: ["Poussière & acariens", "Taches de transpiration", "Odeurs", "Nettoyage vapeur"],
    priceLabel: "dès 45 €",
    priceFactors: "Matelas 2 places dès 45 €. Le prix exact dépend de la taille, du nombre de faces et de l'état.",
  },
  {
    id: "tapis",
    icon: "rug",
    name: "Tapis & moquettes",
    title: "Nettoyage de tapis et moquette à domicile",
    description:
      "Remise à neuf des fibres et élimination des saletés incrustées, des taches et des odeurs, directement chez vous.",
    benefits: ["Saletés incrustées", "Taches", "Fibres ravivées", "Odeurs d'animaux"],
    priceLabel: "dès 35 €",
    priceFactors: "Tapis dès 35 €. Le prix exact dépend de la surface, du type de fibre et de l'encrassement.",
  },
  {
    id: "chaises",
    icon: "chair",
    name: "Chaises en tissu",
    title: "Nettoyage de chaises en tissu — particuliers & professionnels",
    description:
      "Idéal pour les salles à manger, restaurants, bureaux et salles d'attente : des assises propres et sans taches.",
    benefits: ["Particuliers", "Restaurants & bureaux", "Taches alimentaires", "Assises ravivées"],
    priceLabel: "dès 14 € les 2",
    priceFactors: "Lot de 2 chaises dès 14 €. Le prix exact dépend du nombre de chaises, du tissu et de l'état.",
  },
];

/* -------------------------------------------------------------------------- */
/* 5. ZONES D'INTERVENTION & VILLES (SEO LOCAL)                               */
/* -------------------------------------------------------------------------- */

export type Zone = {
  id: "haute-savoie" | "ain" | "savoie";
  department: string;
  code: string;
  intro: string;
  /** Villes principales : chacune a un petit paragraphe sur /zones-intervention */
  mainCities: { name: string; postalCode: string; text: string }[];
  /** Autres communes desservies (liste simple) */
  otherCities: string[];
};

export const zones: Zone[] = [
  {
    id: "haute-savoie",
    department: "Haute-Savoie",
    code: "74",
    intro:
      "Basé à Saint-Germain-sur-Rhône (74910), j'interviens dans tout l'ouest de la Haute-Savoie, du Genevois à l'Albanais et au bassin annécien.",
    mainCities: [
      {
        name: "Saint-Germain-sur-Rhône",
        postalCode: "74910",
        text: "Ma commune de base, au bord du Rhône. J'interviens aussi dans les villages voisins (Franclens, Challonges, Usinens, Éloise) pour votre voiture comme pour votre canapé.",
      },
      {
        name: "Seyssel",
        postalCode: "74910",
        text: "Juste au sud de ma base, en suivant le Rhône. Je couvre Seyssel côté Haute-Savoie ainsi que Corbonod et Seyssel côté Ain.",
      },
      {
        name: "Frangy",
        postalCode: "74270",
        text: "À l'est de ma base, dans le Val des Usses. Secteur desservi : Frangy, Clermont, Chaumont, Musièges et Contamine-Sarzin.",
      },
      {
        name: "Rumilly",
        postalCode: "74150",
        text: "Au sud-est, au cœur de l'Albanais. J'interviens à Rumilly et autour : Vallières-sur-Fier, Sales, Marcellaz-Albanais, Hauteville-sur-Fier.",
      },
      {
        name: "Annecy",
        postalCode: "74000",
        text: "Au sud-est de ma base, le bassin annécien : Annecy, Seynod, Cran-Gevrier, Meythet, Épagny Metz-Tessy et Poisy. Canapés, matelas, tapis et voitures nettoyés chez vous.",
      },
      {
        name: "Saint-Julien-en-Genevois",
        postalCode: "74160",
        text: "Au nord-est, dans le Genevois haut-savoyard : Saint-Julien, Viry, Valleiry, Archamps. Pratique pour les frontaliers : votre voiture est nettoyée sur votre parking.",
      },
      {
        name: "Annemasse",
        postalCode: "74100",
        text: "Au nord-est, en limite de rayon : Annemasse et son agglomération (Ambilly, Gaillard, Ville-la-Grand). Voiture et textiles nettoyés à domicile.",
      },
    ],
    otherCities: [
      "Vulbens",
      "Valleiry",
      "Viry",
      "Chêne-en-Semine",
      "Clarafond-Arcine",
      "Éloise",
      "Vanzy",
      "Musièges",
      "Chilly",
      "Sallenôves",
      "Sillingy",
      "La Balme-de-Sillingy",
      "Épagny Metz-Tessy",
      "Poisy",
      "Cruseilles",
      "Alby-sur-Chéran",
      "Vallières-sur-Fier",
      "Collonges-sous-Salève",
    ],
  },
  {
    id: "ain",
    department: "Ain",
    code: "01",
    intro:
      "De l'autre côté du Rhône, je couvre le Pays de Gex, le Bugey et le bassin de Valserhône.",
    mainCities: [
      {
        name: "Valserhône (Bellegarde-sur-Valserine)",
        postalCode: "01200",
        text: "Juste au nord, de l'autre côté du Rhône : Bellegarde-sur-Valserine, Châtillon-en-Michaille, Lancrans et Injoux-Génissiat.",
      },
      {
        name: "Gex",
        postalCode: "01170",
        text: "Au nord-est, au pied du Jura : Gex et le Pays de Gex (Cessy, Ségny, Thoiry, Saint-Genis-Pouilly), en limite de rayon.",
      },
      {
        name: "Culoz",
        postalCode: "01350",
        text: "Au sud, sur la rive droite du Rhône, entre Bugey et Valromey : Culoz, Béon, Talissieu et Vongnes.",
      },
      {
        name: "Belley",
        postalCode: "01300",
        text: "Plus au sud, dans le Bas-Bugey : Belley, Brens, Virignin et Chazey-Bons.",
      },
    ],
    otherCities: [
      "Saint-Genis-Pouilly",
      "Thoiry",
      "Collonges",
      "Péron",
      "Farges",
      "Injoux-Génissiat",
      "Surjoux-Lhopital",
      "Champfromier",
      "Nantua",
      "Hauteville-Lompnes",
      "Artemare",
      "Virieu-le-Grand",
      "Seyssel (01)",
    ],
  },
  {
    id: "savoie",
    department: "Savoie",
    code: "73",
    intro:
      "Au sud, j'interviens autour du lac du Bourget, de Chautagne jusqu'à Aix-les-Bains.",
    mainCities: [
      {
        name: "Aix-les-Bains",
        postalCode: "73100",
        text: "Au sud, au bord du lac du Bourget : Aix-les-Bains, Grésy-sur-Aix, Tresserve et Brison-Saint-Innocent, en passant par la Chautagne (Chindrieux, Ruffieux).",
      },
    ],
    otherCities: [
      "Ruffieux",
      "Chindrieux",
      "Serrières-en-Chautagne",
      "Chanaz",
      "Entrelacs (Albens)",
      "Grésy-sur-Aix",
      "Brison-Saint-Innocent",
      "Yenne",
    ],
  },
];

/** Liste plate des villes principales (balises SEO, Schema.org, pied de page) */
export const mainCityNames = zones.flatMap((z) => z.mainCities.map((c) => c.name));

/* -------------------------------------------------------------------------- */
/* 6. FAQ (affichée sur le site ET envoyée à Google en JSON-LD FAQPage)       */
/* -------------------------------------------------------------------------- */

export const faq: { question: string; answer: string }[] = [
  {
    question: "Combien de temps faut-il pour qu'un canapé sèche après un nettoyage ?",
    answer:
      "Grâce à l'injection-extraction, l'eau est aspirée en profondeur : un canapé, un matelas ou un tapis est sec au toucher en 2 à 6 h selon la saison (plus rapide par temps chaud et sec en été, plus long en hiver ou par temps froid). Aérez la pièce et attendez le séchage complet avant de vous asseoir. Même délai pour les sièges de voiture lavés à l'injecteur-extracteur.",
  },
  {
    question: "Avez-vous besoin d'eau ou d'électricité à mon domicile ?",
    answer:
      "Une simple prise électrique standard (220 V) à proximité suffit, ainsi qu'un accès à un point d'eau. Pour les véhicules, il suffit que la voiture soit garée près de votre domicile ou de votre lieu de travail. J'apporte tout le reste : machines, produits et accessoires.",
  },
  {
    question: "Pouvez-vous supprimer les odeurs de tabac ou d'animaux grâce à l'ozone ?",
    answer:
      "Dans la plupart des cas, oui. Je commence par un nettoyage en profondeur qui retire la source des odeurs (fibres, poils, résidus), puis le traitement à l'ozone aide à neutraliser les odeurs tenaces de tabac, d'animaux ou d'humidité. Il est inclus si besoin dans la formule Intérieur Complet à 110 €.",
  },
  {
    question: "Dans quelles zones intervenez-vous ?",
    answer:
      "J'interviens à domicile dans un rayon de 50 km autour de Saint-Germain-sur-Rhône (74910) : Haute-Savoie (Seyssel, Frangy, Clermont, Rumilly, Annecy, Saint-Julien-en-Genevois, Annemasse), Ain (Valserhône / Bellegarde-sur-Valserine, Gex, Culoz, Belley) et Savoie (Aix-les-Bains et la Chautagne).",
  },
  {
    question: "Quelle est la différence entre l'Intérieur Simple et l'Intérieur Complet ?",
    answer:
      "L'Intérieur Simple (70 €) comprend l'aspiration et le nettoyage des plastiques. L'Intérieur Complet (110 €) ajoute le nettoyage des sièges et tapis à l'injecteur-extracteur, les vitres, le cuir et l'alcantara, le nettoyage vapeur et la désinfection à l'ozone si besoin : c'est la formule adaptée aux taches et aux odeurs. Comptez environ 2h30 d'intervention selon l'état du véhicule, déplacement inclus.",
  },
  {
    question: "Combien coûte le nettoyage d'un canapé, d'un matelas ou d'un tapis ?",
    answer:
      "Prix de départ, déplacement inclus dans un rayon de 50 km : canapé 2–3 places dès 45 €, canapé d'angle dès 75 €, matelas 2 places dès 45 €, tapis dès 35 €, lot de 2 chaises dès 14 €. Le prix exact dépend des dimensions, du tissu et de l'état : envoyez 2 photos sur WhatsApp ou via le formulaire, et je vous confirme le prix exact avant de venir (réponse sous 2 h, du lundi au samedi de 8h à 20h).",
  },
  {
    question: "Que se passe-t-il si je ne suis pas satisfait du résultat ?",
    answer:
      "Toutes mes prestations sont couvertes par la garantie « Satisfait ou re-traité gratuitement » : si un point ne vous convient pas, je reviens le reprendre sans frais.",
  },
];

/* -------------------------------------------------------------------------- */
/* 7. RÉALISATIONS AVANT / APRÈS                                              */
/* -------------------------------------------------------------------------- */
/*  Déposez vos photos dans /public/images/ puis renseignez `before` et        */
/*  `after` (ex. "/images/canape-1-avant.jpg"). Tant qu'une photo est vide, */
/*  un emplacement propre « Photo à venir » s'affiche à la place.              */

export type Realisation = {
  category: "auto" | "mobilier";
  /** Titre unique de la fiche (h3) */
  title: string;
  /** Commune de l'intervention, ex. "Franclens (74910)" (vide si non communiquée) */
  city: string;
  /** Formule et tarif réellement facturés */
  formula: string;
  /** Ce qui a été fait */
  description: string;
  /** Lignes courtes : durée, séchage… */
  details: string[];
  /** Mention de transparence affichée sous les photos */
  note?: string;
  /** Texte alternatif : « avant/après » est remplacé par « avant » ou « après » selon la photo */
  alt: string;
  links: { href: string; label: string }[];
  before?: string;
  after?: string;
};

const autoDetails = ["Durée : environ 2h30 (selon l'état)", "Séchage : 2 à 6 h selon la saison"];
const autoLink = [{ href: "/prestations-automobile", label: "Voir les formules auto" }];

export const realisations: Realisation[] = [
  {
    category: "auto",
    title: "DS7 à Franclens : Intérieur Complet",
    city: "Franclens (74910)",
    formula: "Intérieur Complet — 110 € (déplacement inclus)",
    description:
      "Nettoyage complet de l'habitacle à domicile : aspiration, plastiques, vapeur, injection-extraction selon les surfaces, produits Koch Chemie.",
    details: autoDetails,
    alt: "Intérieur DS7 avant/après nettoyage à domicile, Franclens (74910)",
    links: autoLink,
    before: "/images/voiture-1-avant.jpg",
    after: "/images/voiture-1-apres.jpg",
  },
  {
    category: "auto",
    title: "Fiat Panda à Valserhône : Intérieur Complet",
    city: "Valserhône (01200)",
    formula: "Intérieur Complet — 110 € (déplacement inclus)",
    description:
      "Remise en état complète de l'habitacle à domicile : Tornador, vapeur, injection-extraction, finitions et vitres.",
    details: autoDetails,
    alt: "Intérieur Fiat Panda avant/après nettoyage à domicile, Valserhône (01200)",
    links: autoLink,
    before: "/images/voiture-2-avant.jpg",
    after: "/images/voiture-2-apres.jpg",
  },
  {
    category: "auto",
    title: "Audi A4 à Chindrieux : Intérieur Complet",
    city: "Chindrieux (73310)",
    formula: "Intérieur Complet — 110 € (déplacement inclus)",
    description:
      "Nettoyage complet de l'habitacle en Savoie, à domicile : sièges, moquettes, plastiques et vitres avec les produits Koch Chemie.",
    details: autoDetails,
    alt: "Intérieur Audi A4 avant/après nettoyage à domicile, Chindrieux (73310)",
    links: autoLink,
    before: "/images/voiture-3-avant.jpg",
    after: "/images/voiture-3-apres.jpg",
  },
  {
    category: "auto",
    title: "Dacia Duster à Clermont : Intérieur Complet",
    city: "Clermont (74270)",
    formula: "Intérieur Complet — 110 € (déplacement inclus)",
    description: "Nettoyage intérieur complet à domicile : habitacle, sièges, sols et finitions.",
    details: autoDetails,
    alt: "Intérieur Dacia Duster avant/après nettoyage à domicile, Clermont (74270)",
    links: autoLink,
    before: "/images/voiture-4-avant.jpg",
    after: "/images/voiture-4-apres.jpg",
  },
  {
    category: "mobilier",
    title: "Canapé d'angle 5/6 places : nettoyage par injection-extraction",
    city: "",
    formula: "Tarif de cette intervention : 95 € (déplacement inclus)",
    description: "Nettoyage du canapé d'angle par injection-extraction, directement à domicile.",
    details: ["Séchage : 2 à 6 h au toucher selon la saison"],
    note: "Photos brutes non retouchées, prises sous le même angle exact avant et après l'intervention.",
    alt: "Canapé d'angle 5/6 places avant/après nettoyage par injection-extraction à domicile",
    links: [
      { href: "/nettoyage-canape-a-domicile", label: "Nettoyage de canapé à domicile" },
      { href: "/prestations-mobilier#canape", label: "Tarifs canapé" },
    ],
    before: "/images/canape-avant.jpg",
    after: "/images/canape-apres.jpg",
  },
];

/* -------------------------------------------------------------------------- */
/* 8. FORMULAIRE DE DEVIS                                                     */
/* -------------------------------------------------------------------------- */
/*  `id` = valeur utilisée dans l'URL : /contact?service=canape                */

export type QuoteServiceId =
  | "interieur-complet"
  | "interieur-simple"
  | "canape"
  | "matelas"
  | "tapis"
  | "chaises"
  | "plusieurs";

export const quoteServices: {
  id: QuoteServiceId;
  label: string;
  hint: string;
  kind: "auto" | "mobilier" | "multiple";
  featured?: boolean;
}[] = [
  { id: "interieur-complet", label: "Intérieur Complet", hint: "110 € — 10 prestations incluses", kind: "auto", featured: true },
  { id: "interieur-simple", label: "Intérieur Simple", hint: "70 €", kind: "auto" },
  { id: "canape", label: "Canapé / Fauteuil", hint: "Dès 45 € (2–3 places) · angle dès 75 €", kind: "mobilier" },
  { id: "matelas", label: "Matelas", hint: "Dès 45 € (2 places)", kind: "mobilier" },
  { id: "tapis", label: "Tapis / Moquette", hint: "Dès 35 €", kind: "mobilier" },
  { id: "chaises", label: "Chaises en tissu", hint: "Dès 14 € les 2 chaises", kind: "mobilier" },
  { id: "plusieurs", label: "Plusieurs prestations", hint: "Auto + mobilier…", kind: "multiple" },
];

/* -------------------------------------------------------------------------- */
/* 9. NAVIGATION                                                              */
/* -------------------------------------------------------------------------- */

export const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/prestations-automobile", label: "Intérieur auto" },
  { href: "/prestations-mobilier", label: "Canapés & mobilier" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/zones-intervention", label: "Zones" },
  { href: "/contact", label: "Contact" },
] as const;

/* -------------------------------------------------------------------------- */
/* 10. AVIS CLIENTS GOOGLE                                                    */
/* -------------------------------------------------------------------------- */
/*  Avis RÉELS copiés mot pour mot depuis la fiche Google (orthographe          */
/*  d'origine conservée). Les cartes ne s'affichent qu'à partir de 3 avis.     */
/*  N'inventez jamais d'avis. Pas de balisage AggregateRating.                  */

export type AvisClient = { text: string; author: string; rating: number; date: string };

/** Note affichée sous le titre du bloc : à mettre à jour quand de nouveaux avis arrivent. */
export const avisSummary = "Note de 5,0/5 sur Google (4 avis)";

export const avisClients: AvisClient[] = [
  {
    author: "André B.",
    rating: 5,
    date: "Novembre 2026",
    text: "Très content ! Personne sérieuse ,Travail parfait, Marvin est très arrangeant et ponctuel. Rien à redire. Je recommande vivement !",
  },
  {
    author: "Mary",
    rating: 5,
    date: "Novembre 2025",
    text: "Prestation au top du top! Travail excellent, propreté et sérieux irréprochable. La voiture de ma fille était dans un état pitoyable, Marvin l a transformée, merci!!",
  },
  {
    author: "Cindy M.",
    rating: 5,
    date: "Février 2026",
    // TODO : extrait tronqué à l'origine. Coller ici la suite exacte de l'avis depuis la fiche Google (ne rien inventer).
    text: "Très satisfaite du travail de Marvin. Sérieux et professionnel !",
  },
  // TODO : 4e avis à ajouter plus tard (Romain Bret), texte exact copié depuis la fiche Google :
  // { author: "Romain B.", rating: 5, date: "Mois Année", text: "…" },
];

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
  /** Date de dernière mise à jour du contenu (utilisée par le sitemap) */
  lastUpdated: "2026-12-17",
  /** Année affichée dans le pied de page */
  copyrightYear: 2026,
  /** Mentions légales — à compléter */
  legal: {
    owner: "MP Auto Perfection",
    status: "Entreprise individuelle",
    siret: "", // ← renseignez votre SIRET ici (ex. "123 456 789 00012")
    host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
  },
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
    text: "Injecteur-extracteur Kärcher Puzzi, nettoyeur vapeur, générateur d'ozone et produits Koch Chemie.",
  },
  {
    icon: "shield",
    title: "Satisfait ou re-traité gratuitement",
    text: "Un détail ne vous convient pas ? Je reviens le reprendre, sans frais.",
  },
  {
    icon: "home",
    title: "Directement chez vous",
    text: "J'interviens à votre domicile ou sur votre lieu de travail : aucune immobilisation du véhicule.",
  },
  {
    icon: "wind",
    title: "Rapide & soigné",
    text: "Un travail minutieux, des délais courts et un résultat visible dès la fin de l'intervention.",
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
    subtitle: "La remise à neuf en profondeur : taches, odeurs, bactéries.",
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
    cta: "Réserver l'Intérieur Complet",
  },
];

/** Petit argument affiché sous les formules pour pousser vers la 110 € */
export const autoUpsell =
  "Pour 40 € de plus, l'Intérieur Complet ajoute 6 prestations professionnelles : injection-extraction, vapeur, cuir & alcantara, vitres et ozone.";

/* -------------------------------------------------------------------------- */
/* 4. PRESTATIONS MOBILIER & AMEUBLEMENT TEXTILE — SUR DEVIS UNIQUEMENT       */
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
  /** Ce qui fait varier le prix du devis */
  priceFactors: string;
};

export const furnitureQuoteNotice =
  "Tarif uniquement sur devis gratuit : le prix dépend des dimensions, du nombre de places ou d'unités, du type de tissu et du degré d'encrassement.";

export const furnitureServices: FurnitureService[] = [
  {
    id: "canape",
    icon: "sofa",
    name: "Canapés & fauteuils",
    title: "Nettoyage de canapé et fauteuil en tissu à domicile",
    description:
      "Injection-extraction en profondeur des canapés et fauteuils en tissu, microfibre, velours… pour retrouver un assise propre, saine et fraîche.",
    benefits: ["Taches & auréoles", "Odeurs", "Acariens & allergènes", "Ravivage des couleurs"],
    priceFactors: "Selon le nombre de places, les dimensions, le tissu et l'état.",
  },
  {
    id: "matelas",
    icon: "bed",
    name: "Matelas",
    title: "Nettoyage et désinfection de matelas",
    description:
      "Nettoyage en profondeur et désinfection à la vapeur et par injection-extraction pour un couchage véritablement sain.",
    benefits: ["Acariens", "Taches de transpiration", "Odeurs", "Désinfection vapeur"],
    priceFactors: "Selon la taille (1 ou 2 places), le nombre de faces et l'état.",
  },
  {
    id: "tapis",
    icon: "rug",
    name: "Tapis & moquettes",
    title: "Nettoyage de tapis et moquette à domicile",
    description:
      "Remise à neuf des fibres et élimination des saletés incrustées, des taches et des odeurs, directement chez vous.",
    benefits: ["Saletés incrustées", "Taches", "Fibres ravivées", "Odeurs d'animaux"],
    priceFactors: "Selon la surface (m²), le type de fibre et l'encrassement.",
  },
  {
    id: "chaises",
    icon: "chair",
    name: "Chaises en tissu",
    title: "Nettoyage de chaises en tissu — particuliers & professionnels",
    description:
      "Idéal pour les salles à manger, restaurants, bureaux et salles d'attente : des assises propres et sans taches.",
    benefits: ["Particuliers", "Restaurants & bureaux", "Taches alimentaires", "Séchage rapide"],
    priceFactors: "Selon le nombre de chaises, le tissu et l'état.",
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
        text: "Ma commune de base : intervention rapide pour le nettoyage intérieur de votre voiture ou de votre canapé.",
      },
      {
        name: "Seyssel",
        postalCode: "74910",
        text: "À quelques minutes : nettoyage intérieur auto, canapés, matelas et tapis à domicile.",
      },
      {
        name: "Frangy",
        postalCode: "74270",
        text: "Nettoyage de l'intérieur de votre véhicule et de vos textiles d'ameublement sans vous déplacer.",
      },
      {
        name: "Rumilly",
        postalCode: "74150",
        text: "Intérieur auto complet, nettoyage de canapé et désinfection de matelas chez vous à Rumilly et dans l'Albanais.",
      },
      {
        name: "Annecy",
        postalCode: "74000",
        text: "Annecy, Seynod, Cran-Gevrier, Meythet : nettoyage de canapés, matelas, tapis et intérieurs de voiture à domicile.",
      },
      {
        name: "Saint-Julien-en-Genevois",
        postalCode: "74160",
        text: "Pour les frontaliers : votre voiture est nettoyée sur votre parking pendant que vous êtes au travail ou à la maison.",
      },
      {
        name: "Annemasse",
        postalCode: "74100",
        text: "Nettoyage intérieur auto et textile à domicile à Annemasse et dans l'agglomération.",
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
        text: "À deux pas de ma base : nettoyage intérieur auto, canapés, fauteuils et matelas à Bellegarde, Châtillon-en-Michaille et Lancrans.",
      },
      {
        name: "Gex",
        postalCode: "01170",
        text: "Intervention dans tout le Pays de Gex pour le nettoyage intérieur de véhicules et de textiles d'ameublement.",
      },
      {
        name: "Culoz",
        postalCode: "01350",
        text: "Nettoyage intérieur de votre voiture et de vos canapés, tapis et matelas sans vous déplacer.",
      },
      {
        name: "Belley",
        postalCode: "01300",
        text: "Remise à neuf de l'intérieur de votre véhicule et de vos textiles à domicile dans le Bas-Bugey.",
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
        text: "Nettoyage intérieur auto complet, canapés et matelas à domicile à Aix-les-Bains et alentours.",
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
      "Grâce à l'injection-extraction, l'eau est aspirée en profondeur : un canapé en tissu est généralement sec au toucher en 2 à 6 heures, selon le tissu, l'épaisseur des coussins et l'aération de la pièce. Je vous conseille d'ouvrir une fenêtre et d'attendre le séchage complet avant de vous asseoir.",
  },
  {
    question: "Avez-vous besoin d'eau ou d'électricité à mon domicile ?",
    answer:
      "Une simple prise électrique standard (220 V) à proximité suffit, ainsi qu'un accès à un point d'eau. Pour les véhicules, il suffit que la voiture soit garée près de votre domicile ou de votre lieu de travail. J'apporte tout le reste : machines, produits et accessoires.",
  },
  {
    question: "Pouvez-vous supprimer les odeurs de tabac ou d'animaux grâce à l'ozone ?",
    answer:
      "Oui. Après un nettoyage en profondeur qui retire la source des odeurs (fibres, poils, résidus), la désinfection à l'ozone neutralise les molécules odorantes de tabac, d'animaux ou d'humidité ainsi que les bactéries. Elle est incluse si besoin dans la formule Intérieur Complet à 110 €.",
  },
  {
    question: "Dans quelles zones intervenez-vous ?",
    answer:
      "J'interviens à domicile dans un rayon de 50 km autour de Saint-Germain-sur-Rhône (74910) : Haute-Savoie (Seyssel, Frangy, Rumilly, Annecy, Saint-Julien-en-Genevois, Annemasse), Ain (Valserhône / Bellegarde-sur-Valserine, Gex, Culoz, Belley) et Savoie (Aix-les-Bains et la Chautagne).",
  },
  {
    question: "Quelle est la différence entre l'Intérieur Simple et l'Intérieur Complet ?",
    answer:
      "L'Intérieur Simple (70 €) comprend l'aspiration et le nettoyage des plastiques. L'Intérieur Complet (110 €) ajoute le nettoyage des sièges et tapis à l'injecteur-extracteur, les vitres, le cuir et l'alcantara, le nettoyage vapeur et la désinfection à l'ozone si besoin : c'est la formule qui élimine vraiment les taches et les odeurs.",
  },
  {
    question: "Pourquoi le nettoyage de canapé ou de matelas est-il uniquement sur devis ?",
    answer:
      "Chaque meuble est différent : le prix dépend des dimensions, du nombre de places ou d'unités, du type de tissu et du degré d'encrassement. Envoyez-moi quelques photos via le formulaire ou WhatsApp et je vous réponds rapidement avec un devis gratuit et sans engagement.",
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
/*  Déposez vos photos dans /public/realisations/ puis renseignez `before` et  */
/*  `after` (ex. "/realisations/canape-avant.jpg"). Tant qu'une photo est vide, */
/*  un emplacement propre « Photo à venir » s'affiche à la place.              */

export type Realisation = {
  category: "auto" | "mobilier";
  title: string;
  /** Commune de l'intervention (laisser vide si non souhaité) */
  city: string;
  description: string;
  before?: string;
  after?: string;
};

export const realisations: Realisation[] = [
  {
    category: "auto",
    title: "Intérieur Complet — sièges tissu tachés",
    city: "", // ex. "Valserhône"
    description: "Injection-extraction des sièges et tapis, vapeur et ozone contre les odeurs.",
    before: "",
    after: "",
  },
  {
    category: "auto",
    title: "Intérieur Complet — poils d'animaux",
    city: "", // ex. "Valserhône"
    description: "Retrait des poils incrustés, nettoyage des moquettes et désodorisation à l'ozone.",
    before: "",
    after: "",
  },
  {
    category: "auto",
    title: "Sièges cuir & alcantara",
    city: "", // ex. "Valserhône"
    description: "Nettoyage et soin des sièges cuir et alcantara, plastiques et vitres.",
    before: "",
    after: "",
  },
  {
    category: "mobilier",
    title: "Canapé d'angle en tissu",
    city: "", // ex. "Valserhône"
    description: "Taches et auréoles éliminées par injection-extraction, couleurs ravivées.",
    before: "",
    after: "",
  },
  {
    category: "mobilier",
    title: "Matelas 2 places",
    city: "", // ex. "Valserhône"
    description: "Désinfection vapeur et injection-extraction contre acariens et taches.",
    before: "",
    after: "",
  },
  {
    category: "mobilier",
    title: "Tapis de salon",
    city: "", // ex. "Valserhône"
    description: "Fibres remises à neuf et saletés incrustées éliminées.",
    before: "",
    after: "",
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
  { id: "canape", label: "Canapé / Fauteuil", hint: "Sur devis", kind: "mobilier" },
  { id: "matelas", label: "Matelas", hint: "Sur devis", kind: "mobilier" },
  { id: "tapis", label: "Tapis / Moquette", hint: "Sur devis", kind: "mobilier" },
  { id: "chaises", label: "Chaises en tissu", hint: "Sur devis", kind: "mobilier" },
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

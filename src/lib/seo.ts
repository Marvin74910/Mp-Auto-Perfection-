import type { Metadata } from "next";
import {
  autoFormulas,
  equipment,
  faq,
  furniturePrices,
  site,
  zones,
} from "@/data/site";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  /** true = le titre n'est pas suffixé par « | MP Auto Perfection » */
  absoluteTitle?: boolean;
};

/** Métadonnées complètes d'une page : title, description, canonical, Open Graph, Twitter. */
export function pageMetadata({ title, description, path, absoluteTitle = false }: PageSeo): Metadata {
  const url = path === "/" ? site.url : `${site.url}${path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: site.name,
      url,
      title,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

const businessId = `${site.url}/#business`;

/** JSON-LD LocalBusiness (Schema.org) avec zone de chalandise 50 km + villes 74/01/73. */
export function localBusinessJsonLd() {
  const cities = zones.flatMap((zone) =>
    [...zone.mainCities.map((c) => c.name), ...zone.otherCities].map((name) => ({
      "@type": "City",
      name,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: `${zone.department} (${zone.code})`,
      },
    })),
  );

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": businessId,
    name: site.name,
    description: site.shortDescription,
    url: site.url,
    telephone: site.phoneIntl,
    email: site.email,
    image: `${site.url}/opengraph-image`,
    logo: `${site.url}/brand/logo-full.png`,
    priceRange: "14€ - 110€+",
    openingHours: site.openingHours.short,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: site.openingHours.days,
      opens: site.openingHours.opens,
      closes: site.openingHours.closes,
    },
    sameAs: [site.googleBusinessUrl],
    foundingDate: site.founded.iso,
    founder: { "@type": "Person", name: site.legal.ownerName },
    currenciesAccepted: "EUR",
    address: {
      "@type": "PostalAddress",
      addressLocality: site.baseCity,
      postalCode: site.basePostalCode,
      addressRegion: site.baseRegion,
      addressCountry: "FR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    areaServed: [
      {
        "@type": "GeoCircle",
        geoMidpoint: {
          "@type": "GeoCoordinates",
          latitude: site.geo.latitude,
          longitude: site.geo.longitude,
        },
        geoRadius: site.radiusKm * 1000,
      },
      ...zones.map((z) => ({
        "@type": "AdministrativeArea",
        name: `${z.department} (${z.code})`,
      })),
      ...cities,
    ],
    knowsAbout: [
      "Nettoyage intérieur automobile à domicile",
      "Nettoyage de canapé à domicile",
      "Nettoyage de matelas",
      "Nettoyage de tapis et moquette",
      "Injection-extraction",
      "Nettoyage vapeur",
      "Désinfection à l'ozone",
      equipment.extractor,
      "Koch Chemie",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Prestations de nettoyage à domicile",
      itemListElement: [
        ...autoFormulas.map((f) => ({
          "@type": "Offer",
          name: `Nettoyage ${f.name}`,
          description: `${f.price} €, déplacement inclus dans un rayon de ${site.radiusKm} km`,
          price: f.price,
          priceCurrency: "EUR",
          url: `${site.url}/prestations-automobile`,
          itemOffered: {
            "@type": "Service",
            name: `Nettoyage ${f.name} automobile à domicile`,
            serviceType: "Nettoyage intérieur automobile",
          },
        })),
        ...furniturePrices.map((p) => ({
          "@type": "Offer",
          name: `Nettoyage ${p.label.toLowerCase()}${p.unit ? ` (${p.unit})` : ""}`,
          description: `À partir de ${p.price} €, déplacement inclus dans un rayon de ${site.radiusKm} km`,
          url: `${site.url}/prestations-mobilier`,
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: p.price,
            priceCurrency: "EUR",
          },
          itemOffered: {
            "@type": "Service",
            name: `Nettoyage ${p.label.toLowerCase()} à domicile`,
            serviceType: "Nettoyage d'ameublement textile",
          },
        })),
      ],
    },
  };
}

/** JSON-LD FAQPage à partir de la FAQ centralisée. */
export function faqJsonLd(items = faq) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** JSON-LD Service pour une page de prestation. */
export function serviceJsonLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}${path}`,
    provider: { "@id": businessId },
    areaServed: zones.map((z) => ({
      "@type": "AdministrativeArea",
      name: `${z.department} (${z.code})`,
    })),
  };
}

/** JSON-LD BreadcrumbList. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? site.url : `${site.url}${item.path}`,
    })),
  };
}

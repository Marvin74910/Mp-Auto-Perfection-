import Link from "next/link";
import { MapPin } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { site, zones } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

const path = "/zones-intervention";

export const metadata = pageMetadata({
  title: "Nettoyage à domicile Seyssel, Valserhône, Frangy, Rumilly",
  description:
    "Communes desservies : Seyssel, Valserhône, Frangy, Rumilly, Clermont, Chindrieux, et aussi Annecy, Gex, Aix-les-Bains. Voiture dès 70 €, canapé dès 45 €.",
  path,
  absoluteTitle: true,
});

export default function ZonesPage() {
  return (
    <>
      <PageHero
        breadcrumb={{ name: "Zones d'intervention", path }}
        eyebrow={`Rayon de ${site.radiusKm} km autour de ${site.baseCity}`}
        title="Nettoyage auto et canapé à domicile : Seyssel, Valserhône, Rumilly et communes desservies"
      >
        Basé à {site.baseCity} ({site.basePostalCode}), je me déplace chez vous pour le nettoyage intérieur de votre
        véhicule et de vos canapés, matelas, tapis et chaises, d&apos;abord dans le bassin proche : Seyssel,
        Valserhône / Bellegarde, Frangy, Rumilly, Clermont et Chindrieux. Annecy, Gex et Aix-les-Bains sont également
        desservis dans le rayon de {site.radiusKm} km, déplacement inclus.
      </PageHero>

      <nav aria-label="Départements" className="sticky top-16 z-30 border-b border-marble/15 bg-onyx/90 backdrop-blur lg:top-20">
        <ul className="container-page flex gap-2 overflow-x-auto py-3">
          {zones.map((z) => (
            <li key={z.id}>
              <a href={`#${z.id}`} className="inline-flex min-h-10 items-center rounded-full border border-marble/30 px-4 text-sm whitespace-nowrap text-silk hover:border-champagne hover:text-pearl">
                {z.department} ({z.code})
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {zones.map((zone, i) => (
        <section
          key={zone.id}
          id={zone.id}
          aria-labelledby={`titre-${zone.id}`}
          className={`section scroll-mt-32 ${i % 2 === 1 ? "border-y border-marble/15 bg-velvet/25" : ""}`}
        >
          <div className="container-page">
            <div className="mb-10 max-w-3xl">
              <p className="eyebrow mb-3">Département {zone.code}</p>
              <h2 id={`titre-${zone.id}`} className="section-title">
                Nettoyage intérieur auto & canapé à domicile en {zone.department} ({zone.code})
              </h2>
              <p className="lead mt-4">{zone.intro}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {zone.mainCities.map((city) => (
                <article key={city.name} className="card p-6">
                  <h3 className="flex items-start gap-2 font-semibold text-pearl">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden="true" />
                    {city.name} <span className="font-normal text-silk/70">({city.postalCode})</span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-silk/80">{city.text}</p>
                </article>
              ))}
            </div>
            <div className="mt-8">
              <h3 className="mb-3 text-sm font-semibold text-silk">Autres communes desservies en {zone.department}</h3>
              <ul className="flex flex-wrap gap-2">
                {zone.otherCities.map((c) => (
                  <li key={c} className="rounded-full bg-velvet px-3 py-1 text-xs text-silk/80">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-8 text-sm text-silk/80">
              Prestations disponibles :{" "}
              <Link href="/prestations-automobile" className="font-semibold text-pearl hover:text-champagne">
                nettoyage intérieur auto (70 € / 110 €)
              </Link>{" "}
              et{" "}
              <Link href="/prestations-mobilier" className="font-semibold text-pearl hover:text-champagne">
                canapés, matelas, tapis et chaises (dès 45 € le canapé)
              </Link>
              .
            </p>
          </div>
        </section>
      ))}

      <CtaBand title="Vous êtes dans la zone ?" text="Votre commune n'est pas listée mais se trouve à moins de 50 km de Saint-Germain-sur-Rhône ? Contactez-moi, je me déplace." />
    </>
  );
}

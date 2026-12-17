import Link from "next/link";
import { MapPin } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { site, zones } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

const path = "/zones-intervention";

export const metadata = pageMetadata({
  title: "Zones d'intervention — Haute-Savoie, Ain, Savoie (50 km)",
  description:
    "Nettoyage intérieur auto et canapé à domicile à Valserhône, Bellegarde, Seyssel, Frangy, Rumilly, Annecy, Saint-Julien, Annemasse, Gex, Culoz, Belley et Aix-les-Bains.",
  path,
});

export default function ZonesPage() {
  return (
    <>
      <PageHero
        breadcrumb={{ name: "Zones d'intervention", path }}
        eyebrow={`Rayon de ${site.radiusKm} km autour de ${site.baseCity}`}
        title="Zones d'intervention : nettoyage à domicile en Haute-Savoie (74), Ain (01) et Savoie (73)"
      >
        Basé à {site.baseCity} ({site.basePostalCode}), je me déplace chez vous pour le nettoyage intérieur de votre
        véhicule et de vos canapés, matelas, tapis et chaises.
      </PageHero>

      <nav aria-label="Départements" className="sticky top-16 z-30 border-b border-ink-700 bg-ink-950/90 backdrop-blur lg:top-20">
        <ul className="container-page flex gap-2 overflow-x-auto py-3">
          {zones.map((z) => (
            <li key={z.id}>
              <a href={`#${z.id}`} className="inline-flex min-h-10 items-center rounded-full border border-ink-600 px-4 text-sm whitespace-nowrap text-zinc-300 hover:border-brand-500 hover:text-white">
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
          className={`section scroll-mt-32 ${i % 2 === 1 ? "border-y border-ink-700 bg-ink-900" : ""}`}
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
                  <h3 className="flex items-start gap-2 font-semibold text-white">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden="true" />
                    {city.name} <span className="font-normal text-zinc-500">({city.postalCode})</span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{city.text}</p>
                </article>
              ))}
            </div>
            <div className="mt-8">
              <h3 className="mb-3 text-sm font-semibold text-zinc-300">Autres communes desservies en {zone.department}</h3>
              <ul className="flex flex-wrap gap-2">
                {zone.otherCities.map((c) => (
                  <li key={c} className="rounded-full bg-ink-800 px-3 py-1 text-xs text-zinc-400">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-8 text-sm text-zinc-400">
              Prestations disponibles :{" "}
              <Link href="/prestations-automobile" className="font-semibold text-brand-400 hover:text-brand-500">
                nettoyage intérieur auto (70 € / 110 €)
              </Link>{" "}
              et{" "}
              <Link href="/prestations-mobilier" className="font-semibold text-brand-400 hover:text-brand-500">
                canapés, matelas, tapis et chaises sur devis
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

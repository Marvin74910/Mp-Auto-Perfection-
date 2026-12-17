import Link from "next/link";
import { MapPin } from "lucide-react";
import { site, zones } from "@/data/site";

export function ZonesOverview() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {zones.map((zone) => (
        <article key={zone.id} className="card p-6">
          <h3 className="flex items-center gap-3 font-display text-lg font-bold text-blanc">
            <span className="grid size-10 place-items-center rounded-lg bg-anthracite text-sm font-black text-blanc">
              {zone.code}
            </span>
            {zone.department}
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {zone.mainCities.map((c) => (
              <li key={c.name} className="inline-flex items-center gap-1 rounded-full bg-anthracite px-3 py-1 text-xs text-blanc/85">
                <MapPin className="size-3 text-quartz" aria-hidden="true" />
                {c.name}
              </li>
            ))}
          </ul>
          <Link
            href={`/zones-intervention#${zone.id}`}
            className="mt-5 inline-block text-sm font-semibold text-blanc hover:text-blanc/75"
          >
            Toutes les communes du {zone.code} →
          </Link>
        </article>
      ))}
      <p className="text-sm text-poussiere md:col-span-3">
        Rayon de {site.radiusKm} km autour de {site.baseCity} ({site.basePostalCode}). Votre commune n&apos;est pas
        listée ? <Link href="/contact" className="text-blanc/85 underline underline-offset-4 hover:text-blanc">Contactez-moi</Link>, je me déplace sûrement chez vous.
      </p>
    </div>
  );
}

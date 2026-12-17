import Link from "next/link";
import { MapPin } from "lucide-react";
import { site, zones } from "@/data/site";

export function ZonesOverview() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {zones.map((zone) => (
        <article key={zone.id} className="card p-6">
          <h3 className="flex items-center gap-3 font-display text-lg font-bold text-pearl">
            <span className="grid size-10 place-items-center rounded-lg bg-velvet text-sm font-black text-pearl">
              {zone.code}
            </span>{" "}
            {zone.department}
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {zone.mainCities.map((c) => (
              <li key={c.name} className="inline-flex items-center gap-1 rounded-full bg-velvet px-3 py-1 text-xs text-silk">
                <MapPin className="size-3 text-champagne" aria-hidden="true" />
                {c.name}
              </li>
            ))}
          </ul>
          <Link
            href={`/zones-intervention#${zone.id}`}
            className="mt-5 inline-block text-sm font-semibold text-pearl hover:text-champagne"
          >
            Toutes les communes du {zone.code} →
          </Link>
        </article>
      ))}
      <p className="text-sm text-silk/70 md:col-span-3">
        Rayon de {site.radiusKm} km autour de {site.baseCity} ({site.basePostalCode}). Votre commune n&apos;est pas
        listée ? <Link href="/contact" className="text-silk underline underline-offset-4 hover:text-pearl">Contactez-moi</Link>, je me déplace sûrement chez vous.
      </p>
    </div>
  );
}

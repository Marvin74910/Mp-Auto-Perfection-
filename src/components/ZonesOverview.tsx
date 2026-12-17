import Link from "next/link";
import { MapPin } from "lucide-react";
import { site, zones } from "@/data/site";

export function ZonesOverview() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {zones.map((zone) => (
        <article key={zone.id} className="card p-6">
          <h3 className="flex items-center gap-3 font-display text-lg font-bold text-white">
            <span className="grid size-10 place-items-center rounded-lg bg-brand-500/15 text-sm font-black text-brand-400">
              {zone.code}
            </span>
            {zone.department}
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {zone.mainCities.map((c) => (
              <li key={c.name} className="inline-flex items-center gap-1 rounded-full bg-ink-800 px-3 py-1 text-xs text-zinc-300">
                <MapPin className="size-3 text-brand-400" aria-hidden="true" />
                {c.name}
              </li>
            ))}
          </ul>
          <Link
            href={`/zones-intervention#${zone.id}`}
            className="mt-5 inline-block text-sm font-semibold text-brand-400 hover:text-brand-500"
          >
            Toutes les communes du {zone.code} →
          </Link>
        </article>
      ))}
      <p className="text-sm text-zinc-500 md:col-span-3">
        Rayon de {site.radiusKm} km autour de {site.baseCity} ({site.basePostalCode}). Votre commune n&apos;est pas
        listée ? <Link href="/contact" className="text-zinc-300 underline underline-offset-4 hover:text-white">Contactez-moi</Link>, je me déplace sûrement chez vous.
      </p>
    </div>
  );
}

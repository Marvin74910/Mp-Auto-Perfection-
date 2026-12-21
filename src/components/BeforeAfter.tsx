import Image from "next/image";
import Link from "next/link";
import { Camera, Check, MapPin } from "lucide-react";
import type { Realisation } from "@/data/site";

function Slot({ src, label, alt }: { src?: string; label: "Avant" | "Après"; alt: string }) {
  return (
    <figure className="relative aspect-[3/4] overflow-hidden rounded-xl bg-velvet ring-1 ring-marble/15">
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          loading="lazy"
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 25vw, 50vw"
          className="object-cover object-center"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-2 text-silk/70">
          <Camera className="size-7" aria-hidden="true" />
          <span className="text-xs">Photo à venir</span>
        </div>
      )}
      <figcaption
        className={`absolute top-2 left-2 rounded-md px-2 py-1 text-[11px] font-bold tracking-wide uppercase ${
          label === "Après" ? "bg-champagne text-onyx" : "bg-onyx/80 text-pearl"
        }`}
      >
        {label}
      </figcaption>
    </figure>
  );
}

/** Fiche avant / après d'une intervention réelle (données : site.ts → realisations). */
export function BeforeAfter({ item }: { item: Realisation }) {
  return (
    <article className="card flex flex-col p-4 sm:p-5">
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <Slot src={item.before} label="Avant" alt={item.alt.replace("avant/après", "avant")} />
        <Slot src={item.after} label="Après" alt={item.alt.replace("avant/après", "après")} />
      </div>
      {item.note && <p className="mt-3 text-xs text-silk/70 italic">{item.note}</p>}
      <h3 className="mt-4 font-semibold text-pearl">{item.title}</h3>
      {item.city && (
        <p className="mt-1 inline-flex items-center gap-1 text-xs text-silk/70">
          <MapPin className="size-3 text-champagne" aria-hidden="true" /> {item.city}
        </p>
      )}
      <p className="mt-2 text-sm font-semibold text-champagne">{item.formula}</p>
      <p className="mt-1 text-sm text-silk/80">{item.description}</p>
      <ul className="mt-3 space-y-1">
        {item.details.map((d) => (
          <li key={d} className="flex items-center gap-2 text-xs text-silk/80">
            <Check className="size-3.5 shrink-0 text-champagne" aria-hidden="true" /> {d}
          </li>
        ))}
      </ul>
      <p className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-4 text-sm">
        {item.links.map((l) => (
          <Link key={l.href} href={l.href} className="font-semibold text-pearl underline underline-offset-4 hover:text-champagne">
            {l.label} →
          </Link>
        ))}
      </p>
    </article>
  );
}

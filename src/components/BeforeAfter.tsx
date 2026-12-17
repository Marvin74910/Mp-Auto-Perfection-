import Image from "next/image";
import { Camera, MapPin } from "lucide-react";
import type { Realisation } from "@/data/site";

function Slot({ src, label, alt }: { src?: string; label: "Avant" | "Après"; alt: string }) {
  return (
    <figure className="relative aspect-[3/4] overflow-hidden rounded-xl bg-velvet ring-1 ring-marble/15">
      {src ? (
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 25vw, 50vw" className="object-cover object-center" />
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

/** Texte alternatif descriptif (SEO + accessibilité) selon le type de réalisation. */
function subject(item: Realisation) {
  return item.category === "auto" ? "Intérieur de voiture" : "Canapé en tissu";
}

export function BeforeAfter({ item }: { item: Realisation }) {
  return (
    <article className="card p-4 sm:p-5">
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <Slot src={item.before} label="Avant" alt={`${subject(item)} avant nettoyage à domicile par MP Auto Perfection`} />
        <Slot src={item.after} label="Après" alt={`${subject(item)} après nettoyage à domicile par MP Auto Perfection`} />
      </div>
      <h3 className="mt-4 font-semibold text-pearl">{item.title}</h3>
      <p className="mt-1 text-sm text-silk/80">{item.description}</p>
      {item.city && (
        <p className="mt-2 inline-flex items-center gap-1 text-xs text-silk/70">
          <MapPin className="size-3 text-champagne" aria-hidden="true" /> {item.city}
        </p>
      )}
    </article>
  );
}

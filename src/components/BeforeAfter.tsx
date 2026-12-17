import Image from "next/image";
import { Camera, MapPin } from "lucide-react";
import type { Realisation } from "@/data/site";

function Slot({ src, label, alt }: { src?: string; label: "Avant" | "Après"; alt: string }) {
  return (
    <figure className="relative aspect-[4/3] overflow-hidden rounded-xl bg-ink-800 ring-1 ring-ink-700">
      {src ? (
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-2 text-zinc-600">
          <Camera className="size-7" aria-hidden="true" />
          <span className="text-xs">Photo à venir</span>
        </div>
      )}
      <figcaption
        className={`absolute top-2 left-2 rounded-md px-2 py-1 text-[11px] font-bold tracking-wide uppercase ${
          label === "Après" ? "bg-brand-500 text-white" : "bg-ink-950/80 text-zinc-200"
        }`}
      >
        {label}
      </figcaption>
    </figure>
  );
}

export function BeforeAfter({ item }: { item: Realisation }) {
  return (
    <article className="card p-4 sm:p-5">
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <Slot src={item.before} label="Avant" alt={`${item.title} — avant nettoyage`} />
        <Slot src={item.after} label="Après" alt={`${item.title} — après nettoyage`} />
      </div>
      <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
      <p className="mt-1 text-sm text-zinc-400">{item.description}</p>
      {item.city && (
        <p className="mt-2 inline-flex items-center gap-1 text-xs text-zinc-500">
          <MapPin className="size-3 text-brand-400" aria-hidden="true" /> {item.city}
        </p>
      )}
    </article>
  );
}

import { Clock, Truck } from "lucide-react";
import { furniturePriceNotes, furniturePrices, links } from "@/data/site";
import { WhatsAppIcon } from "./icons";

/** Bloc des prix de départ textile (données centralisées dans site.ts). */
export function FurniturePrices({ headingId }: { headingId?: string }) {
  return (
    <div className="mb-8 rounded-2xl border border-champagne/40 bg-velvet/40 p-5 sm:p-7">
      <h3 id={headingId} className="font-display text-lg font-bold text-pearl sm:text-xl">
        Prix de départ, déplacement inclus
      </h3>
      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {furniturePrices.map((p) => (
          <li key={p.id} className="rounded-xl border border-marble/20 bg-onyx/40 px-4 py-3">
            <span className="block text-sm text-silk/80">{p.label}</span>
            <span className="font-display text-xl font-black text-pearl">
              <span className="text-sm font-semibold text-silk/70">à partir de </span>
              {p.price} €
            </span>
            {p.unit && <span className="block text-xs text-silk/70">{p.unit}</span>}
          </li>
        ))}
      </ul>
      <ul className="mt-5 space-y-2 text-sm text-silk/85">
        <li className="flex items-start gap-2">
          <Truck className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden="true" />
          {furniturePriceNotes.travel}
        </li>
        <li className="flex items-start gap-2">
          <Clock className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden="true" />
          {furniturePriceNotes.drying}
        </li>
      </ul>
      <a
        href={links.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="btn mt-5 w-full bg-[#25D366] text-onyx hover:bg-[#1fb957] sm:w-auto"
      >
        <WhatsAppIcon className="size-5" /> {furniturePriceNotes.cta}
      </a>
    </div>
  );
}

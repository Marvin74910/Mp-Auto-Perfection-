import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { furnitureServices } from "@/data/site";
import { FurniturePrices } from "./FurniturePrices";
import { furnitureIcons } from "./icons";

/** Cartes des prestations mobilier, précédées du bloc des prix de départ. Ancres : #canape, #matelas, #tapis, #chaises. */
export function FurnitureGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <div>
      <FurniturePrices />
      <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
        {furnitureServices.map((service) => {
          const Icon = furnitureIcons[service.icon];
          return (
            <article
              key={service.id}
              id={service.id}
              className="card group flex scroll-mt-28 flex-col p-6 transition-colors hover:border-marble/40 sm:p-7"
            >
              <div className="mb-5 flex items-center justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-xl bg-velvet text-pearl ring-1 ring-marble/15">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <span className="rounded-full border border-marble/30 px-3 py-1 text-xs font-semibold text-silk">
                  {service.priceLabel}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-pearl">
                {detailed ? service.title : service.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-silk/80 sm:text-[15px]">{service.description}</p>
              <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-sm text-silk">
                    <Check className="size-4 shrink-0 text-champagne" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-marble/15 pt-4 text-xs text-silk/70">
                <span className="font-semibold text-silk/80">Prix exact confirmé sur photo</span> —{" "}
                {service.priceFactors}
              </p>
              {detailed && service.id === "canape" && (
                <Link href="/nettoyage-canape-a-domicile-annecy" className="mt-4 text-sm font-semibold text-pearl underline underline-offset-4 hover:text-champagne">
                  Tout savoir sur le nettoyage de canapé à domicile →
                </Link>
              )}
              <Link href={`/contact?service=${service.id}`} className="btn-primary mt-5 w-full">
                Demander un devis gratuit
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}

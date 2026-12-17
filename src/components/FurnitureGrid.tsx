import Link from "next/link";
import { ArrowRight, Check, FileText } from "lucide-react";
import { furnitureQuoteNotice, furnitureServices } from "@/data/site";
import { furnitureIcons } from "./icons";

/** Cartes des prestations mobilier — sans prix, uniquement sur devis gratuit. */
export function FurnitureGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <div>
      <div className="mb-8 flex items-start gap-3 rounded-2xl border border-quartz bg-anthracite/40 p-4 text-sm text-blanc sm:items-center sm:p-5">
        <FileText className="size-5 shrink-0 text-blanc" aria-hidden="true" />
        <p>{furnitureQuoteNotice}</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
        {furnitureServices.map((service) => {
          const Icon = furnitureIcons[service.icon];
          return (
            <article
              key={service.id}
              id={service.id}
              className="card group flex scroll-mt-28 flex-col p-6 transition-colors hover:border-quartz sm:p-7"
            >
              <div className="mb-5 flex items-center justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-xl bg-anthracite text-blanc ring-1 ring-anthracite">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <span className="rounded-full border border-quartz px-3 py-1 text-xs font-semibold text-blanc/85">
                  Sur devis gratuit
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-blanc">
                {detailed ? service.title : service.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-blanc/70 sm:text-[15px]">{service.description}</p>
              <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-sm text-blanc/85">
                    <Check className="size-4 shrink-0 text-blanc" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-anthracite pt-4 text-xs text-poussiere">
                <span className="font-semibold text-blanc/70">Tarif sur devis uniquement</span> —{" "}
                {service.priceFactors}
              </p>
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

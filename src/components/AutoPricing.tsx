import Link from "next/link";
import { Check, Star, X } from "lucide-react";
import { autoFeatures, autoFormulas, autoUpsell } from "@/data/site";

/**
 * Les 2 formules intérieur côte à côte (desktop) / empilées avec la formule
 * mise en avant en premier (mobile). Les deux cartes affichent exactement les
 * mêmes lignes, dans le même ordre : les prestations non incluses sont grisées et barrées.
 */
export function AutoPricing() {
  return (
    <div>
      <div className="mx-auto grid max-w-5xl items-stretch gap-6 md:grid-cols-2 md:gap-8">
        {autoFormulas.map((formula) => {
          const hl = formula.highlighted;
          const includedCount = formula.includes.length;
          return (
            <article
              key={formula.id}
              aria-labelledby={`formule-${formula.id}`}
              className={`relative flex flex-col rounded-3xl p-6 sm:p-8 ${
                hl
                  ? "order-first border-2 border-champagne bg-velvet shadow-2xl shadow-black/60 md:order-none md:-my-4 md:py-10"
                  : "border border-marble/25 bg-onyx"
              }`}
            >
              {hl && formula.badge && (
                <p className="absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-champagne px-4 py-1.5 text-xs font-bold tracking-wide whitespace-nowrap text-onyx uppercase">
                  <Star className="size-3.5 fill-current" aria-hidden="true" />
                  {formula.badge}
                </p>
              )}

              <header className="mb-6">
                <h3
                  id={`formule-${formula.id}`}
                  className={`font-display text-xl font-bold sm:text-2xl ${hl ? "text-pearl" : "text-silk"}`}
                >
                  {formula.name}
                </h3>
                <p className={`mt-1 text-sm ${hl ? "text-silk" : "text-silk/70"}`}>{formula.subtitle}</p>
                <p className="mt-5 flex items-end gap-1">
                  <span
                    className={`font-display text-5xl leading-none font-black tracking-tight sm:text-6xl ${
                      hl ? "text-pearl" : "text-silk"
                    }`}
                  >
                    {formula.price}&nbsp;€
                  </span>
                  <span className={`mb-1 text-sm ${hl ? "text-silk/80" : "text-silk/70"}`}>TTC · à domicile</span>
                </p>
                <p className={`mt-3 text-xs font-semibold ${hl ? "text-pearl" : "text-silk/70"}`}>
                  {includedCount} / {autoFeatures.length} prestations incluses
                </p>
              </header>

              <ul className="mb-8 flex-1 space-y-3" aria-label={`Contenu de la formule ${formula.name}`}>
                {autoFeatures.map((feature) => {
                  const included = (formula.includes as readonly string[]).includes(feature.id);
                  return (
                    <li key={feature.id} className="flex items-start gap-3 text-sm sm:text-[15px]">
                      {included ? (
                        <span
                          className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
                            hl ? "bg-champagne text-onyx" : "bg-marble/15 text-pearl"
                          }`}
                        >
                          <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                        </span>
                      ) : (
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ring-1 ring-marble/30 text-marble/60">
                          <X className="size-3.5" strokeWidth={3} aria-hidden="true" />
                        </span>
                      )}
                      {included ? (
                        <span className={hl ? "text-pearl" : "text-silk"}>{feature.label}</span>
                      ) : (
                        <span className="text-marble/60 line-through decoration-marble/60">
                          <span className="sr-only">Non inclus : </span>
                          {feature.label}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>

              <Link
                href={`/contact?service=${formula.id}`}
                className={hl ? "btn-primary w-full py-4 text-base" : "btn-ghost w-full border-marble/25"}
              >
                {formula.cta}
              </Link>
            </article>
          );
        })}
      </div>
      <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-silk/80">
        <span className="font-semibold text-pearl">Le bon calcul :</span> {autoUpsell}
      </p>
    </div>
  );
}

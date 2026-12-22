import { ExternalLink, Star } from "lucide-react";
import { avisClients, avisSummary, site } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

const MIN_AVIS = 3;

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`Note : ${rating} sur 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`size-4 ${i < rating ? "fill-champagne text-champagne" : "text-marble/30"}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

/**
 * Avis clients Google : uniquement des avis réels copiés depuis la fiche Google (site.ts → avisClients).
 * Moins de 3 avis → les cartes sont masquées et seul le lien vers la fiche Google s'affiche.
 * Aucun balisage AggregateRating n'est généré.
 */
export function AvisClients() {
  const showCards = avisClients.length >= MIN_AVIS;
  return (
    <section className="section border-t border-marble/15" aria-labelledby="avis">
      <div className="container-page">
        <SectionHeading id="avis" eyebrow="Avis Google" title="Avis de clients en Haute-Savoie, Ain et Savoie" center>
          {showCards ? avisSummary : "Les avis de mes clients sont publiés sur ma fiche Google."}
        </SectionHeading>
        {showCards && (
          <div className="grid gap-5 md:grid-cols-3">
            {avisClients.map((avis) => (
              <figure key={avis.author} className="card flex flex-col p-6">
                <Stars rating={avis.rating} />
                <blockquote className="mt-4 flex-1 leading-relaxed text-silk">« {avis.text} »</blockquote>
                <figcaption className="mt-4 text-sm text-silk/70">
                  <span className="font-semibold text-pearl">{avis.author}</span> · {avis.date}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
        <div className="mt-8 text-center">
          <a
            href={site.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={showCards ? "btn-ghost" : "btn-secondary"}
          >
            {showCards ? "Lire tous les avis sur Google" : "Consulter mes avis clients sur Google"}
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

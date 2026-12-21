import Link from "next/link";
import { BeforeAfter } from "@/components/BeforeAfter";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { FurnitureGrid } from "@/components/FurnitureGrid";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Process } from "@/components/Process";
import { SectionHeading } from "@/components/SectionHeading";
import { faq, realisations, site } from "@/data/site";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const path = "/prestations-mobilier";
const description =
  "Canapé dès 45 €, matelas 45 €, tapis 35 €, déplacement inclus. Nettoyage par injection-extraction, sec au toucher en 2 à 6 h. Devis sur photo.";

export const metadata = pageMetadata({
  title: "Nettoyage canapé et matelas à domicile : Valserhône, Seyssel, Rumilly",
  description,
  path,
  absoluteTitle: true,
});

const furnitureFaq = faq.filter((f) => /canapé|eau|coûte|ozone|re-traité/i.test(f.question));
const furnitureRealisations = realisations.filter((r) => r.category === "mobilier").slice(0, 2);

const priceFactors = [
  { title: "Dimensions", text: "Taille du canapé, du matelas ou surface du tapis." },
  { title: "Nombre de places / unités", text: "Fauteuil, 3 places, angle, nombre de chaises…" },
  { title: "Type de tissu", text: "Microfibre, velours, lin, coton : chaque fibre a son traitement." },
  { title: "État & encrassement", text: "Taches anciennes, auréoles, odeurs, poils d'animaux." },
];

export default function FurniturePage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("Nettoyage d'ameublement textile à domicile", description, path)} />
      <JsonLd data={faqJsonLd(furnitureFaq)} />

      <PageHero
        breadcrumb={{ name: "Canapés & mobilier", path }}
        eyebrow="Ameublement textile · déplacement inclus"
        title={
          <>
            Nettoyage de canapé, matelas et tapis à domicile, <span className="text-pearl">de Seyssel à Valserhône et Rumilly</span>
          </>
        }
      >
        Canapés, fauteuils, matelas, tapis, moquettes et chaises en tissu : je les nettoie en profondeur chez vous par
        injection-extraction et vapeur, dans un rayon de {site.radiusKm} km autour de {site.baseCity} (74, 01, 73) :
        Seyssel, Valserhône, Frangy, Rumilly, Clermont, Chindrieux, et aussi Annecy, Gex et Aix-les-Bains. Prix de départ
        affichés, prix exact confirmé sur photo.
      </PageHero>

      <section className="section" aria-labelledby="prestations">
        <div className="container-page">
          <SectionHeading id="prestations" eyebrow="Prestations" title="Ce que je nettoie chez vous" />
          <FurnitureGrid detailed />
        </div>
      </section>

      <section className="section border-t border-marble/15 bg-velvet/25" aria-labelledby="pourquoi-devis">
        <div className="container-page">
          <SectionHeading id="pourquoi-devis" eyebrow="Tarifs" title="Comment je confirme le prix exact">
            Les prix affichés sont des prix de départ, déplacement inclus. Envoyez 2 photos sur WhatsApp : je confirme
            le prix exact avant de venir, sans mauvaise surprise.
          </SectionHeading>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {priceFactors.map((f) => (
              <li key={f.title} className="card p-6">
                <h3 className="font-semibold text-pearl">{f.title}</h3>
                <p className="mt-2 text-sm text-silk/80">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="deroulement">
        <div className="container-page">
          <SectionHeading id="deroulement" eyebrow="Déroulement" title="Comment se déroule un nettoyage à domicile ?" />
          <Process />
        </div>
      </section>

      <section className="section border-t border-marble/15" aria-labelledby="real-mobilier">
        <div className="container-page">
          <SectionHeading id="real-mobilier" eyebrow="Réalisations" title="Avant / après : canapé nettoyé à domicile" />
          <div className="grid gap-5 md:grid-cols-2">
            {furnitureRealisations.map((r) => (
              <BeforeAfter key={r.title} item={r} />
            ))}
          </div>
          <p className="mt-6 text-sm">
            <Link href="/realisations" className="font-semibold text-pearl underline underline-offset-4 hover:text-champagne">
              Voir toutes les réalisations →
            </Link>
          </p>
        </div>
      </section>

      <section className="section border-t border-marble/15 bg-velvet/25" aria-labelledby="faq-mobilier">
        <div className="container-page">
          <SectionHeading id="faq-mobilier" eyebrow="FAQ" title="Questions sur le nettoyage de canapé et matelas" center />
          <Faq items={furnitureFaq} />
        </div>
      </section>

      <CtaBand title="Votre canapé mérite une seconde jeunesse" text="Envoyez 2 photos sur WhatsApp : je confirme le prix exact avant de venir. Réponse sous 2 h (lundi au samedi, 8h–20h), déplacement inclus." />
    </>
  );
}

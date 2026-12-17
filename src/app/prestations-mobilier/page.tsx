import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { FurnitureGrid } from "@/components/FurnitureGrid";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Process } from "@/components/Process";
import { SectionHeading } from "@/components/SectionHeading";
import { faq, site } from "@/data/site";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const path = "/prestations-mobilier";
const description =
  "Nettoyage de canapé, fauteuil, matelas, tapis et chaises en tissu à domicile par injection-extraction et vapeur. Taches, odeurs, acariens. Devis gratuit — 74, 01, 73.";

export const metadata = pageMetadata({
  title: "Nettoyage canapé, matelas & tapis à domicile — sur devis",
  description,
  path,
});

const furnitureFaq = faq.filter((f) => /canapé|eau|devis|ozone|re-traité/i.test(f.question));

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
        eyebrow="Ameublement textile · sur devis gratuit"
        title={
          <>
            Nettoyage de canapé, matelas et tapis à domicile <span className="text-pearl">dans le 74, le 01 et le 73</span>
          </>
        }
      >
        Canapés, fauteuils, matelas, tapis, moquettes et chaises en tissu : je les nettoie en profondeur chez vous par
        injection-extraction et vapeur, dans un rayon de {site.radiusKm} km autour de {site.baseCity}.
      </PageHero>

      <section className="section" aria-labelledby="prestations">
        <div className="container-page">
          <SectionHeading id="prestations" eyebrow="Prestations" title="Ce que je nettoie chez vous" />
          <FurnitureGrid detailed />
        </div>
      </section>

      <section className="section border-t border-marble/15 bg-velvet/25" aria-labelledby="pourquoi-devis">
        <div className="container-page">
          <SectionHeading id="pourquoi-devis" eyebrow="Tarifs" title="Pourquoi un devis plutôt qu'un prix fixe ?">
            Pour vous proposer un prix juste, sans mauvaise surprise. Envoyez-moi quelques photos : le devis est
            gratuit et sans engagement.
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
          <SectionHeading id="deroulement" eyebrow="Déroulement" title="Comment ça se passe ?" />
          <Process />
        </div>
      </section>

      <section className="section border-t border-marble/15 bg-velvet/25" aria-labelledby="faq-mobilier">
        <div className="container-page">
          <SectionHeading id="faq-mobilier" eyebrow="FAQ" title="Questions sur le nettoyage de canapé et matelas" center />
          <Faq items={furnitureFaq} />
        </div>
      </section>

      <CtaBand title="Votre canapé mérite une seconde jeunesse" text="Décrivez votre meuble via le formulaire ou envoyez une photo sur WhatsApp : devis gratuit et sans engagement." />
    </>
  );
}

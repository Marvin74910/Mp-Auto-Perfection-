import Link from "next/link";
import { ArrowRight, Check, Clock, Droplets, Truck } from "lucide-react";
import { BeforeAfter } from "@/components/BeforeAfter";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { WhatsAppIcon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { equipment, faq, furniturePriceNotes, links, realisations, site, timings } from "@/data/site";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

const path = "/nettoyage-canape-a-domicile";
const description =
  "Canapé 2-3 places dès 45 €, canapé d'angle dès 75 €, déplacement inclus (rayon 50 km : Valserhône, Seyssel, Frangy, Rumilly, Annecy). Sec en 2 à 6 h.";

export const metadata = pageMetadata({
  title: "Nettoyage canapé à domicile (74, 01, 73) : Valserhône, Seyssel, Rumilly",
  description,
  path,
  absoluteTitle: true,
});

const canapeRealisation = realisations.find((r) => r.category === "mobilier");

const prices = [
  { label: "Canapé 2–3 places", price: "dès 45 €" },
  { label: "Canapé d'angle", price: "dès 75 €" },
  { label: "Déplacement", price: "inclus" },
];

const fabrics = ["Tissu", "Microfibre", "Velours", "Lin", "Coton"];

/** FAQ courte de la page (affichée seulement : pas de balisage FAQPage). */
const canapeFaq = [
  ...faq.filter((f) => /sèche|coûte|eau/i.test(f.question)),
  {
    question: "Dans quelles communes nettoyez-vous les canapés à domicile ?",
    answer: `D'abord dans le bassin proche de ${site.baseCity} : Seyssel, Valserhône / Bellegarde, Frangy, Rumilly, Clermont et Chindrieux. Annecy, Gex et Aix-les-Bains sont également desservis, comme toute la zone à ${site.radiusKm} km (Haute-Savoie, Ain et Savoie), déplacement inclus.`,
  },
];

export default function CanapePage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("Nettoyage de canapé à domicile", description, path)} />

      <PageHero
        breadcrumb={{ name: "Nettoyage de canapé à domicile", path }}
        eyebrow="Canapé · Haute-Savoie, Ain, Savoie"
        title={
          <>
            Nettoyage de canapé à domicile <span className="text-pearl">en Haute-Savoie, Ain et Savoie</span>
          </>
        }
      >
        Votre canapé en tissu nettoyé chez vous par injection-extraction avec un {equipment.extractor}, à{" "}
        {site.baseCity}, Seyssel, Valserhône / Bellegarde, Frangy, Rumilly, Clermont, Chindrieux, et aussi à Annecy, Gex
        et Aix-les-Bains dans le rayon de {site.radiusKm} km. Prix de départ clairs, {site.travelIncluded}, et prix exact
        confirmé sur photo avant de venir.
      </PageHero>

      <section className="section" aria-labelledby="tarifs-canape">
        <div className="container-page">
          <SectionHeading id="tarifs-canape" eyebrow="Tarifs" title="Prix du nettoyage de canapé à domicile">
            {furniturePriceNotes.cta}
          </SectionHeading>
          <ul className="grid gap-4 sm:grid-cols-3">
            {prices.map((p) => (
              <li key={p.label} className="card p-6">
                <span className="block text-sm text-silk/80">{p.label}</span>
                <span className="mt-1 block font-display text-3xl font-black text-pearl">{p.price}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-silk/80">{furniturePriceNotes.travel}</p>
        </div>
      </section>

      {canapeRealisation && (
        <section className="section border-t border-marble/15 bg-velvet/25" aria-labelledby="exemple-canape">
          <div className="container-page">
            <SectionHeading id="exemple-canape" eyebrow="Exemple réel" title="Canapé d'angle 5/6 places : 95 €, déplacement inclus">
              Une intervention réelle, avec ses photos brutes prises sous le même angle avant et après.
            </SectionHeading>
            <div className="grid gap-5 md:grid-cols-2">
              <BeforeAfter item={canapeRealisation} />
              <div className="card flex flex-col justify-center p-6 sm:p-8">
                <p className="text-silk/85">
                  Ce canapé d&apos;angle a été nettoyé sur place par injection-extraction. Son tarif (95 €) entre dans
                  la grille affichée : canapé d&apos;angle dès 75 €, déplacement inclus.
                </p>
                <Link href="/realisations" className="btn-ghost mt-6 self-start">
                  Voir toutes les réalisations <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="methode-canape">
        <div className="container-page grid gap-5 md:grid-cols-3">
          <div className="md:col-span-3">
            <SectionHeading id="methode-canape" eyebrow="Méthode" title="Tissus, méthode et séchage" />
          </div>
          <article className="card p-6">
            <Check className="size-7 text-champagne" aria-hidden="true" />
            <h3 className="mt-3 font-semibold text-pearl">Tissus acceptés et précautions</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {fabrics.map((f) => (
                <li key={f} className="rounded-full bg-velvet px-3 py-1 text-xs text-silk/85">
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-silk/80">
              Canapé en cuir, tissu fragile ou étiquette d&apos;entretien particulière : signalez-le dans votre demande
              avec une photo, je vous dis si l&apos;injection-extraction est adaptée.
            </p>
          </article>
          <article className="card p-6">
            <Droplets className="size-7 text-champagne" aria-hidden="true" />
            <h3 className="mt-3 font-semibold text-pearl">Injection-extraction {equipment.extractor}</h3>
            <p className="mt-3 text-sm leading-relaxed text-silk/80">
              Un produit de nettoyage est injecté au cœur des fibres puis aspiré immédiatement avec la saleté
              dissoute, avec des produits professionnels Koch Chemie.
            </p>
          </article>
          <article className="card p-6">
            <Clock className="size-7 text-champagne" aria-hidden="true" />
            <h3 className="mt-3 font-semibold text-pearl">Séchage : {timings.drying} au toucher</h3>
            <p className="mt-3 text-sm leading-relaxed text-silk/80">
              Selon la saison : plus rapide par temps chaud et sec en été, plus long en hiver ou par temps froid.
              Aérez la pièce pour accélérer le séchage.
            </p>
          </article>
        </div>
      </section>

      <section className="section border-t border-marble/15 bg-velvet/25" aria-labelledby="faq-canape">
        <div className="container-page">
          <SectionHeading id="faq-canape" eyebrow="FAQ" title="Questions sur le nettoyage de canapé à domicile" center />
          <Faq items={canapeFaq} />
          <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/contact?service=canape" className="btn-primary">
              Demander un devis gratuit
            </Link>
            <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-onyx hover:bg-[#1fb957]">
              <WhatsAppIcon className="size-5" /> WhatsApp : réponse sous 2 h (lundi au samedi, 8h–20h)
            </a>
          </div>
          <p className="mt-6 text-center text-sm text-silk/80">
            <Truck className="mr-1 inline size-4 text-champagne" aria-hidden="true" />
            Matelas, tapis et chaises aussi :{" "}
            <Link href="/prestations-mobilier" className="font-semibold text-pearl underline underline-offset-4 hover:text-champagne">
              voir toutes les prestations mobilier
            </Link>
          </p>
        </div>
      </section>

      <CtaBand title="Votre canapé nettoyé chez vous" text="Envoyez 2 photos sur WhatsApp : je confirme le prix exact avant de venir. Réponse sous 2 h (lundi au samedi, 8h–20h), déplacement inclus." />
    </>
  );
}

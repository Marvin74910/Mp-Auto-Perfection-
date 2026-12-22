import Link from "next/link";
import { Clock, CircleCheck, Droplets, Flame, Hourglass, Wind, Zap } from "lucide-react";
import { AutoPricing } from "@/components/AutoPricing";
import { BeforeAfter } from "@/components/BeforeAfter";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Strengths } from "@/components/Strengths";
import { equipment, faq, realisations, site, timings } from "@/data/site";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const path = "/prestations-automobile";
const description =
  "Intérieur Simple à 70 € ou Complet à 110 € : sièges, tapis, vapeur, cuir, vitres. Intervention ~2h30 chez vous en 74, 01 et 73, déplacement inclus.";

export const metadata = pageMetadata({
  title: "Nettoyage intérieur voiture à domicile 74 : 70 € ou 110 €",
  description,
  path,
  absoluteTitle: true,
});

const techniques = [
  {
    icon: Droplets,
    title: `Injecteur-extracteur ${equipment.extractor}`,
    text: "Un shampoing est injecté au cœur des fibres puis aspiré avec la saleté : sièges et tapis retrouvent leur couleur d'origine.",
  },
  {
    icon: Zap,
    title: "Pistolet pneumatique Tornador",
    text: "L'air comprimé et le produit pulvérisés en rotation délogent la poussière des aérations, coutures, rails de sièges et recoins difficiles d'accès.",
  },
  {
    icon: Flame,
    title: "Nettoyage vapeur",
    text: "La vapeur sèche à haute température décolle les saletés incrustées et assainit sièges, moquettes et tapis sans produits agressifs.",
  },
  {
    icon: CircleCheck,
    title: "Cuir & alcantara — Koch Chemie",
    text: "Des produits professionnels adaptés à chaque matière pour nettoyer en profondeur sans abîmer.",
  },
  {
    icon: Wind,
    title: "Désinfection à l'ozone",
    text: "Nettoyage en profondeur à la vapeur et traitement à l'ozone pour assainir les textiles et aider à neutraliser les odeurs tenaces de tabac, d'animaux ou d'humidité.",
  },
];

const autoRealisations = realisations.filter((r) => r.category === "auto").slice(0, 2);

const autoFaq = faq.filter((f) => /ozone|Intérieur|eau|re-traité/.test(f.question));

export default function AutoPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("Nettoyage intérieur automobile à domicile", description, path)} />
      <JsonLd data={faqJsonLd(autoFaq)} />

      <PageHero
        breadcrumb={{ name: "Nettoyage intérieur auto", path }}
        eyebrow="Intérieur automobile · à domicile"
        title={
          <>
            Nettoyage intérieur de voiture à domicile : <span className="text-pearl">70 € ou 110 €</span>
          </>
        }
      >
        Deux formules simples et transparentes, déplacement inclus. J&apos;interviens sur votre parking, à la maison ou au
        travail, dans un rayon de {site.radiusKm} km autour de {site.baseCity} (Haute-Savoie, Ain et Savoie). Pas
        besoin de déposer la voiture au garage : comptez {timings.autoDuration} sur place, puis {timings.drying} de
        séchage pour les sièges lavés.
      </PageHero>

      <section className="section" aria-labelledby="comparatif">
        <div className="container-page">
          <SectionHeading id="comparatif" eyebrow="Comparatif" title="Intérieur Simple ou Intérieur Complet ?" center>
            Les deux cartes listent exactement les mêmes prestations : voyez d&apos;un coup d&apos;œil ce que comprend
            chaque formule.
          </SectionHeading>
          <AutoPricing />
          <div className="mt-12 grid gap-4 sm:grid-cols-2" role="group" aria-label="Durée et séchage">
            <div className="card flex gap-4 p-6">
              <Clock className="size-7 shrink-0 text-champagne" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-pearl">Durée d&apos;intervention : {timings.autoDuration}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silk/80">
                  Pour un véhicule, formule à 70 € comme à 110 €, {timings.autoDurationNote}. Vous gardez votre voiture
                  chez vous pendant toute l&apos;intervention.
                </p>
              </div>
            </div>
            <div className="card flex gap-4 p-6">
              <Hourglass className="size-7 shrink-0 text-champagne" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-pearl">Séchage des sièges : {timings.drying}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silk/80">
                  Après l&apos;injection-extraction, {timings.dryingNote}. Prévoyez de ne pas vous asseoir sur les sièges
                  lavés avant leur séchage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-marble/15 bg-velvet/25" aria-labelledby="techniques">
        <div className="container-page">
          <SectionHeading id="techniques" eyebrow="Savoir-faire" title="Des techniques de pro pour un intérieur vraiment propre" />
          <div className="grid gap-5 sm:grid-cols-2">
            {techniques.map((t) => (
              <article key={t.title} className="card flex gap-4 p-6">
                <t.icon className="size-7 shrink-0 text-pearl" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-pearl">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-silk/80">{t.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="garanties">
        <div className="container-page">
          <SectionHeading id="garanties" eyebrow="Garanties" title="Mes garanties pour votre voiture et votre canapé" />
          <Strengths />
        </div>
      </section>

      <section className="section border-t border-marble/15" aria-labelledby="real-auto">
        <div className="container-page">
          <SectionHeading id="real-auto" eyebrow="Réalisations" title="Avant / après : intérieurs nettoyés à domicile" />
          <div className="grid gap-5 md:grid-cols-2">
            {autoRealisations.map((r) => (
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

      <section className="section border-t border-marble/15 bg-velvet/25" aria-labelledby="faq-auto">
        <div className="container-page">
          <SectionHeading id="faq-auto" eyebrow="FAQ" title="Questions sur le nettoyage intérieur auto" center />
          <Faq items={autoFaq} />
        </div>
      </section>

      <CtaBand title="Votre devis gratuit pour l'Intérieur Complet" />
    </>
  );
}

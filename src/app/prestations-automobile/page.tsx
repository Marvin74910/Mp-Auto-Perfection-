import { CircleCheck, Droplets, Flame, Wind } from "lucide-react";
import { AutoPricing } from "@/components/AutoPricing";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Strengths } from "@/components/Strengths";
import { faq, site } from "@/data/site";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const path = "/prestations-automobile";
const description =
  "Nettoyage intérieur de voiture à domicile : Intérieur Simple 70 € ou Intérieur Complet 110 € (injecteur-extracteur, vapeur, cuir, ozone). Haute-Savoie, Ain, Savoie.";

export const metadata = pageMetadata({
  title: "Nettoyage intérieur voiture à domicile — 70 € ou 110 €",
  description,
  path,
});

const techniques = [
  {
    icon: Droplets,
    title: "Injecteur-extracteur Kärcher Puzzi",
    text: "Un shampoing est injecté au cœur des fibres puis aspiré avec la saleté : sièges et tapis retrouvent leur couleur d'origine.",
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
    text: "Si besoin, l'ozone neutralise les odeurs de tabac, d'animaux ou d'humidité et élimine bactéries et moisissures.",
  },
];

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
            Nettoyage intérieur de voiture à domicile en <span className="text-brand-500">Haute-Savoie, Ain et Savoie</span>
          </>
        }
      >
        Deux formules simples et transparentes. J&apos;interviens sur votre parking, à la maison ou au travail, dans un
        rayon de {site.radiusKm} km autour de {site.baseCity} : votre véhicule n&apos;est jamais immobilisé.
      </PageHero>

      <section className="section" aria-labelledby="comparatif">
        <div className="container-page">
          <SectionHeading id="comparatif" eyebrow="Comparatif" title="Intérieur Simple ou Intérieur Complet ?" center>
            Les deux cartes listent exactement les mêmes prestations : voyez d&apos;un coup d&apos;œil ce que comprend
            chaque formule.
          </SectionHeading>
          <AutoPricing />
        </div>
      </section>

      <section className="section border-t border-ink-700 bg-ink-900" aria-labelledby="techniques">
        <div className="container-page">
          <SectionHeading id="techniques" eyebrow="Savoir-faire" title="Des techniques de pro pour un intérieur vraiment propre" />
          <div className="grid gap-5 sm:grid-cols-2">
            {techniques.map((t) => (
              <article key={t.title} className="card flex gap-4 p-6">
                <t.icon className="size-7 shrink-0 text-brand-400" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold text-white">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{t.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="garanties">
        <div className="container-page">
          <SectionHeading id="garanties" eyebrow="Garanties" title="Vos garanties" />
          <Strengths />
        </div>
      </section>

      <section className="section border-t border-ink-700 bg-ink-900" aria-labelledby="faq-auto">
        <div className="container-page">
          <SectionHeading id="faq-auto" eyebrow="FAQ" title="Questions sur le nettoyage intérieur auto" center />
          <Faq items={autoFaq} />
        </div>
      </section>

      <CtaBand title="Réservez votre Intérieur Complet" />
    </>
  );
}

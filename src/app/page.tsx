import Link from "next/link";
import { ArrowRight, Car, Check, Sofa } from "lucide-react";
import { AutoPricing } from "@/components/AutoPricing";
import { AvisClients } from "@/components/AvisClients";
import { BeforeAfter } from "@/components/BeforeAfter";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { FurnitureGrid } from "@/components/FurnitureGrid";
import { JsonLd } from "@/components/JsonLd";
import { Process } from "@/components/Process";
import { SectionHeading } from "@/components/SectionHeading";
import { Strengths } from "@/components/Strengths";
import { ZonesOverview } from "@/components/ZonesOverview";
import { autoFormulas, realisations, site } from "@/data/site";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Nettoyage voiture et canapé à domicile (74, 01, 73)",
  description:
    "Intérieur voiture dès 70 €, canapé dès 45 € (déplacement inclus, devis gratuit sur photo). Intervention à 50 km autour de Saint-Germain-sur-Rhône.",
  path: "/",
  absoluteTitle: true,
});

const complet = autoFormulas.find((f) => f.highlighted) ?? autoFormulas[0];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd()} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-velvet via-velvet/70 to-onyx">
        <div
          className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-48 left-1/2 h-[28rem] w-[56rem] -translate-x-1/2 rounded-full bg-champagne/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-page relative grid gap-10 py-12 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14 lg:py-24">
          <div>
            <p className="eyebrow mb-5">
              <span className="size-1.5 rounded-full bg-champagne" aria-hidden="true" />
              {site.baseCity} · rayon {site.radiusKm} km
            </p>
            <h1 className="font-display text-[2rem] leading-[1.1] font-black tracking-tight text-balance text-pearl sm:text-5xl lg:text-[3.4rem]">
              Nettoyage de voiture et de canapé{" "}
              <span className="text-pearl">à domicile</span> en Haute-Savoie, Ain et Savoie
            </h1>
            <p className="lead mt-6 max-w-xl">
              Sièges, moquettes, canapés, matelas, tapis : je remets à neuf vos textiles{" "}
              <strong className="font-semibold text-pearl">directement chez vous</strong>, avec du matériel
              professionnel Kärcher Puzzi 8/1, vapeur et ozone. Déplacement inclus dans un rayon de {site.radiusKm} km,{" "}
              {site.responseTime}.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={`/contact?service=${complet.id}`} className="btn-primary px-6 py-4 text-base">
                Réserver un créneau (devis gratuit)
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/contact?service=canape" className="btn-secondary px-6 py-4 text-base">
                Devis canapé / matelas gratuit (dès 45 €)
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-silk/80">
              {["Satisfait ou re-traité gratuitement", "Produits Koch Chemie", "Devis gratuit & sans engagement"].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <Check className="size-4 text-champagne" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <Link
              href="/prestations-automobile"
              className="group card relative overflow-hidden p-6 transition-colors hover:border-champagne/60 sm:p-7"
            >
              <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-champagne/15 blur-2xl" aria-hidden="true" />
              <Car className="size-8 text-champagne" aria-hidden="true" />
              <p className="mt-4 font-display text-xl font-bold text-pearl">Intérieur automobile</p>
              <p className="mt-1 text-sm text-silk/80">
                2 formules claires : {complet.name} {complet.price} € ou Intérieur Simple, à domicile ou au travail.
              </p>
              <p className="mt-5 flex items-baseline gap-2">
                <span className="text-sm text-silk/70">à partir de</span>
                <span className="font-display text-3xl font-black text-pearl">70 €</span>
                <span className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-pearl group-hover:gap-2">
                  Voir les formules <ArrowRight className="size-4 transition-all" aria-hidden="true" />
                </span>
              </p>
            </Link>
            <Link
              href="/prestations-mobilier"
              className="group card relative overflow-hidden p-6 transition-colors hover:border-champagne/60 sm:p-7"
            >
              <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-champagne/10 blur-2xl" aria-hidden="true" />
              <Sofa className="size-8 text-champagne" aria-hidden="true" />
              <p className="mt-4 font-display text-xl font-bold text-pearl">Canapés, matelas & tapis</p>
              <p className="mt-1 text-sm text-silk/80">Injection-extraction et vapeur contre taches et odeurs, déplacement inclus.</p>
              <p className="mt-5 flex items-baseline gap-2">
                <span className="text-sm text-silk/70">à partir de</span>
                <span className="font-display text-3xl font-black text-pearl">45 €</span>
                <span className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-pearl group-hover:gap-2">
                  Découvrir <ArrowRight className="size-4 transition-all" aria-hidden="true" />
                </span>
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* RÉASSURANCE */}
      <section className="border-y border-marble/15 bg-velvet/25 py-12 sm:py-16" aria-labelledby="pourquoi">
        <div className="container-page">
          <h2 id="pourquoi" className="sr-only">
            Pourquoi choisir MP Auto Perfection
          </h2>
          <Strengths />
          <p className="mt-8 text-center text-sm text-silk/70">
            Qui intervient chez vous ?{" "}
            <Link href="/qui-suis-je" className="font-semibold text-silk underline underline-offset-4 hover:text-pearl">
              Découvrez qui je suis
            </Link>
          </p>
        </div>
      </section>

      {/* AUTO */}
      <section className="section" aria-labelledby="formules-auto">
        <div className="container-page">
          <SectionHeading id="formules-auto" eyebrow="Intérieur automobile" title="Nettoyage intérieur de voiture à domicile : 2 formules" center>
            Comparez ligne par ligne : l&apos;Intérieur Complet traite en profondeur les taches et les odeurs que la
            simple aspiration ne retire pas.
          </SectionHeading>
          <AutoPricing />
        </div>
      </section>

      {/* AVIS CLIENTS */}
      <AvisClients />

      {/* MOBILIER */}
      <section className="section border-t border-marble/15 bg-velvet/25" aria-labelledby="mobilier">
        <div className="container-page">
          <SectionHeading id="mobilier" eyebrow="Ameublement textile" title="Nettoyage de canapés, matelas, tapis et chaises à domicile" center>
            Le même matériel professionnel que pour l&apos;automobile, au service de votre intérieur. Prix de départ
            affichés, déplacement inclus : envoyez 2 photos et je confirme le prix exact avant de venir.
          </SectionHeading>
          <FurnitureGrid />
        </div>
      </section>

      {/* PROCESS */}
      <section className="section" aria-labelledby="comment">
        <div className="container-page">
          <SectionHeading id="comment" eyebrow="Simple & rapide" title="Comment se déroule un nettoyage à domicile ?" />
          <Process />
        </div>
      </section>

      {/* RÉALISATIONS */}
      <section className="section border-t border-marble/15 bg-velvet/25" aria-labelledby="avant-apres">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading id="avant-apres" eyebrow="Réalisations" title="Avant / après : le résultat parle de lui-même" />
            <Link href="/realisations" className="btn-ghost mb-10 shrink-0 sm:mb-14">
              Toutes les réalisations <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[...realisations.filter((r) => r.category === "auto").slice(0, 2), realisations.find((r) => r.category === "mobilier")]
              .filter((r) => r !== undefined)
              .map((r, i) => (
                <BeforeAfter key={`real-${i}`} item={r} />
              ))}
          </div>
        </div>
      </section>

      {/* ZONES */}
      <section className="section" aria-labelledby="zones">
        <div className="container-page">
          <SectionHeading id="zones" eyebrow="Zones d'intervention" title="Intervention à domicile dans le 74, le 01 et le 73">
            De Seyssel à Valserhône, de Frangy à Rumilly, et jusqu&apos;à Annecy, Gex ou Aix-les-Bains : je me déplace chez vous dans un rayon de {site.radiusKm} km
            autour de {site.baseCity}.
          </SectionHeading>
          <ZonesOverview />
        </div>
      </section>

      {/* FAQ */}
      <section className="section border-t border-marble/15 bg-velvet/25" aria-labelledby="faq">
        <div className="container-page">
          <SectionHeading id="faq" eyebrow="FAQ" title="Questions fréquentes" center />
          <Faq />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

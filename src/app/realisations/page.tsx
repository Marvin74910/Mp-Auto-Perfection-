import { BeforeAfter } from "@/components/BeforeAfter";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { realisations } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

const path = "/realisations";

export const metadata = pageMetadata({
  title: "Réalisations avant / après — intérieur auto & canapés",
  description:
    "Photos avant / après de nettoyages intérieurs de voitures, canapés, matelas et tapis réalisés à domicile en Haute-Savoie, Ain et Savoie par MP Auto Perfection.",
  path,
});

export default function RealisationsPage() {
  const auto = realisations.filter((r) => r.category === "auto");
  const mobilier = realisations.filter((r) => r.category === "mobilier");
  return (
    <>
      <PageHero
        breadcrumb={{ name: "Réalisations", path }}
        eyebrow="Avant / après"
        title="Réalisations : nettoyage intérieur auto et canapés avant / après"
      >
        Quelques exemples de remises à neuf réalisées à domicile. Les photos parlent d&apos;elles-mêmes.
      </PageHero>

      <section className="section" aria-labelledby="real-auto">
        <div className="container-page">
          <SectionHeading id="real-auto" eyebrow="Automobile" title="Intérieurs de véhicules" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {auto.map((r) => (
              <BeforeAfter key={r.title} item={r} />
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-marble/15 bg-velvet/25" aria-labelledby="real-mobilier">
        <div className="container-page">
          <SectionHeading id="real-mobilier" eyebrow="Mobilier" title="Canapés, matelas & tapis" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mobilier.map((r) => (
              <BeforeAfter key={r.title} item={r} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Le prochain avant / après, c'est le vôtre ?" />
    </>
  );
}

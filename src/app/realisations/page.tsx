import { BeforeAfter } from "@/components/BeforeAfter";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { realisations } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

const path = "/realisations";

export const metadata = pageMetadata({
  title: "Avant / après : nettoyage de voiture et canapé (74, 01, 73)",
  description:
    "Photos avant / après brutes : DS7, Fiat Panda, Audi A4, Dacia Duster et canapé d'angle nettoyés à domicile en 74, 01 et 73. Devis gratuit.",
  path,
  absoluteTitle: true,
});

export default function RealisationsPage() {
  const auto = realisations.filter((r) => r.category === "auto");
  const mobilier = realisations.filter((r) => r.category === "mobilier");
  return (
    <>
      <PageHero
        breadcrumb={{ name: "Réalisations", path }}
        eyebrow="Avant / après"
        title="Avant / après : voitures et canapé nettoyés à domicile"
      >
        Des interventions réelles, avec la commune, la formule et le tarif facturé. Les photos sont brutes, non
        retouchées.
      </PageHero>

      <section className="section" aria-labelledby="real-auto">
        <div className="container-page">
          <SectionHeading id="real-auto" eyebrow="Automobile" title="Intérieurs de véhicules" />
          <div className="grid gap-5 sm:grid-cols-2">
            {auto.map((r) => (
              <BeforeAfter key={r.title} item={r} />
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-marble/15 bg-velvet/25" aria-labelledby="real-mobilier">
        <div className="container-page">
          <SectionHeading id="real-mobilier" eyebrow="Mobilier" title="Canapés" />
          <div className="grid gap-5 sm:grid-cols-2">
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

import Link from "next/link";
import { CalendarDays, Clock, ExternalLink, MapPin, Phone, ShieldCheck, Wrench } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { equipment, links, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

const path = "/qui-suis-je";

export const metadata = pageMetadata({
  title: "Qui suis-je ? Marvin Pretotto, fondateur de MP Auto Perfection",
  description:
    "Marvin Pretotto a créé MP Auto Perfection le 1er août 2025 : nettoyage de voiture et de canapé à domicile, 50 km autour de Saint-Germain-sur-Rhône.",
  path,
  absoluteTitle: true,
});

const tools = [
  `Injecteur-extracteur ${equipment.extractor}`,
  `Pistolet pneumatique Tornador`,
  `Nettoyeur vapeur`,
  `Générateur d'ozone`,
  `Produits Koch Chemie`,
];

export default function AboutPage() {
  return (
    <>
      <PageHero breadcrumb={{ name: "Qui suis-je ?", path }} eyebrow={`Fondateur de ${site.name}`} title="Qui suis-je ? Marvin Pretotto, à votre service">
        Je m&apos;appelle {site.legal.ownerName}. J&apos;ai créé {site.name} le {site.founded.label} pour nettoyer
        l&apos;intérieur des voitures et les textiles d&apos;ameublement directement chez mes clients, en Haute-Savoie,
        dans l&apos;Ain et en Savoie.
      </PageHero>

      <section className="section" aria-labelledby="engagements">
        <div className="container-page">
          <SectionHeading id="engagements" eyebrow="En bref" title="Mon entreprise, mon matériel, mes engagements" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <article className="card p-6">
              <CalendarDays className="size-7 text-champagne" aria-hidden="true" />
              <h3 className="mt-3 font-semibold text-pearl">Créée le {site.founded.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-silk/80">
                {site.name} est une micro-entreprise : {site.legal.ownerName}, {site.legal.status}. C&apos;est moi qui
                réponds à vos messages et moi qui interviens chez vous.
              </p>
            </article>
            <article className="card p-6">
              <Wrench className="size-7 text-champagne" aria-hidden="true" />
              <h3 className="mt-3 font-semibold text-pearl">Mon matériel professionnel</h3>
              <ul className="mt-2 space-y-1 text-sm text-silk/80">
                {tools.map((t) => (
                  <li key={t}>• {t}</li>
                ))}
              </ul>
            </article>
            <article className="card p-6">
              <MapPin className="size-7 text-champagne" aria-hidden="true" />
              <h3 className="mt-3 font-semibold text-pearl">Ma zone d&apos;intervention</h3>
              <p className="mt-2 text-sm leading-relaxed text-silk/80">
                {site.radiusKm} km autour de {site.baseCity} ({site.basePostalCode}), {site.travelIncluded} :
                Haute-Savoie (74), Ain (01) et Savoie (73).{" "}
                <Link href="/zones-intervention" className="font-semibold text-pearl underline underline-offset-4 hover:text-champagne">
                  Voir les communes
                </Link>
              </p>
            </article>
            <article className="card p-6">
              <Clock className="size-7 text-champagne" aria-hidden="true" />
              <h3 className="mt-3 font-semibold text-pearl">Horaires : lundi au samedi, 8h–20h</h3>
              <p className="mt-2 text-sm leading-relaxed text-silk/80">
                {site.hours}. Je réponds à vos demandes sous 2 h, par téléphone, WhatsApp ou via le formulaire de devis.
              </p>
            </article>
            <article className="card p-6">
              <ShieldCheck className="size-7 text-champagne" aria-hidden="true" />
              <h3 className="mt-3 font-semibold text-pearl">Garantie reprise gratuite</h3>
              <p className="mt-2 text-sm leading-relaxed text-silk/80">
                Satisfait ou re-traité gratuitement : si un détail ne vous convient pas, je reviens le reprendre sans
                frais.
              </p>
            </article>
            <article className="card p-6">
              <Phone className="size-7 text-champagne" aria-hidden="true" />
              <h3 className="mt-3 font-semibold text-pearl">Me contacter</h3>
              <p className="mt-2 text-sm leading-relaxed text-silk/80">
                {site.name} — <a href={links.tel} className="font-semibold text-pearl hover:text-champagne">{site.phoneDisplay}</a>
                <br />
                Zone : Haute-Savoie (74), Ain (01), Savoie (73)
              </p>
              <a
                href={site.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-pearl underline underline-offset-4 hover:text-champagne"
              >
                Ma fiche et mes avis Google <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </article>
          </div>
          <p className="mt-10 text-sm text-silk/80">
            Découvrez mes prestations :{" "}
            <Link href="/prestations-automobile" className="font-semibold text-pearl underline underline-offset-4 hover:text-champagne">
              nettoyage intérieur auto (70 € / 110 €)
            </Link>{" "}
            et{" "}
            <Link href="/prestations-mobilier" className="font-semibold text-pearl underline underline-offset-4 hover:text-champagne">
              canapés, matelas, tapis et chaises (dès 14 €)
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBand title="Parlons de votre voiture ou de votre canapé" />
    </>
  );
}

import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { QuoteForm, QuoteFormWithParams } from "@/components/QuoteForm";
import { furniturePriceNotes, furniturePrices, links, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

const path = "/contact";

export const metadata = pageMetadata({
  title: "Devis gratuit — nettoyage intérieur auto & canapé à domicile",
  description: `Demandez votre devis gratuit : nettoyage intérieur auto (70 € / 110 €), canapé, matelas, tapis, chaises. Appel, WhatsApp ou formulaire — ${site.phoneDisplay}.`,
  path,
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb={{ name: "Contact & devis", path }}
        eyebrow="Devis gratuit & sans engagement"
        title="Demande de devis gratuit pour un nettoyage à domicile"
      >
        Intérieur auto, canapé, matelas, tapis ou chaises : décrivez votre besoin, {site.responseTime}.
      </PageHero>

      <section className="section" aria-labelledby="formulaire">
        <div className="container-page grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          <div>
            <h2 id="formulaire" className="section-title mb-6 text-2xl sm:text-3xl">
              Votre demande de devis
            </h2>
            <Suspense fallback={<QuoteForm />}>
              <QuoteFormWithParams />
            </Suspense>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28" aria-labelledby="coordonnees">
            <h2 id="coordonnees" className="section-title text-2xl sm:text-3xl">
              Coordonnées
            </h2>
            <a href={links.tel} className="card flex items-center gap-4 p-5 hover:border-champagne/60">
              <Phone className="size-6 text-champagne" aria-hidden="true" />
              <span>
                <span className="block text-xs text-silk/70">Téléphone</span>
                <span className="font-semibold text-pearl">{site.phoneDisplay}</span>
              </span>
            </a>
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="card flex items-center gap-4 p-5 hover:border-[#25D366]/60"
            >
              <WhatsAppIcon className="size-6 text-[#25D366]" />
              <span>
                <span className="block text-xs text-silk/70">WhatsApp — envoyez vos photos</span>
                <span className="font-semibold text-pearl">{site.phoneDisplay}</span>
              </span>
            </a>
            <a href={links.mail} className="card flex items-center gap-4 p-5 hover:border-champagne/60">
              <Mail className="size-6 shrink-0 text-champagne" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-xs text-silk/70">E-mail</span>
                <span className="block font-semibold break-all text-pearl">{site.email}</span>
              </span>
            </a>
            <div className="card flex items-center gap-4 p-5">
              <MapPin className="size-6 shrink-0 text-champagne" aria-hidden="true" />
              <span>
                <span className="block text-xs text-silk/70">Zone d&apos;intervention</span>
                <span className="font-semibold text-pearl">
                  {site.radiusKm} km autour de {site.baseCity} ({site.basePostalCode})
                </span>
                <span className="block text-sm text-silk/80">Haute-Savoie · Ain · Savoie</span>
              </span>
            </div>
            <div className="card flex items-center gap-4 p-5">
              <Clock className="size-6 shrink-0 text-champagne" aria-hidden="true" />
              <span>
                <span className="block text-xs text-silk/70">Horaires</span>
                <span className="font-semibold text-pearl">Du lundi au samedi, 8h00 – 20h00</span>
                <span className="block text-sm text-silk/80">Fermé le dimanche</span>
              </span>
            </div>
            <div className="card p-5">
              <h3 className="font-semibold text-pearl">Prix de départ textile</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-silk/85">
                {furniturePrices.map((p) => (
                  <li key={p.id} className="flex justify-between gap-3">
                    <span>
                      {p.label}
                      {p.unit ? ` (${p.unit})` : ""}
                    </span>
                    <span className="shrink-0 font-semibold text-pearl">à partir de {p.price} €</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-silk/70">
                {furniturePriceNotes.travel} {furniturePriceNotes.cta}
              </p>
            </div>
            <ul className="space-y-2 pt-2 text-sm text-silk/80">
              <li className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-champagne" aria-hidden="true" /> Satisfait ou re-traité gratuitement
              </li>
              <li className="flex items-center gap-2">
                <Clock className="size-4 text-champagne" aria-hidden="true" /> Réponse sous 2 h (lundi au samedi, 8h–20h), déplacement inclus
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}

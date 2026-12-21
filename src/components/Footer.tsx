import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { furnitureServices, links, mainCityNames, navigation, site } from "@/data/site";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-marble/15 bg-onyx pb-28 md:pb-0">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo variant="full" />
          <p className="text-sm leading-relaxed text-silk/80">
            Nettoyage professionnel à domicile de l&apos;intérieur des véhicules et de l&apos;ameublement
            textile, dans un rayon de {site.radiusKm} km autour de {site.baseCity} ({site.basePostalCode}).
          </p>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold text-pearl">Prestations</p>
          <ul className="space-y-2.5 text-sm text-silk/80">
            <li>
              <Link href="/prestations-automobile" className="hover:text-pearl">
                Nettoyage intérieur auto
              </Link>
            </li>
            {furnitureServices.map((s) => (
              <li key={s.id}>
                <Link
                  href={s.id === "canape" ? "/nettoyage-canape-a-domicile-annecy" : `/prestations-mobilier#${s.id}`}
                  className="hover:text-pearl"
                >
                  Nettoyage {s.name.toLowerCase()}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold text-pearl">Zones d&apos;intervention</p>
          <p className="text-sm leading-relaxed text-silk/80">
            Haute-Savoie (74), Ain (01) et Savoie (73) : {mainCityNames.join(", ")}…
          </p>
          <Link href="/zones-intervention" className="mt-3 inline-block text-sm font-semibold text-pearl hover:text-champagne">
            Voir toutes les communes →
          </Link>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold text-pearl">Contact</p>
          <ul className="space-y-3 text-sm text-silk">
            <li>
              <a href={links.tel} className="inline-flex items-center gap-2 hover:text-pearl">
                <Phone className="size-4 text-champagne" aria-hidden="true" /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-pearl">
                <WhatsAppIcon className="size-4 text-[#25D366]" /> WhatsApp
              </a>
            </li>
            <li>
              <a href={links.mail} className="inline-flex items-center gap-2 break-all hover:text-pearl">
                <Mail className="size-4 shrink-0 text-champagne" aria-hidden="true" /> {site.email}
              </a>
            </li>
            <li className="flex items-center gap-2 text-silk/80">
              <Clock className="size-4 shrink-0 text-champagne" aria-hidden="true" /> {site.hours} · {site.responseTime}
            </li>
            <li className="inline-flex items-start gap-2 text-silk/80">
              <MapPin className="mt-0.5 size-4 shrink-0 text-champagne" aria-hidden="true" />
              {site.baseCity} ({site.basePostalCode}) — intervention à domicile
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-marble/15">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-silk/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. Tous droits réservés.
          </p>
          <nav aria-label="Liens secondaires">
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {navigation.slice(1).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-pearl">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/qui-suis-je" className="hover:text-pearl">
                  Qui suis-je ?
                </Link>
              </li>
              <li>
                <a href={site.googleBusinessUrl} target="_blank" rel="noopener noreferrer" className="hover:text-pearl">
                  Avis Google
                </a>
              </li>
              <li>
                <Link href="/mentions-legales" className="hover:text-pearl">
                  Mentions légales & confidentialité
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { furnitureServices, links, mainCityNames, navigation, site } from "@/data/site";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-anthracite bg-sable pb-28 md:pb-0">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="text-sm leading-relaxed text-blanc/70">
            Nettoyage professionnel à domicile de l&apos;intérieur des véhicules et de l&apos;ameublement
            textile, dans un rayon de {site.radiusKm} km autour de {site.baseCity} ({site.basePostalCode}).
          </p>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold text-blanc">Prestations</p>
          <ul className="space-y-2.5 text-sm text-blanc/70">
            <li>
              <Link href="/prestations-automobile" className="hover:text-blanc">
                Nettoyage intérieur auto
              </Link>
            </li>
            {furnitureServices.map((s) => (
              <li key={s.id}>
                <Link href="/prestations-mobilier" className="hover:text-blanc">
                  Nettoyage {s.name.toLowerCase()}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold text-blanc">Zones d&apos;intervention</p>
          <p className="text-sm leading-relaxed text-blanc/70">
            Haute-Savoie (74), Ain (01) et Savoie (73) : {mainCityNames.join(", ")}…
          </p>
          <Link href="/zones-intervention" className="mt-3 inline-block text-sm font-semibold text-blanc hover:text-blanc/75">
            Voir toutes les communes →
          </Link>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold text-blanc">Contact</p>
          <ul className="space-y-3 text-sm text-blanc/85">
            <li>
              <a href={links.tel} className="inline-flex items-center gap-2 hover:text-blanc">
                <Phone className="size-4 text-quartz" aria-hidden="true" /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-blanc">
                <WhatsAppIcon className="size-4 text-quartz" /> WhatsApp
              </a>
            </li>
            <li>
              <a href={links.mail} className="inline-flex items-center gap-2 break-all hover:text-blanc">
                <Mail className="size-4 shrink-0 text-quartz" aria-hidden="true" /> {site.email}
              </a>
            </li>
            <li className="inline-flex items-start gap-2 text-blanc/70">
              <MapPin className="mt-0.5 size-4 shrink-0 text-quartz" aria-hidden="true" />
              {site.baseCity} ({site.basePostalCode}) — intervention à domicile
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-anthracite">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-poussiere sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. Tous droits réservés.
          </p>
          <nav aria-label="Liens secondaires">
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {navigation.slice(1).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-blanc">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/mentions-legales" className="hover:text-blanc">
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

import Link from "next/link";
import { Phone } from "lucide-react";
import { links, site } from "@/data/site";
import { WhatsAppIcon } from "./icons";

export function CtaBand({
  title = "Prêt à retrouver un intérieur comme neuf ?",
  text = "Devis gratuit et sans engagement, réponse rapide. J'interviens chez vous dans un rayon de 50 km autour de Saint-Germain-sur-Rhône.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="section" aria-labelledby="cta-title">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl border border-brand-500/40 bg-gradient-to-br from-brand-700 via-brand-600 to-ink-900 px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="relative">
            <h2 id="cta-title" className="font-display text-3xl font-bold text-balance text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/85 text-pretty">{text}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/contact" className="btn bg-white text-ink-950 hover:bg-zinc-100">
                Demander mon devis gratuit
              </Link>
              <a href={links.tel} className="btn border border-white/30 bg-white/10 text-white hover:bg-white/20">
                <Phone className="size-4" aria-hidden="true" /> {site.phoneDisplay}
              </a>
              <a
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn border border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

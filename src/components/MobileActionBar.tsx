import Link from "next/link";
import { FileText, Phone } from "lucide-react";
import { links } from "@/data/site";
import { WhatsAppIcon } from "./icons";

/** Barre d'action fixe en bas de l'écran, uniquement sur mobile. */
export function MobileActionBar() {
  return (
    <nav aria-label="Actions rapides" className="fixed inset-x-0 bottom-0 z-50 border-t border-marble/15 bg-onyx/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-3 gap-2 px-3 py-2.5">
        <Link
          href="/contact"
          className="flex min-h-12 flex-col items-center justify-center rounded-xl bg-champagne text-xs font-semibold text-onyx"
        >
          <FileText className="mb-0.5 size-5" aria-hidden="true" />
          Devis
        </Link>
        <a
          href={links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 flex-col items-center justify-center rounded-xl bg-[#25D366] text-xs font-semibold text-onyx"
        >
          <WhatsAppIcon className="mb-0.5 size-5" />
          WhatsApp
        </a>
        <a
          href={links.tel}
          className="flex min-h-12 flex-col items-center justify-center rounded-xl border border-marble/30 bg-velvet text-xs font-semibold text-pearl"
        >
          <Phone className="mb-0.5 size-5" aria-hidden="true" />
          Appeler
        </a>
      </div>
    </nav>
  );
}

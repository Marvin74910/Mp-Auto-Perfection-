import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import logoFull from "../../public/brand/logo-full.png";
import logoMark from "../../public/brand/logo-mark.png";

/**
 * Logo officiel (PNG à fond transparent, généré depuis le logo fourni).
 * - variant "header" : emblème voiture + MP, suivi du nom en texte (lisible même en petit)
 * - variant "full"   : logo complet empilé (pied de page)
 * Servis tels quels (`unoptimized`) : fichiers légers, déjà dimensionnés pour rester nets en Retina (3x).
 */
export function Logo({ variant = "header", className = "" }: { variant?: "header" | "full"; className?: string }) {
  if (variant === "full") {
    return (
      <Link href="/" className={`inline-block ${className}`} aria-label={`${site.name} — accueil`}>
        <Image src={logoFull} alt={`Logo ${site.name}, nettoyage intérieur auto et canapé à domicile`} unoptimized className="h-auto w-44 object-contain sm:w-48" />
      </Link>
    );
  }
  return (
    <Link href="/" className={`group inline-flex shrink-0 items-center gap-3 ${className}`} aria-label={`${site.name} — accueil`}>
      <Image
        src={logoMark}
        alt={`Logo ${site.name}`}
        priority
        unoptimized
        className="h-9 w-auto shrink-0 object-contain sm:h-10 lg:h-11"
      />
      <span className="leading-tight whitespace-nowrap lg:hidden xl:block">
        <span className="block font-display text-[15px] font-bold tracking-[0.12em] text-silk uppercase sm:text-base">
          Auto Perfection
        </span>
        <span className="block text-[10px] font-medium tracking-wide text-silk/70 uppercase sm:text-[11px]">
          Intérieur auto & textile
        </span>
      </span>
    </Link>
  );
}

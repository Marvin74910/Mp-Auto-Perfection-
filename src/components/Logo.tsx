import Link from "next/link";
import { site } from "@/data/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label={`${site.name} — accueil`}>
      <span className="grid size-10 place-items-center rounded-xl bg-blanc font-display text-base font-black tracking-tight text-noir">
        MP
      </span>
      <span className="leading-tight">
        <span className="block font-display text-base font-bold tracking-tight text-blanc">
          MP Auto <span className="text-blanc">Perfection</span>
        </span>
        <span className="block text-[11px] font-medium tracking-wide text-poussiere uppercase">
          Intérieur auto & textile
        </span>
      </span>
    </Link>
  );
}

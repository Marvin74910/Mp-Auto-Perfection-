import Link from "next/link";
import { site } from "@/data/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label={`${site.name} — accueil`}>
      <span className="grid size-10 place-items-center rounded-xl bg-brand-500 font-display text-base font-black tracking-tight text-white shadow-lg shadow-brand-500/30">
        MP
      </span>
      <span className="leading-tight">
        <span className="block font-display text-base font-bold tracking-tight text-white">
          MP Auto <span className="text-brand-400">Perfection</span>
        </span>
        <span className="block text-[11px] font-medium tracking-wide text-zinc-500 uppercase">
          Intérieur auto & textile
        </span>
      </span>
    </Link>
  );
}

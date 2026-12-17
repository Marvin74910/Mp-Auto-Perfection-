import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

/** En-tête des pages internes : fil d'Ariane (+ JSON-LD) et unique <h1>. */
export function PageHero({
  breadcrumb,
  eyebrow,
  title,
  children,
}: {
  breadcrumb: { name: string; path: string };
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  const crumbs = [{ name: "Accueil", path: "/" }, breadcrumb];
  return (
    <section className="relative overflow-hidden border-b border-marble/15 bg-gradient-to-b from-velvet to-velvet/40">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-champagne/10 blur-3xl" aria-hidden="true" />
      <div className="container-page relative py-12 sm:py-20">
        <nav aria-label="Fil d'Ariane" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1 text-xs text-silk/70">
            <li>
              <Link href="/" className="hover:text-pearl">
                Accueil
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3" />
            </li>
            <li aria-current="page" className="text-silk">
              {breadcrumb.name}
            </li>
          </ol>
        </nav>
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="max-w-4xl font-display text-3xl leading-tight font-black tracking-tight text-balance text-pearl sm:text-5xl">
          {title}
        </h1>
        {children && <div className="lead mt-5 max-w-3xl">{children}</div>}
      </div>
    </section>
  );
}

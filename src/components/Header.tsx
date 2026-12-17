"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { links, navigation, site } from "@/data/site";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-marble/10 bg-onyx/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        <Logo />

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.slice(1).map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative block rounded-lg px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-colors xl:px-3 ${
                      active ? "text-pearl" : "text-silk/80 hover:text-pearl"
                    }`}
                  >
                    {item.label}
                    {active && <span className="absolute bottom-0.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-champagne" aria-hidden="true" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={links.tel}
            aria-label={`Appeler le ${site.phoneDisplay}`}
            className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold whitespace-nowrap text-pearl hover:text-champagne md:inline-flex"
          >
            <Phone className="size-4 text-champagne" aria-hidden="true" />
            <span className="lg:hidden xl:inline">{site.phoneDisplay}</span>
          </a>
          <Link href="/contact" className="btn-primary hidden min-h-10 px-4 py-2 text-sm whitespace-nowrap sm:inline-flex sm:text-sm">
            Devis gratuit
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="grid size-11 place-items-center rounded-xl border border-marble/15 text-pearl lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Menu mobile" className="border-t border-marble/15 bg-onyx lg:hidden">
          <ul className="container-page flex flex-col py-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`flex min-h-12 items-center rounded-lg px-3 text-base font-medium ${
                    pathname === item.href ? "bg-velvet text-pearl" : "text-silk"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

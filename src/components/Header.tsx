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
    <header className="sticky top-0 z-40 border-b border-anthracite/70 bg-noir/85 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-20">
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
                    className={`relative block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      active ? "text-blanc" : "text-blanc/70 hover:text-blanc"
                    }`}
                  >
                    {item.label}
                    {active && <span className="absolute bottom-0.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-blanc" aria-hidden="true" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={links.tel}
            className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-blanc hover:text-blanc md:inline-flex"
          >
            <Phone className="size-4 text-blanc" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
          <Link href="/contact" className="btn-primary hidden min-h-10 px-4 py-2 text-sm sm:inline-flex sm:text-sm">
            Devis gratuit
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="grid size-11 place-items-center rounded-xl border border-anthracite text-blanc lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Menu mobile" className="border-t border-anthracite bg-noir lg:hidden">
          <ul className="container-page flex flex-col py-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`flex min-h-12 items-center rounded-lg px-3 text-base font-medium ${
                    pathname === item.href ? "bg-anthracite text-blanc" : "text-blanc/85"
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

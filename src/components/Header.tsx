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
    <header className="sticky top-0 z-40 border-b border-ink-700/70 bg-ink-950/85 backdrop-blur-xl">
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
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      active ? "text-white" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                    {active && <span className="mx-auto mt-0.5 block h-0.5 w-4 rounded-full bg-brand-500" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={links.tel}
            className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-zinc-200 hover:text-white md:inline-flex"
          >
            <Phone className="size-4 text-brand-400" aria-hidden="true" />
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
            className="grid size-11 place-items-center rounded-xl border border-ink-700 text-zinc-200 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Menu mobile" className="border-t border-ink-700 bg-ink-950 lg:hidden">
          <ul className="container-page flex flex-col py-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`flex min-h-12 items-center rounded-lg px-3 text-base font-medium ${
                    pathname === item.href ? "bg-ink-800 text-white" : "text-zinc-300"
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

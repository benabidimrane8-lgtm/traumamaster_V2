"use client";

import Link from "next/link";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { ActivitySquare, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#methode", label: "Méthode" },
  { href: "#fonctionnalites", label: "Fonctionnalités" },
  { href: "#categories", label: "Catégories" },
  { href: "#cas-cliniques", label: "Cas cliniques" },
];

export function MarketingNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-ink/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex size-8 items-center justify-center rounded-lg bg-clinical-blue/15 text-clinical-blue transition-colors group-hover:bg-clinical-blue/25">
            <ActivitySquare className="size-4.5" />
          </span>
          <span className="font-display text-lg tracking-tight text-paper">
            TraumaMaster
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-steel transition-colors hover:text-paper"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ButtonLink href="/login" variant="ghost" size="sm">
            Connexion
          </ButtonLink>
          <ButtonLink href="/register" variant="primary" size="sm">
            Commencer
          </ButtonLink>
        </div>

        <button
          className="md:hidden text-paper"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/[0.06] bg-ink px-6 py-6 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm text-steel transition-colors hover:text-paper"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-3 border-t border-white/[0.06] pt-4">
              <ButtonLink href="/login" variant="outline" size="sm" className="w-full">
                Connexion
              </ButtonLink>
              <ButtonLink href="/register" variant="primary" size="sm" className="w-full">
                Commencer
              </ButtonLink>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

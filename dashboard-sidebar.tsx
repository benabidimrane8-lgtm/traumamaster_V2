"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";
import {
  ActivitySquare,
  LayoutDashboard,
  FileStack,
  Zap,
  Scan,
  Library,
  User,
  ShieldCheck,
  LogOut,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/cases", label: "Cas cliniques", icon: FileStack },
  { href: "/quiz", label: "Quiz rapide", icon: Zap },
  { href: "/radiology", label: "Interprétation radio", icon: Scan },
  { href: "/library", label: "Bibliothèque", icon: Library },
  { href: "/profile", label: "Profil", icon: User },
];

export function DashboardSidebar({ isAdmin = false }: { isAdmin?: boolean }) {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-white/[0.06] bg-ink-2/40 px-4 py-6 lg:flex">
      <Link href="/dashboard" className="flex items-center gap-2.5 px-2 mb-8">
        <span className="flex size-8 items-center justify-center rounded-lg bg-clinical-blue/15 text-clinical-blue">
          <ActivitySquare className="size-4.5" />
        </span>
        <span className="font-display text-lg tracking-tight text-paper">
          TraumaMaster
        </span>
      </Link>

      <nav className="flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-clinical-blue/12 text-clinical-blue"
                  : "text-steel hover:bg-white/[0.04] hover:text-paper",
              )}
            >
              <Icon className="size-4.5 shrink-0" />
              {item.label}
            </Link>
          );
        })}

        {isAdmin && (
          <>
            <div className="my-3 h-px bg-white/[0.06]" />
            <Link
              href="/admin"
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                pathname.startsWith("/admin")
                  ? "bg-alert-amber/12 text-alert-amber"
                  : "text-steel hover:bg-white/[0.04] hover:text-paper",
              )}
            >
              <ShieldCheck className="size-4.5 shrink-0" />
              Administration
            </Link>
          </>
        )}
      </nav>

      <button className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-steel-dim transition-colors hover:bg-white/[0.04] hover:text-paper">
        <LogOut className="size-4.5 shrink-0" />
        Déconnexion
      </button>
    </aside>
  );
}

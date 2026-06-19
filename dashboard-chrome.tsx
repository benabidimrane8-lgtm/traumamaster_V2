"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";
import { LayoutDashboard, FileStack, Zap, Scan, User } from "lucide-react";

const MOBILE_NAV_ITEMS = [
  { href: "/dashboard", label: "Accueil", icon: LayoutDashboard },
  { href: "/cases", label: "Cas", icon: FileStack },
  { href: "/quiz", label: "Quiz", icon: Zap },
  { href: "/radiology", label: "Radio", icon: Scan },
  { href: "/profile", label: "Profil", icon: User },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-stretch justify-around border-t border-white/[0.08] bg-ink-2/95 backdrop-blur-xl lg:hidden">
      {MOBILE_NAV_ITEMS.map((item) => {
        const active = pathname === item.href || pathname.startsWith(item.href + "/");
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-1 flex-col items-center gap-1 py-3 text-[11px] transition-colors",
              active ? "text-clinical-blue" : "text-steel-dim",
            )}
          >
            <Icon className="size-5" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function DashboardTopbar({
  title,
  userInitials = "YE",
}: {
  title: string;
  userInitials?: string;
}) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/[0.06] bg-ink/85 px-6 backdrop-blur-xl">
      <h1 className="font-display text-xl text-paper">{title}</h1>
      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-ink-2 px-3 py-1.5 sm:flex">
          <span className="size-1.5 rounded-full bg-cyan-trace animate-pulse-dot" />
          <span className="font-mono text-xs text-steel">Session active</span>
        </div>
        <div className="flex size-9 items-center justify-center rounded-full bg-clinical-blue/15 font-mono text-xs font-semibold text-clinical-blue">
          {userInitials}
        </div>
      </div>
    </header>
  );
}

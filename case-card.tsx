import Link from "next/link";
import Image from "next/image";
import { CardHoverable } from "@/components/ui/card";
import {
  BodyRegionBadge,
  DifficultyBadge,
  EmergencyBadge,
  StatusBadge,
} from "@/components/ui/domain-badges";
import type { TraumaCase } from "@/lib/types";
import { Clock, ArrowUpRight, Star } from "lucide-react";

export function CaseCard({ traumaCase }: { traumaCase: TraumaCase }) {
  return (
    <Link href={`/cases/${traumaCase.slug}`} className="group block h-full">
      <CardHoverable className="h-full flex flex-col overflow-hidden">
        <div className="relative h-40 overflow-hidden bg-ink-3">
          {traumaCase.image_url && (
            <Image
              src={traumaCase.image_url}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 360px"
              className="object-cover opacity-70 grayscale-[20%] transition-transform duration-500 group-hover:scale-[1.04]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/20 to-transparent" />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {traumaCase.is_emergency && <EmergencyBadge />}
            <DifficultyBadge level={traumaCase.difficulty} />
          </div>
          {traumaCase.status && (
            <div className="absolute top-3 right-3">
              <StatusBadge status={traumaCase.status} />
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg leading-snug text-paper text-balance">
              {traumaCase.title}
            </h3>
            <ArrowUpRight className="size-4 shrink-0 mt-1 text-steel-dim transition-all duration-200 group-hover:text-cyan-trace group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>

          <p className="text-sm text-steel line-clamp-2 leading-relaxed">
            {traumaCase.clinical_story}
          </p>

          <div className="mt-auto flex items-center justify-between pt-3 border-t hairline">
            <BodyRegionBadge region={traumaCase.body_region} />
            <div className="flex items-center gap-1.5 text-xs text-steel-dim font-mono">
              <Clock className="size-3.5" />
              {traumaCase.estimated_minutes} min
            </div>
          </div>
        </div>
      </CardHoverable>
    </Link>
  );
}

export function CaseCardSkeleton() {
  return (
    <div className="surface-card rounded-2xl overflow-hidden animate-pulse">
      <div className="h-40 bg-ink-3" />
      <div className="p-5 space-y-3">
        <div className="h-5 w-3/4 rounded bg-ink-3" />
        <div className="h-4 w-full rounded bg-ink-3" />
        <div className="h-4 w-2/3 rounded bg-ink-3" />
        <div className="h-8 w-full rounded bg-ink-3 mt-2" />
      </div>
    </div>
  );
}

export function FavoriteToggle({ active = false }: { active?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? "Retirer des favoris" : "Ajouter aux favoris"}
      className="inline-flex items-center justify-center size-9 rounded-full border border-white/10 bg-ink-2/80 backdrop-blur transition-colors hover:border-cyan-trace/40"
    >
      <Star
        className="size-4"
        fill={active ? "var(--color-cyan-trace)" : "none"}
        stroke={active ? "var(--color-cyan-trace)" : "currentColor"}
      />
    </button>
  );
}

"use client";

import { useMemo, useState } from "react";
import { CaseCard } from "@/components/cases/case-card";
import { CaseFilters, type FiltersState } from "@/components/cases/case-filters";
import type { TraumaCase } from "@/lib/types";
import { SlidersHorizontal, X } from "lucide-react";

export function CaseListExplorer({ cases }: { cases: TraumaCase[] }) {
  const [filters, setFilters] = useState<FiltersState>({
    region: "all",
    difficulty: "all",
    caseType: "all",
    emergencyOnly: false,
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    return cases.filter((c) => {
      if (filters.region !== "all" && c.body_region !== filters.region) return false;
      if (filters.difficulty !== "all" && c.difficulty !== filters.difficulty) return false;
      if (filters.caseType !== "all" && c.case_type !== filters.caseType) return false;
      if (filters.emergencyOnly && !c.is_emergency) return false;
      return true;
    });
  }, [cases, filters]);

  return (
    <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
      {/* Desktop filters */}
      <aside className="hidden lg:block">
        <div className="sticky top-24">
          <CaseFilters filters={filters} onChange={setFilters} />
        </div>
      </aside>

      {/* Mobile filter toggle */}
      <button
        onClick={() => setMobileFiltersOpen(true)}
        className="flex items-center gap-2 self-start rounded-full border border-white/10 px-4 py-2 text-sm text-paper lg:hidden"
      >
        <SlidersHorizontal className="size-4" />
        Filtres
      </button>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 w-[85%] max-w-sm overflow-y-auto bg-ink-2 p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-lg text-paper">Filtres</h2>
              <button onClick={() => setMobileFiltersOpen(false)} aria-label="Fermer">
                <X className="size-5 text-steel" />
              </button>
            </div>
            <CaseFilters filters={filters} onChange={setFilters} />
          </div>
        </div>
      )}

      <div>
        <p className="mb-5 text-sm text-steel-dim">
          {filtered.length} cas{filtered.length > 1 ? "" : ""} correspondant
          {filtered.length > 1 ? "s" : ""}
        </p>

        {filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((c) => (
              <CaseCard key={c.id} traumaCase={c} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 py-20 text-center">
      <p className="font-display text-lg text-paper">Aucun cas trouvé</p>
      <p className="mt-2 max-w-sm text-sm text-steel">
        Essaie d&apos;élargir tes filtres ou de réinitialiser la recherche
        pour voir plus de cas.
      </p>
    </div>
  );
}

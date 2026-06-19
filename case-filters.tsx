"use client";

import { cn } from "@/lib/utils/cn";
import {
  BODY_REGION_LABELS,
  CASE_TYPE_LABELS,
  DIFFICULTY_LABELS,
  type BodyRegion,
  type CaseType,
  type DifficultyLevel,
} from "@/lib/types";

interface FiltersState {
  region: BodyRegion | "all";
  difficulty: DifficultyLevel | "all";
  caseType: CaseType | "all";
  emergencyOnly: boolean;
}

export function CaseFilters({
  filters,
  onChange,
}: {
  filters: FiltersState;
  onChange: (next: FiltersState) => void;
}) {
  return (
    <div className="space-y-6">
      <FilterGroup label="Région anatomique">
        <FilterChip
          active={filters.region === "all"}
          onClick={() => onChange({ ...filters, region: "all" })}
        >
          Toutes
        </FilterChip>
        {(Object.keys(BODY_REGION_LABELS) as BodyRegion[]).map((region) => (
          <FilterChip
            key={region}
            active={filters.region === region}
            onClick={() => onChange({ ...filters, region })}
          >
            {BODY_REGION_LABELS[region]}
          </FilterChip>
        ))}
      </FilterGroup>

      <FilterGroup label="Difficulté">
        <FilterChip
          active={filters.difficulty === "all"}
          onClick={() => onChange({ ...filters, difficulty: "all" })}
        >
          Toutes
        </FilterChip>
        {(Object.keys(DIFFICULTY_LABELS) as DifficultyLevel[]).map((level) => (
          <FilterChip
            key={level}
            active={filters.difficulty === level}
            onClick={() => onChange({ ...filters, difficulty: level })}
          >
            {DIFFICULTY_LABELS[level]}
          </FilterChip>
        ))}
      </FilterGroup>

      <FilterGroup label="Type de cas">
        <FilterChip
          active={filters.caseType === "all"}
          onClick={() => onChange({ ...filters, caseType: "all" })}
        >
          Tous
        </FilterChip>
        {(Object.keys(CASE_TYPE_LABELS) as CaseType[]).map((type) => (
          <FilterChip
            key={type}
            active={filters.caseType === type}
            onClick={() => onChange({ ...filters, caseType: type })}
          >
            {CASE_TYPE_LABELS[type]}
          </FilterChip>
        ))}
      </FilterGroup>

      <FilterGroup label="Urgence">
        <FilterChip
          active={filters.emergencyOnly}
          onClick={() => onChange({ ...filters, emergencyOnly: !filters.emergencyOnly })}
        >
          Cas urgents uniquement
        </FilterChip>
      </FilterGroup>
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-widest text-steel-dim">
        {label}
      </h3>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
        active
          ? "border-clinical-blue/50 bg-clinical-blue/15 text-clinical-blue"
          : "border-white/10 text-steel hover:border-white/25 hover:text-paper",
      )}
    >
      {children}
    </button>
  );
}

export type { FiltersState };

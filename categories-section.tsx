import { SectionHeading } from "@/components/marketing/method-section";
import { BODY_REGION_LABELS, type BodyRegion } from "@/lib/types";
import { cn } from "@/lib/utils/cn";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const CATEGORIES: { region: BodyRegion; count: number; description: string }[] = [
  {
    region: "membre_superieur",
    count: 58,
    description: "Épaule, coude, poignet, main",
  },
  {
    region: "membre_inferieur",
    count: 64,
    description: "Hanche, genou, jambe, cheville, pied",
  },
  {
    region: "bassin",
    count: 22,
    description: "Anneau pelvien, cotyle, sacrum",
  },
  {
    region: "rachis",
    count: 31,
    description: "Cervical, dorsal, lombaire",
  },
  {
    region: "urgences",
    count: 41,
    description: "Polytraumatisé, fractures ouvertes, syndrome de loges",
  },
];

export function CategoriesSection() {
  return (
    <section id="categories" className="border-b border-white/[0.06] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Catégories"
          title="Entraîne-toi région par région"
          description="Filtre par zone anatomique pour cibler ta préparation ou combler une lacune précise."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORIES.map((cat, i) => (
            <Link
              key={cat.region}
              href={`/cases?region=${cat.region}`}
              className={cn(
                "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] p-6 transition-all duration-300 hover:border-white/20 hover:-translate-y-0.5",
                i === 0 && "lg:col-span-2 lg:row-span-2 min-h-[260px]",
                i !== 0 && "min-h-[200px]",
              )}
              style={{
                background:
                  "linear-gradient(160deg, var(--color-ink-2) 0%, var(--color-ink) 100%)",
              }}
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-steel-dim">
                  {String(cat.count).padStart(2, "0")} cas
                </span>
                <ArrowUpRight className="size-4 text-steel-dim transition-all duration-200 group-hover:text-cyan-trace group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div>
                <h3 className="font-display text-2xl text-paper text-balance">
                  {BODY_REGION_LABELS[cat.region]}
                </h3>
                <p className="mt-1.5 text-sm text-steel">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

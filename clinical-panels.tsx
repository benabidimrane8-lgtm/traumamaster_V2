import { cn } from "@/lib/utils/cn";
import { Lightbulb, Stethoscope, ShieldAlert, BookMarked } from "lucide-react";
import type { ReactNode } from "react";

export function ExplanationPanel({
  title = "Explication",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-cyan-trace/20 bg-cyan-trace/[0.04] p-5">
      <div className="mb-2 flex items-center gap-2 text-cyan-trace">
        <Lightbulb className="size-4" />
        <span className="text-xs font-semibold uppercase tracking-widest">{title}</span>
      </div>
      <p className="text-sm leading-relaxed text-paper-dim">{children}</p>
    </div>
  );
}

export function CATPanel({
  title = "Conduite à tenir (CAT)",
  children,
  urgent = false,
}: {
  title?: string;
  children: ReactNode;
  urgent?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-6",
        urgent
          ? "border-critical/30 bg-critical/[0.05]"
          : "border-clinical-blue/25 bg-clinical-blue/[0.05]",
      )}
    >
      <div
        className={cn(
          "mb-3 flex items-center gap-2",
          urgent ? "text-critical" : "text-clinical-blue",
        )}
      >
        {urgent ? <ShieldAlert className="size-4" /> : <Stethoscope className="size-4" />}
        <span className="text-xs font-semibold uppercase tracking-widest">{title}</span>
      </div>
      <p className="text-sm leading-relaxed text-paper">{children}</p>
    </div>
  );
}

export function KeyTakeawayPanel({ children }: { children: ReactNode }) {
  return (
    <div className="surface-card rounded-2xl border-l-2 !border-l-cyan-trace p-6">
      <div className="mb-2 flex items-center gap-2 text-paper">
        <BookMarked className="size-4 text-cyan-trace" />
        <span className="text-xs font-semibold uppercase tracking-widest text-steel">
          À retenir
        </span>
      </div>
      <p className="font-display text-lg leading-snug text-balance text-paper">{children}</p>
    </div>
  );
}

export function ClinicalDataRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b hairline py-3 last:border-0">
      <span className="text-xs uppercase tracking-widest text-steel-dim">{label}</span>
      <span className="text-right text-sm text-paper">{value}</span>
    </div>
  );
}

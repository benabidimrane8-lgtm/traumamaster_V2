import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";
import type { LucideIcon } from "lucide-react";

export function StatCard({
  label,
  value,
  suffix,
  icon: Icon,
  tone = "default",
}: {
  label: string;
  value: string | number;
  suffix?: string;
  icon: LucideIcon;
  tone?: "default" | "cyan" | "amber";
}) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <span className="text-xs uppercase tracking-widest text-steel-dim">
          {label}
        </span>
        <span
          className={cn(
            "flex size-8 items-center justify-center rounded-lg",
            tone === "cyan" && "bg-cyan-trace/10 text-cyan-trace",
            tone === "amber" && "bg-alert-amber/10 text-alert-amber",
            tone === "default" && "bg-clinical-blue/10 text-clinical-blue",
          )}
        >
          <Icon className="size-4" />
        </span>
      </div>
      <div className="mt-4 flex items-baseline gap-1 font-mono">
        <span className="text-3xl font-semibold text-paper">{value}</span>
        {suffix && <span className="text-sm text-steel-dim">{suffix}</span>}
      </div>
    </Card>
  );
}

export function ProgressCard({
  label,
  completed,
  total,
}: {
  label: string;
  completed: number;
  total: number;
}) {
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="py-3">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-paper">{label}</span>
        <span className="font-mono text-xs text-steel-dim">
          {completed}/{total}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-3">
        <div
          className="h-full rounded-full bg-gradient-to-r from-clinical-blue to-cyan-trace transition-all duration-700 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export function GlobalProgressRing({ percent }: { percent: number }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="relative flex size-32 items-center justify-center">
      <svg className="size-full -rotate-90" viewBox="0 0 120 120">
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="var(--color-ink-3)"
          strokeWidth="8"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="url(#progress-gradient)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
        <defs>
          <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-clinical-blue)" />
            <stop offset="100%" stopColor="var(--color-cyan-trace)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-mono text-2xl font-semibold text-paper">{percent}%</span>
        <span className="text-[10px] uppercase tracking-widest text-steel-dim">
          Progression
        </span>
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

type BadgeTone = "blue" | "cyan" | "amber" | "critical" | "neutral" | "success";

const toneStyles: Record<BadgeTone, string> = {
  blue: "bg-clinical-blue/12 text-clinical-blue border-clinical-blue/25",
  cyan: "bg-cyan-trace/10 text-cyan-trace border-cyan-trace/25",
  amber: "bg-alert-amber/12 text-alert-amber border-alert-amber/25",
  critical: "bg-critical/12 text-critical border-critical/25",
  neutral: "bg-white/[0.05] text-steel border-white/10",
  success: "bg-cyan-trace/10 text-cyan-trace border-cyan-trace/25",
};

export function Badge({
  tone = "neutral",
  children,
  className,
  icon,
}: {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium tracking-wide",
        toneStyles[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}

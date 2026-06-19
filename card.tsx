import { cn } from "@/lib/utils/cn";
import type { HTMLAttributes } from "react";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "surface-card rounded-2xl transition-colors duration-200",
        className,
      )}
      {...props}
    />
  );
}

export function CardHoverable({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "surface-card rounded-2xl transition-all duration-300 ease-out hover:border-white/[0.14] hover:-translate-y-0.5 hover:bg-ink-3/40",
        className,
      )}
      {...props}
    />
  );
}

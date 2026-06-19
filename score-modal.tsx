"use client";

import { Button, ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { Trophy, RotateCcw, ArrowRight, X } from "lucide-react";

interface ScoreModalProps {
  open: boolean;
  onClose: () => void;
  onRetry?: () => void;
  score: number;
  total: number;
  nextHref?: string;
}

export function ScoreModal({ open, onClose, onRetry, score, total, nextHref }: ScoreModalProps) {
  if (!open) return null;

  const percent = total > 0 ? Math.round((score / total) * 100) : 0;
  const tier =
    percent >= 80 ? "excellent" : percent >= 50 ? "correct" : "a-revoir";

  const tierLabel = {
    excellent: "Excellent",
    correct: "Correct",
    "a-revoir": "À revoir",
  }[tier];

  const tierColor = {
    excellent: "text-cyan-trace",
    correct: "text-clinical-blue",
    "a-revoir": "text-alert-amber",
  }[tier];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm animate-[fade-up_0.3s_ease-out]"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md surface-card rounded-3xl p-8 animate-[fade-up_0.4s_cubic-bezier(0.16,1,0.3,1)]">
        <button
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-5 right-5 text-steel-dim transition-colors hover:text-paper"
        >
          <X className="size-5" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div
            className={cn(
              "flex size-16 items-center justify-center rounded-full border",
              tier === "excellent" && "border-cyan-trace/30 bg-cyan-trace/10",
              tier === "correct" && "border-clinical-blue/30 bg-clinical-blue/10",
              tier === "a-revoir" && "border-alert-amber/30 bg-alert-amber/10",
            )}
          >
            <Trophy className={cn("size-7", tierColor)} />
          </div>

          <p className={cn("mt-4 text-xs font-semibold uppercase tracking-widest", tierColor)}>
            {tierLabel}
          </p>

          <div className="mt-3 flex items-baseline gap-1 font-mono">
            <span className="text-5xl font-semibold text-paper">{score}</span>
            <span className="text-xl text-steel-dim">/ {total}</span>
          </div>

          <p className="mt-2 text-sm text-steel">
            {percent}% de bonnes réponses sur ce cas.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3">
            {nextHref && (
              <ButtonLink href={nextHref} variant="primary" className="w-full" icon={<ArrowRight className="size-4" />}>
                Cas suivant
              </ButtonLink>
            )}
            {onRetry && (
              <Button
                variant="outline"
                className="w-full"
                onClick={onRetry}
                icon={<RotateCcw className="size-4" />}
                iconPosition="left"
              >
                Recommencer
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

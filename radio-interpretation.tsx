"use client";

import { useState } from "react";
import { RadioViewer } from "@/components/radiology/radio-viewer";
import { Button } from "@/components/ui/button";
import { CATPanel, ExplanationPanel } from "@/components/cases/clinical-panels";
import type { TraumaCase } from "@/lib/types";
import { CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface RadioInterpretationProps {
  cases: TraumaCase[];
}

const FRACTURE_OPTIONS = ["Oui", "Non"] as const;

export function RadioInterpretation({ cases }: RadioInterpretationProps) {
  const [index, setIndex] = useState(0);
  const [fractureGuess, setFractureGuess] = useState<string | null>(null);
  const [urgencyGuess, setUrgencyGuess] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  const current = cases[index];
  const correctFracture = current.diagnosis ? "Oui" : "Non";
  const correctUrgency = current.is_emergency ? "Oui" : "Non";

  function handleNext() {
    if (index < cases.length - 1) {
      setIndex((i) => i + 1);
      setFractureGuess(null);
      setUrgencyGuess(null);
      setRevealed(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div>
        {current.image_url && (
          <RadioViewer src={current.image_url} alt={current.title} />
        )}
        <p className="mt-4 text-xs text-steel-dim">
          Image {index + 1} / {cases.length}
        </p>
      </div>

      <div className="space-y-6">
        <div className="surface-card rounded-2xl p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-steel-dim">
            Fracture ?
          </p>
          <div className="mt-3 flex gap-2">
            {FRACTURE_OPTIONS.map((opt) => (
              <GuessButton
                key={opt}
                label={opt}
                selected={fractureGuess === opt}
                correct={revealed ? opt === correctFracture : undefined}
                disabled={revealed}
                onClick={() => setFractureGuess(opt)}
              />
            ))}
          </div>
        </div>

        <div className="surface-card rounded-2xl p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-steel-dim">
            Urgence ?
          </p>
          <div className="mt-3 flex gap-2">
            {FRACTURE_OPTIONS.map((opt) => (
              <GuessButton
                key={opt}
                label={opt}
                selected={urgencyGuess === opt}
                correct={revealed ? opt === correctUrgency : undefined}
                disabled={revealed}
                onClick={() => setUrgencyGuess(opt)}
              />
            ))}
          </div>
        </div>

        {!revealed ? (
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            disabled={!fractureGuess || !urgencyGuess}
            onClick={() => setRevealed(true)}
            icon={<CheckCircle2 className="size-4" />}
            iconPosition="left"
          >
            Valider mon interprétation
          </Button>
        ) : (
          <div className="space-y-4 animate-[fade-up_0.5s_cubic-bezier(0.16,1,0.3,1)]">
            {current.diagnosis && (
              <ExplanationPanel title="Localisation et type">
                {current.diagnosis}
                {current.classification ? ` — ${current.classification}` : ""}
              </ExplanationPanel>
            )}
            {current.radiology_findings && (
              <ExplanationPanel title="Signes radiologiques">
                {current.radiology_findings}
              </ExplanationPanel>
            )}
            {current.management_plan && (
              <CATPanel urgent={current.is_emergency}>
                {current.management_plan}
              </CATPanel>
            )}

            <Button
              variant="outline"
              size="lg"
              className="w-full"
              onClick={handleNext}
              disabled={index >= cases.length - 1}
            >
              {index < cases.length - 1 ? "Image suivante" : "Série terminée"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function GuessButton({
  label,
  selected,
  correct,
  disabled,
  onClick,
}: {
  label: string;
  selected: boolean;
  correct?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  let style = "border-white/10 text-steel hover:border-white/25 hover:text-paper";
  let icon: React.ReactNode = null;

  if (correct !== undefined) {
    if (correct) {
      style = "border-cyan-trace/50 bg-cyan-trace/[0.08] text-cyan-trace";
      icon = <CheckCircle2 className="size-3.5" />;
    } else if (selected) {
      style = "border-critical/50 bg-critical/[0.08] text-critical";
      icon = <XCircle className="size-3.5" />;
    } else {
      style = "border-white/[0.06] text-steel-dim opacity-50";
    }
  } else if (selected) {
    style = "border-clinical-blue/50 bg-clinical-blue/[0.08] text-clinical-blue";
  }

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors disabled:cursor-default",
        style,
      )}
    >
      {icon}
      {label}
    </button>
  );
}

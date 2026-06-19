"use client";

import { cn } from "@/lib/utils/cn";
import type { Answer, Question } from "@/lib/types";
import { Check, X } from "lucide-react";

interface QuestionCardProps {
  question: Question;
  index: number;
  total: number;
  selectedAnswerIds: string[];
  onSelect: (answerId: string) => void;
  revealed: boolean;
}

export function QuestionCard({
  question,
  index,
  total,
  selectedAnswerIds,
  onSelect,
  revealed,
}: QuestionCardProps) {
  return (
    <div className="surface-card rounded-2xl p-6 md:p-8">
      <div className="mb-5 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-widest text-cyan-trace/80">
          Question {index + 1} / {total}
        </span>
        {question.question_type === "multiple_choice" && (
          <span className="text-xs text-steel-dim">Plusieurs réponses possibles</span>
        )}
      </div>

      <h3 className="font-display text-xl md:text-2xl text-paper text-balance mb-6 leading-snug">
        {question.question_text}
      </h3>

      <div className="space-y-2.5">
        {question.answers.map((answer) => (
          <AnswerOption
            key={answer.id}
            answer={answer}
            selected={selectedAnswerIds.includes(answer.id)}
            revealed={revealed}
            onSelect={() => onSelect(answer.id)}
          />
        ))}
      </div>
    </div>
  );
}

function AnswerOption({
  answer,
  selected,
  revealed,
  onSelect,
}: {
  answer: Answer;
  selected: boolean;
  revealed: boolean;
  onSelect: () => void;
}) {
  let stateStyles =
    "border-white/10 hover:border-white/25 hover:bg-white/[0.03]";
  let icon: React.ReactNode = (
    <span
      className={cn(
        "size-4 rounded-full border transition-colors",
        selected ? "border-clinical-blue bg-clinical-blue" : "border-white/25",
      )}
    />
  );

  if (revealed) {
    if (answer.is_correct) {
      stateStyles = "border-cyan-trace/50 bg-cyan-trace/[0.07]";
      icon = (
        <span className="flex size-4 items-center justify-center rounded-full bg-cyan-trace text-ink">
          <Check className="size-3" strokeWidth={3} />
        </span>
      );
    } else if (selected && !answer.is_correct) {
      stateStyles = "border-critical/50 bg-critical/[0.07]";
      icon = (
        <span className="flex size-4 items-center justify-center rounded-full bg-critical text-white">
          <X className="size-3" strokeWidth={3} />
        </span>
      );
    } else {
      stateStyles = "border-white/[0.06] opacity-50";
    }
  } else if (selected) {
    stateStyles = "border-clinical-blue/60 bg-clinical-blue/[0.08]";
  }

  return (
    <button
      type="button"
      disabled={revealed}
      onClick={onSelect}
      className={cn(
        "flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm text-paper transition-all duration-150 disabled:cursor-default",
        stateStyles,
      )}
    >
      {icon}
      <span className="flex-1">{answer.answer_text}</span>
    </button>
  );
}

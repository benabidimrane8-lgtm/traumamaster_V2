"use client";

import { useEffect, useState } from "react";
import { QuestionCard } from "@/components/quiz/question-card";
import { ScoreModal } from "@/components/quiz/score-modal";
import { Button } from "@/components/ui/button";
import { ExplanationPanel } from "@/components/cases/clinical-panels";
import type { Question } from "@/lib/types";
import { Timer, ArrowRight, CheckCircle2 } from "lucide-react";

const QUIZ_DURATION_SECONDS = 10 * 60;

export function QuickQuizRunner({ questions }: { questions: Question[] }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [timeLeft, setTimeLeft] = useState(QUIZ_DURATION_SECONDS);
  const [timerEnabled, setTimerEnabled] = useState(true);
  const [revealedAtEnd, setRevealedAtEnd] = useState(false);

  useEffect(() => {
    if (!timerEnabled || revealedAtEnd) return;
    if (timeLeft <= 0) return;
    const id = setTimeout(() => {
      setTimeLeft((t) => {
        const next = t - 1;
        if (next <= 0) {
          setRevealedAtEnd(true);
        }
        return next;
      });
    }, 1000);
    return () => clearTimeout(id);
  }, [timeLeft, timerEnabled, revealedAtEnd]);

  const current = questions[index];
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  function handleSelect(answerId: string, multiple: boolean) {
    setAnswers((prev) => {
      const cur = prev[current.id] ?? [];
      if (multiple) {
        const next = cur.includes(answerId)
          ? cur.filter((id) => id !== answerId)
          : [...cur, answerId];
        return { ...prev, [current.id]: next };
      }
      return { ...prev, [current.id]: [answerId] };
    });
  }

  function handleNext() {
    if (index < questions.length - 1) {
      setIndex((i) => i + 1);
    } else {
      setRevealedAtEnd(true);
    }
  }

  function computeScore() {
    let correct = 0;
    for (const q of questions) {
      const selected = answers[q.id] ?? [];
      const correctIds = q.answers.filter((a) => a.is_correct).map((a) => a.id);
      const isFullyCorrect =
        selected.length === correctIds.length &&
        selected.every((id) => correctIds.includes(id));
      if (isFullyCorrect) correct += 1;
    }
    return correct;
  }

  if (revealedAtEnd) {
    return (
      <div className="space-y-6">
        <div className="surface-card rounded-2xl p-6 text-center">
          <p className="font-mono text-sm text-steel-dim">Quiz terminé</p>
          <p className="mt-1 font-display text-2xl text-paper">
            {computeScore()} / {questions.length} bonnes réponses
          </p>
        </div>

        {questions.map((q, i) => {
          const selected = answers[q.id] ?? [];
          return (
            <div key={q.id} className="space-y-3">
              <QuestionCard
                question={q}
                index={i}
                total={questions.length}
                selectedAnswerIds={selected}
                onSelect={() => {}}
                revealed
              />
              {q.explanation && (
                <ExplanationPanel title={`Explication — Question ${i + 1}`}>
                  {q.explanation}
                </ExplanationPanel>
              )}
            </div>
          );
        })}

        <ScoreModal
          open={revealedAtEnd}
          onClose={() => setRevealedAtEnd(false)}
          score={computeScore()}
          total={questions.length}
          nextHref="/quiz"
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTimerEnabled((t) => !t)}
            className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-steel transition-colors hover:text-paper"
          >
            <Timer className="size-3.5" />
            Timer {timerEnabled ? "actif" : "désactivé"}
          </button>
        </div>
        {timerEnabled && (
          <span className="font-mono text-lg font-semibold text-cyan-trace">
            {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
          </span>
        )}
      </div>

      <div className="h-1 w-full overflow-hidden rounded-full bg-ink-3">
        <div
          className="h-full rounded-full bg-gradient-to-r from-clinical-blue to-cyan-trace transition-all duration-300"
          style={{ width: `${((index + 1) / questions.length) * 100}%` }}
        />
      </div>

      <QuestionCard
        question={current}
        index={index}
        total={questions.length}
        selectedAnswerIds={answers[current.id] ?? []}
        onSelect={(answerId) =>
          handleSelect(answerId, current.question_type === "multiple_choice")
        }
        revealed={false}
      />

      <Button
        variant="primary"
        size="lg"
        className="w-full"
        disabled={(answers[current.id] ?? []).length === 0}
        onClick={handleNext}
        icon={index < questions.length - 1 ? <ArrowRight className="size-4" /> : <CheckCircle2 className="size-4" />}
      >
        {index < questions.length - 1 ? "Question suivante" : "Terminer le quiz"}
      </Button>
    </div>
  );
}

"use client";

import { useState } from "react";
import { QuestionCard } from "@/components/quiz/question-card";
import { ScoreModal } from "@/components/quiz/score-modal";
import { Button } from "@/components/ui/button";
import {
  CATPanel,
  ExplanationPanel,
  KeyTakeawayPanel,
} from "@/components/cases/clinical-panels";
import type { TraumaCase } from "@/lib/types";
import { CheckCircle2, ChevronRight } from "lucide-react";

export function CaseInteraction({ traumaCase }: { traumaCase: TraumaCase }) {
  const questions = traumaCase.questions ?? [];
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [revealed, setRevealed] = useState(false);
  const [showScore, setShowScore] = useState(false);

  function handleSelect(questionId: string, answerId: string, multiple: boolean) {
    if (revealed) return;
    setAnswers((prev) => {
      const current = prev[questionId] ?? [];
      if (multiple) {
        const next = current.includes(answerId)
          ? current.filter((id) => id !== answerId)
          : [...current, answerId];
        return { ...prev, [questionId]: next };
      }
      return { ...prev, [questionId]: [answerId] };
    });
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

  const allAnswered = questions.every((q) => (answers[q.id] ?? []).length > 0);

  function handleValidate() {
    setRevealed(true);
    setShowScore(true);
  }

  return (
    <div className="space-y-6">
      {questions.map((q, i) => (
        <QuestionCard
          key={q.id}
          question={q}
          index={i}
          total={questions.length}
          selectedAnswerIds={answers[q.id] ?? []}
          onSelect={(answerId) =>
            handleSelect(q.id, answerId, q.question_type === "multiple_choice")
          }
          revealed={revealed}
        />
      ))}

      {!revealed ? (
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          disabled={!allAnswered}
          onClick={handleValidate}
          icon={<CheckCircle2 className="size-4" />}
          iconPosition="left"
        >
          Valider mes réponses
        </Button>
      ) : (
        <div className="space-y-6 animate-[fade-up_0.5s_cubic-bezier(0.16,1,0.3,1)]">
          <div className="space-y-4">
            {questions.map((q, i) =>
              q.explanation ? (
                <ExplanationPanel key={q.id} title={`Explication — Question ${i + 1}`}>
                  {q.explanation}
                </ExplanationPanel>
              ) : null,
            )}
          </div>

          {traumaCase.diagnosis && (
            <div className="surface-card rounded-2xl p-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-steel-dim">
                Diagnostic final
              </span>
              <p className="mt-2 font-display text-xl text-paper text-balance">
                {traumaCase.diagnosis}
              </p>
              {traumaCase.classification && (
                <p className="mt-2 text-sm text-steel">
                  Classification : {traumaCase.classification}
                </p>
              )}
            </div>
          )}

          {traumaCase.management_plan && (
            <CATPanel urgent={traumaCase.is_emergency}>
              {traumaCase.management_plan}
            </CATPanel>
          )}

          {traumaCase.treatment && (
            <div className="surface-card rounded-2xl p-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-steel-dim">
                Traitement
              </span>
              <p className="mt-2 text-sm leading-relaxed text-paper-dim">
                {traumaCase.treatment}
              </p>
            </div>
          )}

          {traumaCase.complications && (
            <div className="surface-card rounded-2xl p-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-steel-dim">
                Complications à surveiller
              </span>
              <p className="mt-2 text-sm leading-relaxed text-paper-dim">
                {traumaCase.complications}
              </p>
            </div>
          )}

          {traumaCase.key_takeaways && (
            <KeyTakeawayPanel>{traumaCase.key_takeaways}</KeyTakeawayPanel>
          )}

          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => setShowScore(true)}
            icon={<ChevronRight className="size-4" />}
          >
            Voir mon score
          </Button>
        </div>
      )}

      <ScoreModal
        open={showScore}
        onClose={() => setShowScore(false)}
        score={computeScore()}
        total={questions.length}
        nextHref="/cases"
      />
    </div>
  );
}

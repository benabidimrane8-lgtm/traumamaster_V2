"use client";

import { useState } from "react";
import { Label, Input, Textarea, Select } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { ImageUploader } from "@/components/admin/image-uploader";
import {
  BODY_REGION_LABELS,
  CASE_TYPE_LABELS,
  DIFFICULTY_LABELS,
  type BodyRegion,
  type CaseType,
  type DifficultyLevel,
} from "@/lib/types";
import { Plus, Trash2, Save, Send } from "lucide-react";

interface DraftAnswer {
  id: string;
  text: string;
  isCorrect: boolean;
}

interface DraftQuestion {
  id: string;
  text: string;
  explanation: string;
  answers: DraftAnswer[];
}

function newAnswer(): DraftAnswer {
  return { id: crypto.randomUUID(), text: "", isCorrect: false };
}

function newQuestion(): DraftQuestion {
  return {
    id: crypto.randomUUID(),
    text: "",
    explanation: "",
    answers: [newAnswer(), newAnswer()],
  };
}

export function AdminCaseForm() {
  const [questions, setQuestions] = useState<DraftQuestion[]>([newQuestion()]);

  function addQuestion() {
    setQuestions((prev) => [...prev, newQuestion()]);
  }

  function removeQuestion(id: string) {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  }

  function updateQuestion(id: string, patch: Partial<DraftQuestion>) {
    setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, ...patch } : q)));
  }

  function addAnswer(questionId: string) {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId ? { ...q, answers: [...q.answers, newAnswer()] } : q,
      ),
    );
  }

  function updateAnswer(questionId: string, answerId: string, patch: Partial<DraftAnswer>) {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? {
              ...q,
              answers: q.answers.map((a) =>
                a.id === answerId ? { ...a, ...patch } : a,
              ),
            }
          : q,
      ),
    );
  }

  function removeAnswer(questionId: string, answerId: string) {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? { ...q, answers: q.answers.filter((a) => a.id !== answerId) }
          : q,
      ),
    );
  }

  return (
    <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
      {/* Informations générales */}
      <section className="surface-card rounded-2xl p-6">
        <h2 className="font-display text-lg text-paper">Informations générales</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="title">Titre du cas</Label>
            <Input id="title" placeholder="Ex. Chute sur la main, douleur du poignet" required />
          </div>

          <div>
            <Label htmlFor="body_region">Région anatomique</Label>
            <Select id="body_region" defaultValue="membre_superieur">
              {(Object.keys(BODY_REGION_LABELS) as BodyRegion[]).map((r) => (
                <option key={r} value={r}>
                  {BODY_REGION_LABELS[r]}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label htmlFor="difficulty">Difficulté</Label>
            <Select id="difficulty" defaultValue="intermediaire">
              {(Object.keys(DIFFICULTY_LABELS) as DifficultyLevel[]).map((d) => (
                <option key={d} value={d}>
                  {DIFFICULTY_LABELS[d]}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label htmlFor="case_type">Type de cas</Label>
            <Select id="case_type" defaultValue="cas_clinique">
              {(Object.keys(CASE_TYPE_LABELS) as CaseType[]).map((t) => (
                <option key={t} value={t}>
                  {CASE_TYPE_LABELS[t]}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label htmlFor="estimated_minutes">Durée estimée (min)</Label>
            <Input id="estimated_minutes" type="number" min={1} defaultValue={10} />
          </div>

          <div className="flex items-center gap-3 pt-7">
            <input id="is_emergency" type="checkbox" className="size-4 accent-critical" />
            <Label htmlFor="is_emergency" className="mb-0">
              Cas urgent
            </Label>
          </div>
        </div>
      </section>

      {/* Histoire clinique */}
      <section className="surface-card rounded-2xl p-6">
        <h2 className="font-display text-lg text-paper">Histoire clinique</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <div>
            <Label htmlFor="age">Âge</Label>
            <Input id="age" type="number" min={0} />
          </div>
          <div>
            <Label htmlFor="sex">Sexe</Label>
            <Select id="sex" defaultValue="M">
              <option value="M">Masculin</option>
              <option value="F">Féminin</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="mechanism">Mécanisme</Label>
            <Input id="mechanism" placeholder="Ex. Chute sur la main" />
          </div>
          <div className="sm:col-span-3">
            <Label htmlFor="clinical_story">Histoire</Label>
            <Textarea id="clinical_story" rows={3} required />
          </div>
          <div className="sm:col-span-3">
            <Label htmlFor="clinical_exam">Examen clinique</Label>
            <Textarea id="clinical_exam" rows={3} />
          </div>
        </div>
      </section>

      {/* Imagerie */}
      <section className="surface-card rounded-2xl p-6">
        <h2 className="font-display text-lg text-paper">Imagerie radiologique</h2>
        <div className="mt-5">
          <ImageUploader />
        </div>
        <div className="mt-5">
          <Label htmlFor="radiology_findings">Signes radiologiques importants</Label>
          <Textarea id="radiology_findings" rows={3} />
        </div>
      </section>

      {/* QCM */}
      <section className="surface-card rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg text-paper">Questions QCM</h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addQuestion}
            icon={<Plus className="size-3.5" />}
            iconPosition="left"
          >
            Ajouter une question
          </Button>
        </div>

        <div className="mt-5 space-y-6">
          {questions.map((q, qIndex) => (
            <div key={q.id} className="rounded-xl border border-white/10 p-5">
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-xs text-steel-dim">
                  Question {qIndex + 1}
                </span>
                {questions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeQuestion(q.id)}
                    className="text-steel-dim transition-colors hover:text-critical"
                    aria-label="Supprimer la question"
                  >
                    <Trash2 className="size-4" />
                  </button>
                )}
              </div>

              <div className="mt-3">
                <Input
                  placeholder="Énoncé de la question"
                  value={q.text}
                  onChange={(e) => updateQuestion(q.id, { text: e.target.value })}
                />
              </div>

              <div className="mt-3 space-y-2">
                {q.answers.map((a) => (
                  <div key={a.id} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={a.isCorrect}
                      onChange={(e) =>
                        updateAnswer(q.id, a.id, { isCorrect: e.target.checked })
                      }
                      className="size-4 shrink-0 accent-cyan-trace"
                      aria-label="Bonne réponse"
                    />
                    <Input
                      placeholder="Texte de la réponse"
                      value={a.text}
                      onChange={(e) =>
                        updateAnswer(q.id, a.id, { text: e.target.value })
                      }
                      className="flex-1"
                    />
                    {q.answers.length > 2 && (
                      <button
                        type="button"
                        onClick={() => removeAnswer(q.id, a.id)}
                        className="shrink-0 text-steel-dim transition-colors hover:text-critical"
                        aria-label="Supprimer la réponse"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addAnswer(q.id)}
                  className="text-xs text-clinical-blue hover:underline"
                >
                  + Ajouter une réponse
                </button>
              </div>

              <div className="mt-3">
                <Textarea
                  placeholder="Explication de la correction"
                  rows={2}
                  value={q.explanation}
                  onChange={(e) =>
                    updateQuestion(q.id, { explanation: e.target.value })
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CAT et synthèse */}
      <section className="surface-card rounded-2xl p-6">
        <h2 className="font-display text-lg text-paper">Diagnostic et CAT</h2>
        <div className="mt-5 grid gap-5">
          <div>
            <Label htmlFor="diagnosis">Diagnostic final</Label>
            <Input id="diagnosis" />
          </div>
          <div>
            <Label htmlFor="classification">Classification</Label>
            <Input id="classification" />
          </div>
          <div>
            <Label htmlFor="management_plan">CAT immédiate</Label>
            <Textarea id="management_plan" rows={3} />
          </div>
          <div>
            <Label htmlFor="treatment">Traitement</Label>
            <Textarea id="treatment" rows={3} />
          </div>
          <div>
            <Label htmlFor="complications">Complications à surveiller</Label>
            <Textarea id="complications" rows={2} />
          </div>
          <div>
            <Label htmlFor="key_takeaways">Résumé final à retenir</Label>
            <Textarea id="key_takeaways" rows={2} />
          </div>
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="outline"
          icon={<Save className="size-4" />}
          iconPosition="left"
        >
          Enregistrer en brouillon
        </Button>
        <Button
          type="submit"
          variant="primary"
          icon={<Send className="size-4" />}
          iconPosition="left"
        >
          Publier le cas
        </Button>
      </div>
    </form>
  );
}

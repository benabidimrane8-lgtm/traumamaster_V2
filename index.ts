// ============================================================================
// TraumaMaster — Types de domaine
// Reflètent le schéma Supabase (supabase/schema.sql)
// ============================================================================

export type UserRole = "student" | "admin";

export type DifficultyLevel = "debutant" | "intermediaire" | "avance";

export type BodyRegion =
  | "membre_superieur"
  | "membre_inferieur"
  | "bassin"
  | "rachis"
  | "urgences";

export type CaseType = "qcm" | "radio" | "cat" | "cas_clinique";

export type QuestionType = "single_choice" | "multiple_choice" | "text";

export type CaseStatusValue = "non_commence" | "en_cours" | "termine";

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  level: string;
  avatar_url?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Answer {
  id: string;
  question_id: string;
  answer_text: string;
  is_correct: boolean;
  order_index: number;
}

export interface Question {
  id: string;
  case_id: string;
  question_text: string;
  question_type: QuestionType;
  explanation?: string | null;
  order_index: number;
  answers: Answer[];
}

export interface TraumaCase {
  id: string;
  title: string;
  slug: string;
  clinical_story: string;
  age?: number | null;
  sex?: "M" | "F" | null;
  mechanism?: string | null;
  clinical_exam?: string | null;
  body_region: BodyRegion;
  difficulty: DifficultyLevel;
  case_type: CaseType;
  is_emergency: boolean;
  diagnosis?: string | null;
  radiology_findings?: string | null;
  classification?: string | null;
  management_plan?: string | null;
  treatment?: string | null;
  complications?: string | null;
  key_takeaways?: string | null;
  image_url?: string | null;
  source?: string | null;
  license?: string | null;
  estimated_minutes: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
  questions?: Question[];
  status?: CaseStatusValue;
}

export interface Attempt {
  id: string;
  user_id: string;
  case_id: string;
  score: number;
  total_questions: number;
  correct_answers: number;
  started_at: string;
  completed_at?: string | null;
}

export interface AttemptAnswer {
  id: string;
  attempt_id: string;
  question_id: string;
  answer_id?: string | null;
  is_correct: boolean;
  created_at: string;
}

export interface Favorite {
  id: string;
  user_id: string;
  case_id: string;
  created_at: string;
}

export interface LibraryArticle {
  id: string;
  title: string;
  slug: string;
  body_region: BodyRegion;
  definition?: string | null;
  mechanism?: string | null;
  clinical_signs?: string | null;
  radiology?: string | null;
  classification?: string | null;
  management_plan?: string | null;
  treatment?: string | null;
  complications?: string | null;
  exam_pitfalls?: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserProgressStats {
  user_id: string;
  cases_completed: number;
  average_score: number;
  total_attempts: number;
}

// ----------------------------------------------------------------------------
// Libellés affichage FR pour les enums
// ----------------------------------------------------------------------------
export const BODY_REGION_LABELS: Record<BodyRegion, string> = {
  membre_superieur: "Membre supérieur",
  membre_inferieur: "Membre inférieur",
  bassin: "Bassin",
  rachis: "Rachis",
  urgences: "Urgences",
};

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  debutant: "Débutant",
  intermediaire: "Intermédiaire",
  avance: "Avancé",
};

export const CASE_TYPE_LABELS: Record<CaseType, string> = {
  qcm: "QCM",
  radio: "Radiographie",
  cat: "CAT",
  cas_clinique: "Cas clinique",
};

export const CASE_STATUS_LABELS: Record<CaseStatusValue, string> = {
  non_commence: "Non commencé",
  en_cours: "En cours",
  termine: "Terminé",
};

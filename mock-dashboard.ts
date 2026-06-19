import { BODY_REGION_LABELS, type BodyRegion } from "@/lib/types";

export const MOCK_USER = {
  full_name: "Yasmine El Amrani",
  email: "yasmine.elamrani@example.com",
  level: "Externe 5ème année",
  avatar_initials: "YE",
};

export const MOCK_DASHBOARD_STATS = {
  global_progress: 64,
  cases_completed: 38,
  cases_total: 60,
  average_score: 78,
  streak_days: 9,
  best_streak: 14,
};

export const MOCK_REGION_PROGRESS: {
  region: BodyRegion;
  label: string;
  completed: number;
  total: number;
}[] = [
  { region: "membre_superieur", label: BODY_REGION_LABELS.membre_superieur, completed: 14, total: 18 },
  { region: "membre_inferieur", label: BODY_REGION_LABELS.membre_inferieur, completed: 12, total: 20 },
  { region: "bassin", label: BODY_REGION_LABELS.bassin, completed: 4, total: 8 },
  { region: "rachis", label: BODY_REGION_LABELS.rachis, completed: 5, total: 9 },
  { region: "urgences", label: BODY_REGION_LABELS.urgences, completed: 3, total: 5 },
];

export const MOCK_RECENT_ACTIVITY = [
  {
    id: "act1",
    case_title: "Luxation antérieure gléno-humérale",
    score: 100,
    date: "Il y a 2 heures",
  },
  {
    id: "act2",
    case_title: "Fracture du col fémoral, sujet âgé",
    score: 75,
    date: "Hier",
  },
  {
    id: "act3",
    case_title: "Entorse grave de cheville",
    score: 90,
    date: "Il y a 2 jours",
  },
  {
    id: "act4",
    case_title: "Fracture du radius distal",
    score: 60,
    date: "Il y a 3 jours",
  },
];

export const MOCK_RECOMMENDATIONS = [
  {
    id: "rec1",
    title: "Fracture-tassement du rachis lombaire",
    reason: "Région la moins travaillée cette semaine",
  },
  {
    id: "rec2",
    title: "Fracture ouverte de jambe — CAT en urgence",
    reason: "Renforcer les conduites à tenir en urgence",
  },
  {
    id: "rec3",
    title: "Quiz rapide — Membre inférieur",
    reason: "10 questions pour consolider tes acquis",
  },
];

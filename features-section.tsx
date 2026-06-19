import { SectionHeading } from "@/components/marketing/method-section";
import { Card } from "@/components/ui/card";
import {
  FileStack,
  Zap,
  Scan,
  Library,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

const FEATURES = [
  {
    icon: FileStack,
    title: "Cas cliniques progressifs",
    description:
      "Histoire, examen, imagerie et questions structurées comme une vraie consultation.",
  },
  {
    icon: Zap,
    title: "Quiz rapides chronométrés",
    description:
      "10 questions aléatoires pour réviser efficacement entre deux gardes.",
  },
  {
    icon: Scan,
    title: "Interprétation radiologique",
    description:
      "Entraîne ton œil à repérer trait, déplacement et urgence sur de vraies images.",
  },
  {
    icon: Library,
    title: "Bibliothèque de fiches",
    description:
      "Définition, mécanisme, classification, CAT — l'essentiel structuré par pathologie.",
  },
  {
    icon: TrendingUp,
    title: "Suivi de progression",
    description:
      "Score moyen, streak, régions travaillées : visualise tes points forts et lacunes.",
  },
  {
    icon: ShieldCheck,
    title: "Corrections détaillées",
    description:
      "Chaque réponse est expliquée avec les pièges classiques d'examen à éviter.",
  },
];

export function FeaturesSection() {
  return (
    <section id="fonctionnalites" className="border-b border-white/[0.06] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Fonctionnalités"
          title="Tout ce qu'il faut pour t'entraîner sérieusement"
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <Card key={feature.title} className="p-7">
              <span className="flex size-10 items-center justify-center rounded-xl bg-clinical-blue/10 text-clinical-blue">
                <feature.icon className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-lg text-paper">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-steel">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Eye, Stethoscope, GitBranch, CheckCircle2 } from "lucide-react";

const STEPS = [
  {
    icon: Eye,
    title: "Observer",
    description:
      "Analyse l'histoire clinique, l'examen et la radiographie comme face à un vrai patient.",
  },
  {
    icon: Stethoscope,
    title: "Diagnostiquer",
    description:
      "Identifie les signes radiologiques clés et formule un diagnostic argumenté.",
  },
  {
    icon: GitBranch,
    title: "Décider",
    description:
      "Détermine la conduite à tenir : immobilisation, avis spécialisé, urgence chirurgicale.",
  },
  {
    icon: CheckCircle2,
    title: "Corriger",
    description:
      "Compare ta démarche à la correction détaillée et retiens les points clés.",
  },
];

export function MethodSection() {
  return (
    <section id="methode" className="border-b border-white/[0.06] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="La méthode"
          title="Une démarche clinique reproduite fidèlement"
          description="Chaque cas suit le raisonnement réel d'une consultation de traumatologie, du premier symptôme à la décision thérapeutique."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <div key={step.title} className="relative bg-ink p-7">
              <span className="font-mono text-xs text-steel-dim">
                {String(i + 1).padStart(2, "0")}
              </span>
              <step.icon className="mt-4 size-6 text-clinical-blue" />
              <h3 className="mt-4 font-display text-xl text-paper">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-steel">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span className="font-mono text-xs uppercase tracking-widest text-cyan-trace">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl leading-tight text-balance text-paper sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-steel">
          {description}
        </p>
      )}
    </div>
  );
}

import { ButtonLink } from "@/components/ui/button";
import { ArrowRight, FileStack, ActivitySquare } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] px-6 pt-20 pb-24 md:pt-28 md:pb-32">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-clinical-blue/[0.07] blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left — copy */}
        <div className="animate-[fade-up_0.7s_cubic-bezier(0.16,1,0.3,1)_forwards]">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5">
            <span className="size-1.5 rounded-full bg-cyan-trace animate-pulse-dot" />
            <span className="font-mono text-xs tracking-wide text-steel">
              Plateforme d&apos;entraînement clinique
            </span>
          </div>

          <h1 className="font-display text-4xl leading-[1.08] text-balance text-paper sm:text-5xl lg:text-6xl">
            Maîtrise la traumatologie,{" "}
            <span className="italic text-cyan-trace">un cas clinique</span>{" "}
            à la fois.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel">
            Entraîne-toi avec des cas cliniques interactifs, des
            radiographies commentées, des QCM corrigés et des conduites à
            tenir structurées.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
            <ButtonLink
              href="/register"
              variant="primary"
              size="lg"
              icon={<ArrowRight className="size-4" />}
            >
              Commencer l&apos;entraînement
            </ButtonLink>
            <ButtonLink
              href="/cases"
              variant="outline"
              size="lg"
              icon={<FileStack className="size-4" />}
              iconPosition="left"
            >
              Explorer les cas
            </ButtonLink>
          </div>

          <div className="mt-12 flex items-center gap-8 border-t border-white/[0.06] pt-7">
            <HeroMetric value="240+" label="Cas cliniques" />
            <HeroMetric value="1 800+" label="QCM corrigés" />
            <HeroMetric value="320+" label="Radios commentées" />
          </div>
        </div>

        {/* Right — signature: negatoscope viewer with case sheet overlay */}
        <div className="relative animate-[fade-up_0.9s_cubic-bezier(0.16,1,0.3,1)_forwards]">
          <NegatoscopeHero />
        </div>
      </div>
    </section>
  );
}

function HeroMetric({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-mono text-2xl font-semibold text-paper">{value}</div>
      <div className="text-xs text-steel-dim">{label}</div>
    </div>
  );
}

function NegatoscopeHero() {
  return (
    <div className="relative mx-auto max-w-md">
      {/* Negatoscope frame */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#05080f] p-3 shadow-2xl">
        <div className="relative overflow-hidden rounded-2xl bg-[#070b14]">
          {/* Radiograph silhouette (wrist, stylized) */}
          <svg
            viewBox="0 0 360 420"
            className="h-[420px] w-full opacity-90"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="boneGlow" cx="50%" cy="40%" r="65%">
                <stop offset="0%" stopColor="#d8dde6" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#d8dde6" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="360" height="420" fill="#070b14" />
            {/* Radius / ulna stylized shapes */}
            <g stroke="#aab4c4" strokeWidth="2.5" fill="none" opacity="0.85">
              <path d="M150 40 L145 220 Q143 250 160 270 L168 320" />
              <path d="M210 40 L218 215 Q221 248 205 268 L195 320" />
              <path d="M160 270 L150 380" />
              <path d="M205 268 L215 380" />
              <ellipse cx="150" cy="40" rx="14" ry="22" />
              <ellipse cx="210" cy="40" rx="13" ry="20" />
              {/* Fracture line - the diagnostic detail */}
              <path
                d="M132 232 L178 244"
                stroke="#4fd1c5"
                strokeWidth="3"
                opacity="0.9"
              />
            </g>
            <circle cx="180" cy="200" r="140" fill="url(#boneGlow)" opacity="0.15" />
          </svg>

          {/* Scanning windowing bar */}
          <div className="pointer-events-none absolute inset-x-0 top-1/2 h-24 -translate-y-1/2 bg-gradient-to-b from-transparent via-cyan-trace/[0.06] to-transparent animate-scan" />

          <div className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-widest text-cyan-trace/70">
            Cas · Poignet · F/P
          </div>
        </div>
      </div>

      {/* Glassmorphism case-sheet overlay */}
      <div className="glass absolute -bottom-8 -left-6 w-[78%] rounded-2xl p-5 sm:-left-10">
        <div className="mb-3 flex items-center gap-2">
          <ActivitySquare className="size-3.5 text-clinical-blue" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-clinical-blue">
            Diagnostic confirmé
          </span>
        </div>
        <p className="font-display text-sm leading-snug text-paper">
          Fracture du radius distal — déplacement postérieur, type
          Pouteau-Colles
        </p>
        <div className="mt-3 flex items-center gap-2 text-xs text-steel">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-ink-3">
            <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-clinical-blue to-cyan-trace" />
          </div>
          <span className="font-mono text-cyan-trace">86%</span>
        </div>
      </div>
    </div>
  );
}

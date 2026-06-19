import { SectionHeading } from "@/components/marketing/method-section";
import { ButtonLink } from "@/components/ui/button";
import { ClinicalDataRow } from "@/components/cases/clinical-panels";
import { ArrowRight, Check } from "lucide-react";

export function CaseShowcaseSection() {
  return (
    <section id="cas-cliniques" className="border-b border-white/[0.06] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Cas cliniques + Radio + CAT"
          title="Une expérience clinique complète, du dossier à la décision"
          description="Chaque cas combine histoire clinique, imagerie radiologique et conduite à tenir, structurés comme un vrai compte-rendu."
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
          {/* Mock case sheet */}
          <div className="surface-card rounded-2xl p-7">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-trace">
              Cas · CASE-0042
            </span>
            <h3 className="mt-3 font-display text-2xl text-paper text-balance">
              Chute de sa hauteur, douleur de hanche
            </h3>

            <div className="mt-5">
              <ClinicalDataRow label="Âge / Sexe" value="82 ans / F" />
              <ClinicalDataRow label="Mécanisme" value="Chute de sa hauteur" />
              <ClinicalDataRow label="Région" value="Membre inférieur" />
              <ClinicalDataRow label="Urgence" value="Oui" />
            </div>

            <div className="mt-5 rounded-xl border border-clinical-blue/25 bg-clinical-blue/[0.05] p-4">
              <p className="text-xs uppercase tracking-widest text-clinical-blue">
                CAT immédiate
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-paper-dim">
                Bilan préopératoire urgent, antalgie multimodale, chirurgie
                précoce avant 48h.
              </p>
            </div>
          </div>

          {/* Value points */}
          <div className="space-y-6">
            {[
              "Histoire clinique réaliste avec âge, mécanisme et examen détaillé",
              "Radiographie commentée avec viewer zoomable",
              "QCM corrigés question par question",
              "Classification et CAT structurées comme en stage",
              "Résumé final à retenir pour la révision",
            ].map((point) => (
              <div key={point} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-cyan-trace/15 text-cyan-trace">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                <p className="text-sm leading-relaxed text-paper-dim">{point}</p>
              </div>
            ))}

            <ButtonLink
              href="/cases"
              variant="outline"
              size="md"
              icon={<ArrowRight className="size-4" />}
              className="mt-4"
            >
              Voir tous les cas
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

const STATS = [
  { value: "240+", label: "Cas cliniques" },
  { value: "1 800+", label: "QCM corrigés" },
  { value: "320+", label: "Radiographies" },
  { value: "98%", label: "Corrections détaillées" },
];

export function StatsSection() {
  return (
    <section className="border-b border-white/[0.06] px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-mono text-3xl font-semibold text-paper sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs uppercase tracking-widest text-steel-dim">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingTeaserSection() {
  return (
    <section className="border-b border-white/[0.06] px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <span className="font-mono text-xs uppercase tracking-widest text-cyan-trace">
          Premium
        </span>
        <h2 className="mt-3 font-display text-3xl text-balance text-paper sm:text-4xl">
          L&apos;accès complet arrive bientôt
        </h2>
        <p className="mt-4 text-base leading-relaxed text-steel">
          L&apos;intégralité des cas, de la bibliothèque et du suivi de
          progression sera bientôt disponible en abonnement premium.
          Inscris-toi pour être informé du lancement et profiter d&apos;un
          tarif de pré-lancement.
        </p>
        <ButtonLink href="/register" variant="primary" size="lg" className="mt-8">
          Rejoindre la liste d&apos;attente
        </ButtonLink>
      </div>
    </section>
  );
}

export function MarketingFooter() {
  return (
    <footer className="px-6 py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div>
          <span className="font-display text-lg text-paper">TraumaMaster</span>
          <p className="mt-1 text-sm text-steel-dim">
            Plateforme d&apos;apprentissage en traumatologie et orthopédie.
          </p>
        </div>
        <div className="flex items-center gap-8 text-sm text-steel">
          <a href="#methode" className="hover:text-paper transition-colors">
            Méthode
          </a>
          <a href="#fonctionnalites" className="hover:text-paper transition-colors">
            Fonctionnalités
          </a>
          <a href="/login" className="hover:text-paper transition-colors">
            Connexion
          </a>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/[0.06] pt-6 text-center text-xs text-steel-dim sm:text-left">
        © {new Date().getFullYear()} TraumaMaster. Contenu pédagogique à usage
        éducatif — ne remplace pas une formation médicale certifiante.
      </div>
    </footer>
  );
}

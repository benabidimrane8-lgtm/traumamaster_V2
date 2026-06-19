import type { TraumaCase, LibraryArticle } from "@/lib/types";

// ============================================================================
// Données mockées — utilisées tant que Supabase n'est pas connecté.
// Structure identique aux lignes retournées par Supabase pour un swap direct.
// ============================================================================

export const MOCK_CASES: TraumaCase[] = [
  {
    id: "c1",
    title: "Chute sur la main, douleur du poignet",
    slug: "fracture-radius-distal-chute-main",
    clinical_story:
      "Patient de 17 ans, chute sur la main en extension pendant un match de football. Douleur du poignet droit, tuméfaction, impotence fonctionnelle.",
    age: 17,
    sex: "M",
    mechanism: "Chute sur la main en hyperextension",
    clinical_exam:
      "Tuméfaction en « dos de fourchette », douleur exquise à la palpation du radius distal, impotence fonctionnelle totale du poignet. Pouls radial perçu, sensibilité conservée.",
    body_region: "membre_superieur",
    difficulty: "debutant",
    case_type: "cas_clinique",
    is_emergency: false,
    diagnosis: "Fracture du radius distal (type Pouteau-Colles)",
    radiology_findings:
      "Trait de fracture métaphysaire radial distal, bascule postérieure, impaction, absence d'atteinte articulaire franche.",
    classification: "Classification de Frykman — type II",
    management_plan:
      "Immobilisation, antalgie, examen neurovasculaire systématique. Avis orthopédique si déplacement important ou atteinte articulaire.",
    treatment:
      "Réduction orthopédique sous anesthésie locorégionale puis immobilisation plâtrée 6 semaines. Chirurgie si instabilité ou échec de réduction.",
    complications:
      "Syndrome du canal carpien, algodystrophie, cal vicieux, raideur résiduelle.",
    key_takeaways:
      "Toujours rechercher un déplacement, une atteinte articulaire et vérifier l'examen neurovasculaire avant toute immobilisation.",
    image_url:
      "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?q=80&w=1200&auto=format&fit=crop",
    source: "Cas pédagogique",
    license: "Usage éducatif",
    estimated_minutes: 12,
    is_published: true,
    created_at: "2026-01-10T09:00:00Z",
    updated_at: "2026-01-10T09:00:00Z",
    status: "non_commence",
    questions: [
      {
        id: "q1",
        case_id: "c1",
        question_text: "Quel examen demander en première intention ?",
        question_type: "single_choice",
        explanation:
          "La radiographie standard face + profil du poignet est l'examen de première intention devant une suspicion de fracture.",
        order_index: 1,
        answers: [
          { id: "a1", question_id: "q1", answer_text: "Radiographie face/profil du poignet", is_correct: true, order_index: 1 },
          { id: "a2", question_id: "q1", answer_text: "IRM du poignet", is_correct: false, order_index: 2 },
          { id: "a3", question_id: "q1", answer_text: "Échographie", is_correct: false, order_index: 3 },
          { id: "a4", question_id: "q1", answer_text: "Scanner d'emblée", is_correct: false, order_index: 4 },
        ],
      },
      {
        id: "q2",
        case_id: "c1",
        question_text: "Quel est le diagnostic le plus probable ?",
        question_type: "single_choice",
        explanation:
          "Le mécanisme (chute sur main en extension) associé à la déformation en dos de fourchette est très évocateur d'une fracture de Pouteau-Colles.",
        order_index: 2,
        answers: [
          { id: "a5", question_id: "q2", answer_text: "Fracture du radius distal", is_correct: true, order_index: 1 },
          { id: "a6", question_id: "q2", answer_text: "Entorse du poignet", is_correct: false, order_index: 2 },
          { id: "a7", question_id: "q2", answer_text: "Fracture du scaphoïde", is_correct: false, order_index: 3 },
        ],
      },
      {
        id: "q3",
        case_id: "c1",
        question_text: "Quand demander un avis chirurgical urgent ?",
        question_type: "multiple_choice",
        explanation:
          "Un avis orthopédique urgent est requis en cas de déplacement important, fracture ouverte, ou trouble neurovasculaire.",
        order_index: 3,
        answers: [
          { id: "a8", question_id: "q3", answer_text: "Déplacement important", is_correct: true, order_index: 1 },
          { id: "a9", question_id: "q3", answer_text: "Fracture ouverte", is_correct: true, order_index: 2 },
          { id: "a10", question_id: "q3", answer_text: "Trouble neurovasculaire", is_correct: true, order_index: 3 },
          { id: "a11", question_id: "q3", answer_text: "Douleur seule sans signe de gravité", is_correct: false, order_index: 4 },
        ],
      },
    ],
  },
  {
    id: "c2",
    title: "Chute de sa hauteur, douleur de hanche chez une patiente âgée",
    slug: "fracture-col-femoral-sujet-age",
    clinical_story:
      "Patiente de 82 ans, chute de sa hauteur à domicile. Impossibilité de se relever, douleur de hanche gauche, membre raccourci et en rotation externe.",
    age: 82,
    sex: "F",
    mechanism: "Chute de sa hauteur (mécanisme à faible énergie)",
    clinical_exam:
      "Membre inférieur gauche raccourci, en adduction et rotation externe. Douleur à la mobilisation, impotence fonctionnelle totale.",
    body_region: "membre_inferieur",
    difficulty: "intermediaire",
    case_type: "cas_clinique",
    is_emergency: true,
    diagnosis: "Fracture du col fémoral gauche",
    radiology_findings:
      "Trait de fracture cervicale, déplacement variable selon Garden, rupture de la trabéculation osseuse normale.",
    classification: "Classification de Garden (I à IV)",
    management_plan:
      "Bilan préopératoire urgent, antalgie multimodale, prévention des complications de décubitus, chirurgie précoce (< 48h).",
    treatment:
      "Garden I-II : ostéosynthèse. Garden III-IV : prothèse (PTH ou hémi-arthroplastie) selon l'âge et l'autonomie.",
    complications:
      "Nécrose de la tête fémorale, pseudarthrose, complications de décubitus, mortalité périopératoire élevée chez le sujet âgé.",
    key_takeaways:
      "Chez le sujet âgé, toute chute avec impotence fonctionnelle de hanche est une fracture du col fémoral jusqu'à preuve du contraire — c'est une urgence chirurgicale fonctionnelle et vitale.",
    image_url:
      "https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=1200&auto=format&fit=crop",
    source: "Cas pédagogique",
    license: "Usage éducatif",
    estimated_minutes: 15,
    is_published: true,
    created_at: "2026-01-12T09:00:00Z",
    updated_at: "2026-01-12T09:00:00Z",
    status: "en_cours",
    questions: [
      {
        id: "q4",
        case_id: "c2",
        question_text: "Quelle classification utiliser pour décrire le déplacement ?",
        question_type: "single_choice",
        explanation: "La classification de Garden décrit le degré de déplacement des fractures du col fémoral en 4 stades.",
        order_index: 1,
        answers: [
          { id: "a12", question_id: "q4", answer_text: "Classification de Garden", is_correct: true, order_index: 1 },
          { id: "a13", question_id: "q4", answer_text: "Classification de Frykman", is_correct: false, order_index: 2 },
          { id: "a14", question_id: "q4", answer_text: "Classification de Neer", is_correct: false, order_index: 3 },
        ],
      },
    ],
  },
  {
    id: "c3",
    title: "Chute à ski, épaule bloquée en rotation externe",
    slug: "luxation-anterieure-epaule-ski",
    clinical_story:
      "Patient de 28 ans, chute à ski avec bras en abduction-rotation externe forcée. Douleur intense de l'épaule, attitude des traumatisés du membre supérieur.",
    age: 28,
    sex: "M",
    mechanism: "Traumatisme en abduction-rotation externe forcée",
    clinical_exam:
      "Signe de l'épaulette, coup de hache externe, comblement du sillon delto-pectoral, bras bloqué en légère abduction-rotation externe.",
    body_region: "membre_superieur",
    difficulty: "intermediaire",
    case_type: "cas_clinique",
    is_emergency: true,
    diagnosis: "Luxation antérieure gléno-humérale",
    radiology_findings:
      "Perte de rapport entre la tête humérale et la glène, tête humérale en position sous-coracoïdienne.",
    classification: "Luxation antéro-interne sous-coracoïdienne",
    management_plan:
      "Examen neurovasculaire avant et après réduction (nerf axillaire +++), réduction sous sédation, contention.",
    treatment:
      "Réduction orthopédique précoce (manœuvre douce), immobilisation coude au corps 3 semaines, rééducation.",
    complications:
      "Lésion du nerf axillaire, encoche de Hill-Sachs, lésion de Bankart, instabilité chronique récidivante.",
    key_takeaways:
      "Toujours tester la sensibilité du moignon de l'épaule (nerf axillaire) avant ET après réduction, et la documenter.",
    image_url:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop",
    source: "Cas pédagogique",
    license: "Usage éducatif",
    estimated_minutes: 10,
    is_published: true,
    created_at: "2026-01-14T09:00:00Z",
    updated_at: "2026-01-14T09:00:00Z",
    status: "termine",
    questions: [
      {
        id: "q5",
        case_id: "c3",
        question_text: "Quel nerf doit impérativement être testé avant et après réduction ?",
        question_type: "single_choice",
        explanation: "Le nerf axillaire (circonflexe) est le plus exposé lors d'une luxation antérieure d'épaule.",
        order_index: 1,
        answers: [
          { id: "a15", question_id: "q5", answer_text: "Nerf axillaire (circonflexe)", is_correct: true, order_index: 1 },
          { id: "a16", question_id: "q5", answer_text: "Nerf médian", is_correct: false, order_index: 2 },
          { id: "a17", question_id: "q5", answer_text: "Nerf ulnaire", is_correct: false, order_index: 3 },
        ],
      },
    ],
  },
  {
    id: "c4",
    title: "Entorse de cheville après réception de saut",
    slug: "entorse-grave-cheville-basketball",
    clinical_story:
      "Joueuse de basketball de 22 ans, réception de saut en inversion forcée de la cheville droite. Douleur latérale immédiate, impossibilité d'appui.",
    age: 22,
    sex: "F",
    mechanism: "Inversion forcée de la cheville",
    clinical_exam:
      "Tuméfaction en « œuf de pigeon » sous-malléolaire externe, ecchymose, douleur à la palpation du ligament talo-fibulaire antérieur, impossibilité d'appui complet.",
    body_region: "membre_inferieur",
    difficulty: "debutant",
    case_type: "radio",
    is_emergency: false,
    diagnosis: "Entorse grave du ligament talo-fibulaire antérieur",
    radiology_findings:
      "Radiographie standard normale (règles d'Ottawa à appliquer pour décider de l'imagerie). Absence de trait de fracture.",
    classification: "Grade II-III (rupture partielle à totale)",
    management_plan:
      "Application des règles d'Ottawa pour décider de la radiographie, protocole RICE, antalgie, réévaluation à J7.",
    treatment:
      "Immobilisation par attelle stabilisatrice, décharge initiale courte, rééducation proprioceptive précoce.",
    complications: "Instabilité chronique, entorses à répétition, syndrome du sinus du tarse.",
    key_takeaways:
      "Les règles d'Ottawa permettent d'éviter une radiographie inutile : douleur à la palpation osseuse ou incapacité à faire 4 pas imposent l'imagerie.",
    image_url:
      "https://images.unsplash.com/photo-1576765608866-5b51f8d4e7d8?q=80&w=1200&auto=format&fit=crop",
    source: "Cas pédagogique",
    license: "Usage éducatif",
    estimated_minutes: 8,
    is_published: true,
    created_at: "2026-01-16T09:00:00Z",
    updated_at: "2026-01-16T09:00:00Z",
    status: "non_commence",
    questions: [
      {
        id: "q6",
        case_id: "c4",
        question_text: "Quel outil clinique guide l'indication de la radiographie de cheville ?",
        question_type: "single_choice",
        explanation: "Les règles d'Ottawa permettent de cibler les indications de radiographie et d'éviter les examens inutiles.",
        order_index: 1,
        answers: [
          { id: "a18", question_id: "q6", answer_text: "Les règles d'Ottawa", is_correct: true, order_index: 1 },
          { id: "a19", question_id: "q6", answer_text: "Le score de Garden", is_correct: false, order_index: 2 },
          { id: "a20", question_id: "q6", answer_text: "La classification de Neer", is_correct: false, order_index: 3 },
        ],
      },
    ],
  },
  {
    id: "c5",
    title: "Accident de moto, jambe déformée et plaie ouverte",
    slug: "fracture-ouverte-jambe-amv",
    clinical_story:
      "Patient de 34 ans, accident de moto à haute vélocité. Déformation évidente de la jambe gauche avec plaie de 4 cm laissant apparaître l'os.",
    age: 34,
    sex: "M",
    mechanism: "Accident de la voie publique à haute énergie",
    clinical_exam:
      "Plaie de 4 cm en regard du foyer de fracture avec exposition osseuse, déformation, œdème majeur, pouls pédieux à vérifier impérativement.",
    body_region: "urgences",
    difficulty: "avance",
    case_type: "cat",
    is_emergency: true,
    diagnosis: "Fracture ouverte de jambe (tibia-péroné), Gustilo-Anderson à préciser",
    radiology_findings: "Trait de fracture diaphysaire tibial et fibulaire, comminution possible selon l'énergie du traumatisme.",
    classification: "Classification de Gustilo-Anderson (I à IIIc)",
    management_plan:
      "Prise en charge en extrême urgence : parage chirurgical, antibioprophylaxie précoce, prévention antitétanique, fixation externe en urgence, surveillance du syndrome de loges.",
    treatment:
      "Lavage abondant, parage des tissus dévitalisés, stabilisation (fixateur externe le plus souvent en premier temps), couverture cutanée différée si besoin.",
    complications:
      "Infection osseuse, syndrome de loges, pseudarthrose, retard de consolidation, amputation dans les formes sévères.",
    key_takeaways:
      "Une fracture ouverte est une urgence chirurgicale : antibiotiques précoces, parage rapide, et surveillance neurovasculaire répétée pour ne pas méconnaître un syndrome de loges.",
    image_url:
      "https://images.unsplash.com/photo-1551601651-2a8555f1a136?q=80&w=1200&auto=format&fit=crop",
    source: "Cas pédagogique",
    license: "Usage éducatif",
    estimated_minutes: 18,
    is_published: true,
    created_at: "2026-01-18T09:00:00Z",
    updated_at: "2026-01-18T09:00:00Z",
    status: "non_commence",
    questions: [
      {
        id: "q7",
        case_id: "c5",
        question_text: "Quelle classification décrit la gravité d'une fracture ouverte ?",
        question_type: "single_choice",
        explanation: "La classification de Gustilo-Anderson évalue la gravité des fractures ouvertes selon la taille de la plaie et l'atteinte des tissus mous.",
        order_index: 1,
        answers: [
          { id: "a21", question_id: "q7", answer_text: "Classification de Gustilo-Anderson", is_correct: true, order_index: 1 },
          { id: "a22", question_id: "q7", answer_text: "Classification de Garden", is_correct: false, order_index: 2 },
          { id: "a23", question_id: "q7", answer_text: "Classification de Frykman", is_correct: false, order_index: 3 },
        ],
      },
    ],
  },
  {
    id: "c6",
    title: "Chute à vélo, douleur du rachis lombaire",
    slug: "fracture-tassement-rachis-lombaire",
    clinical_story:
      "Cycliste de 45 ans, chute avec réception sur le dos. Douleur rachidienne lombaire intense, pas de déficit moteur ni sensitif rapporté.",
    age: 45,
    sex: "M",
    mechanism: "Chute avec compression axiale du rachis",
    clinical_exam:
      "Douleur exquise à la palpation des épineuses lombaires, absence de déficit neurologique des membres inférieurs, recherche d'un syndrome de la queue de cheval négative.",
    body_region: "rachis",
    difficulty: "avance",
    case_type: "cas_clinique",
    is_emergency: true,
    diagnosis: "Fracture-tassement vertébrale lombaire",
    radiology_findings:
      "Perte de hauteur du corps vertébral, à différencier d'un éclatement avec recul du mur postérieur (scanner si doute).",
    classification: "Classification de Magerl (A, B, C)",
    management_plan:
      "Recherche systématique d'un déficit neurologique, scanner rachidien au moindre doute, repos au lit strict initial, avis neurochirurgical/orthopédique selon stabilité.",
    treatment:
      "Corset selon stabilité, chirurgie (ostéosynthèse) si instabilité ou déficit neurologique associé.",
    complications: "Instabilité rachidienne secondaire, déficit neurologique différé, douleur chronique.",
    key_takeaways:
      "Toute douleur rachidienne post-traumatique impose un examen neurologique complet des 4 membres et la recherche de signes de la queue de cheval.",
    image_url:
      "https://images.unsplash.com/photo-1583912267550-d6c2ac3196c0?q=80&w=1200&auto=format&fit=crop",
    source: "Cas pédagogique",
    license: "Usage éducatif",
    estimated_minutes: 16,
    is_published: true,
    created_at: "2026-01-20T09:00:00Z",
    updated_at: "2026-01-20T09:00:00Z",
    status: "non_commence",
    questions: [
      {
        id: "q8",
        case_id: "c6",
        question_text: "Quel signe neurologique doit être recherché en priorité ?",
        question_type: "single_choice",
        explanation: "Le syndrome de la queue de cheval est une urgence chirurgicale à éliminer systématiquement.",
        order_index: 1,
        answers: [
          { id: "a24", question_id: "q8", answer_text: "Syndrome de la queue de cheval", is_correct: true, order_index: 1 },
          { id: "a25", question_id: "q8", answer_text: "Signe de Tinel", is_correct: false, order_index: 2 },
          { id: "a26", question_id: "q8", answer_text: "Signe de Lasègue isolé", is_correct: false, order_index: 3 },
        ],
      },
    ],
  },

  {
    id: "c7",
    title: "Traumatisme du genou après torsion au football",
    slug: "entorse-grave-genou-lca",
    clinical_story: "Étudiant de 22 ans, torsion du genou droit lors d'un changement d'appui, sensation de craquement et épanchement rapide.",
    age: 22,
    sex: "M",
    mechanism: "Torsion en valgus-rotation externe",
    clinical_exam: "Genou augmenté de volume, douleur du compartiment interne, tiroir antérieur difficile à tester à chaud, pouls pédieux présent.",
    body_region: "membre_inferieur",
    difficulty: "intermediaire",
    case_type: "cas_clinique",
    is_emergency: false,
    diagnosis: "Suspicion de rupture du ligament croisé antérieur avec entorse grave du genou",
    radiology_findings: "Radiographies face/profil pour éliminer fracture-arrachement ou fracture du plateau tibial ; IRM à distance pour bilan ligamentaire.",
    classification: "Entorse bénigne, moyenne ou grave selon atteinte ligamentaire",
    management_plan: "Antalgie, glaçage, immobilisation courte, appui protégé, radiographie si critères d'Ottawa genou, consultation spécialisée.",
    treatment: "Rééducation précoce ; reconstruction ligamentaire selon âge, sport, instabilité et lésions associées.",
    complications: "Instabilité chronique, lésions méniscales secondaires, arthrose précoce.",
    key_takeaways: "Un épanchement rapide après craquement oriente vers une lésion intra-articulaire grave, souvent LCA.",
    image_url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop",
    source: "Cas pédagogique",
    license: "Usage éducatif",
    estimated_minutes: 14,
    is_published: true,
    created_at: "2026-02-01T09:00:00Z",
    updated_at: "2026-02-01T09:00:00Z",
    status: "non_commence",
    questions: [
      { id: "q100", case_id: "c7", question_text: "Quel élément rend l'entorse du genou suspecte de gravité ?", question_type: "single_choice", explanation: "Le craquement avec hémarthrose rapide traduit souvent une rupture ligamentaire intra-articulaire, notamment du LCA.", order_index: 1, answers: [
        { id: "a100", question_id: "q100", answer_text: "Craquement avec épanchement rapide", is_correct: true, order_index: 1 },
        { id: "a101", question_id: "q100", answer_text: "Douleur isolée sans gonflement", is_correct: false, order_index: 2 },
        { id: "a102", question_id: "q100", answer_text: "Fièvre d'emblée", is_correct: false, order_index: 3 }
      ]},
      { id: "q101", case_id: "c7", question_text: "Quel examen est utile en urgence pour ne pas manquer une fracture associée ?", question_type: "single_choice", explanation: "La radiographie standard permet d'éliminer fracture du plateau tibial, arrachement des épines tibiales ou fracture ostéochondrale.", order_index: 2, answers: [
        { id: "a103", question_id: "q101", answer_text: "Radiographie du genou face et profil", is_correct: true, order_index: 1 },
        { id: "a104", question_id: "q101", answer_text: "Scintigraphie osseuse", is_correct: false, order_index: 2 },
        { id: "a105", question_id: "q101", answer_text: "Doppler systématique", is_correct: false, order_index: 3 }
      ]},
      { id: "q102", case_id: "c7", question_text: "Quelle prise en charge initiale est correcte ?", question_type: "multiple_choice", explanation: "Le traitement initial est symptomatique : antalgie, glaçage, immobilisation courte et appui protégé avant bilan spécialisé.", order_index: 3, answers: [
        { id: "a106", question_id: "q102", answer_text: "Antalgie et glaçage", is_correct: true, order_index: 1 },
        { id: "a107", question_id: "q102", answer_text: "Appui protégé par cannes", is_correct: true, order_index: 2 },
        { id: "a108", question_id: "q102", answer_text: "Manipulation forcée immédiate", is_correct: false, order_index: 3 },
        { id: "a109", question_id: "q102", answer_text: "Immobilisation plâtrée de 3 mois systématique", is_correct: false, order_index: 4 }
      ]}
    ]
  },
  {
    id: "c8",
    title: "Plaie de jambe avec fracture ouverte",
    slug: "fracture-ouverte-jambe-urgence",
    clinical_story: "Homme de 31 ans renversé par une voiture. Plaie antéro-interne de jambe avec déformation douloureuse et saignement modéré.",
    age: 31,
    sex: "M",
    mechanism: "Accident de la voie publique à haute énergie",
    clinical_exam: "Plaie souillée, mobilité anormale du tibia, douleur importante, pouls distaux présents, sensibilité à contrôler.",
    body_region: "membre_inferieur",
    difficulty: "avance",
    case_type: "cas_clinique",
    is_emergency: true,
    diagnosis: "Fracture ouverte de jambe",
    radiology_findings: "Radiographies jambe face/profil incluant genou et cheville après stabilisation clinique.",
    classification: "Classification de Gustilo-Anderson",
    management_plan: "Pansement stérile, immobilisation, antalgie, antibioprophylaxie IV, prévention tétanique, bilan neurovasculaire et chirurgie urgente.",
    treatment: "Parage-lavage chirurgical, stabilisation par fixateur externe ou enclouage selon contexte, couverture cutanée secondaire si besoin.",
    complications: "Infection, pseudarthrose septique, syndrome des loges, amputation.",
    key_takeaways: "Toute fracture ouverte est une urgence médico-chirurgicale : antibiotiques précoces + parage urgent.",
    image_url: "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1200&auto=format&fit=crop",
    source: "Cas pédagogique",
    license: "Usage éducatif",
    estimated_minutes: 18,
    is_published: true,
    created_at: "2026-02-02T09:00:00Z",
    updated_at: "2026-02-02T09:00:00Z",
    status: "non_commence",
    questions: [
      { id: "q103", case_id: "c8", question_text: "Quelle mesure doit être réalisée le plus tôt possible ?", question_type: "single_choice", explanation: "L'antibioprophylaxie IV précoce diminue le risque infectieux et ne doit pas attendre le bloc.", order_index: 1, answers: [
        { id: "a110", question_id: "q103", answer_text: "Antibioprophylaxie intraveineuse précoce", is_correct: true, order_index: 1 },
        { id: "a111", question_id: "q103", answer_text: "Suture de la plaie aux urgences", is_correct: false, order_index: 2 },
        { id: "a112", question_id: "q103", answer_text: "Massage de la fracture", is_correct: false, order_index: 3 }
      ]},
      { id: "q104", case_id: "c8", question_text: "Quels éléments documenter avant immobilisation ?", question_type: "multiple_choice", explanation: "L'examen neurovasculaire initial doit être écrit : pouls, recoloration, motricité et sensibilité distales.", order_index: 2, answers: [
        { id: "a113", question_id: "q104", answer_text: "Pouls distaux", is_correct: true, order_index: 1 },
        { id: "a114", question_id: "q104", answer_text: "Sensibilité et motricité distales", is_correct: true, order_index: 2 },
        { id: "a115", question_id: "q104", answer_text: "Couleur de la blouse", is_correct: false, order_index: 3 }
      ]},
      { id: "q105", case_id: "c8", question_text: "Quelle complication aiguë redouter devant une douleur croissante sous immobilisation ?", question_type: "single_choice", explanation: "Le syndrome des loges associe douleur disproportionnée, tension des loges et parfois déficit neurologique tardif.", order_index: 3, answers: [
        { id: "a116", question_id: "q105", answer_text: "Syndrome des loges", is_correct: true, order_index: 1 },
        { id: "a117", question_id: "q105", answer_text: "Algodystrophie chronique", is_correct: false, order_index: 2 },
        { id: "a118", question_id: "q105", answer_text: "Hallux valgus", is_correct: false, order_index: 3 }
      ]}
    ]
  },
  {
    id: "c9",
    title: "Radiographie : luxation antérieure de l’épaule",
    slug: "radio-luxation-anterieure-epaule",
    clinical_story: "Patient après chute, bras en abduction-rotation externe, douleur et impossibilité de bouger l’épaule.",
    age: 34,
    sex: "M",
    mechanism: "Traumatisme direct ou indirect selon le contexte clinique",
    clinical_exam: "Signe de l’épaulette, perte du galbe deltoïdien, sensibilité du moignon à tester.",
    body_region: "membre_superieur",
    difficulty: "debutant",
    case_type: "radio",
    is_emergency: false,
    diagnosis: "Luxation antérieure de l’épaule",
    radiology_findings: "Analyse systématique : incidences adaptées, alignement, corticales, interlignes, parties molles et lésions associées.",
    classification: "Classification adaptée à la lésion, à préciser selon l'imagerie.",
    management_plan: "Radiographie avant réduction sauf urgence neurovasculaire, réduction sous antalgie-sédation puis contrôle post-réduction.",
    treatment: "Traitement orthopédique ou chirurgical selon déplacement, stabilité, terrain et urgence fonctionnelle.",
    complications: "Déplacement secondaire, raideur, douleur chronique, complication neurovasculaire ou infectieuse selon le cas.",
    key_takeaways: "Toujours raisonner en trois temps : urgence vitale, urgence fonctionnelle, puis traitement définitif.",
    image_url: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1200&auto=format&fit=crop",
    source: "Cas pédagogique",
    license: "Usage éducatif",
    estimated_minutes: 12,
    is_published: true,
    created_at: "2026-02-09T09:00:00Z",
    updated_at: "2026-02-09T09:00:00Z",
    status: "non_commence",
    questions: [
      { id: "q290", case_id: "c9", question_text: "Quel est le diagnostic le plus probable ?", question_type: "single_choice", explanation: "Les données cliniques et radiologiques orientent vers Luxation antérieure de l’épaule.", order_index: 1, answers: [
        { id: "a290", question_id: "q290", answer_text: "Luxation antérieure de l’épaule", is_correct: true, order_index: 1 },
        { id: "a291", question_id: "q290", answer_text: "Contusion simple sans gravité", is_correct: false, order_index: 2 },
        { id: "a292", question_id: "q290", answer_text: "Pathologie non traumatique isolée", is_correct: false, order_index: 3 }
      ]},
      { id: "q291", case_id: "c9", question_text: "Quels points vérifier systématiquement ?", question_type: "multiple_choice", explanation: "L'examen neurovasculaire et la recherche de lésions associées doivent être documentés avant et après immobilisation.", order_index: 2, answers: [
        { id: "a293", question_id: "q291", answer_text: "Pouls et recoloration distale", is_correct: true, order_index: 1 },
        { id: "a294", question_id: "q291", answer_text: "Sensibilité et motricité distales", is_correct: true, order_index: 2 },
        { id: "a295", question_id: "q291", answer_text: "Ignorer l'articulation sus- et sous-jacente", is_correct: false, order_index: 3 }
      ]},
      { id: "q292", case_id: "c9", question_text: "Quelle est la conduite initiale la plus sûre ?", question_type: "single_choice", explanation: "La priorité est l'antalgie, l'immobilisation adaptée et l'orientation spécialisée si critères de gravité.", order_index: 3, answers: [
        { id: "a296", question_id: "q292", answer_text: "Antalgie, immobilisation, bilan adapté puis avis spécialisé", is_correct: true, order_index: 1 },
        { id: "a297", question_id: "q292", answer_text: "Retour immédiat sans consignes", is_correct: false, order_index: 2 },
        { id: "a298", question_id: "q292", answer_text: "Réduction forcée sans contrôle", is_correct: false, order_index: 3 }
      ]}
    ]
  },
  {
    id: "c10",
    title: "Radiographie : fracture bimalléolaire",
    slug: "radio-fracture-bimalleolaire-cheville",
    clinical_story: "Traumatisme en torsion de cheville avec impotence et déformation.",
    age: 35,
    sex: "M",
    mechanism: "Traumatisme direct ou indirect selon le contexte clinique",
    clinical_exam: "Œdème important, douleur des deux malléoles, peau à surveiller, pouls pédieux présent.",
    body_region: "membre_inferieur",
    difficulty: "intermediaire",
    case_type: "radio",
    is_emergency: false,
    diagnosis: "Fracture bimalléolaire de cheville",
    radiology_findings: "Analyse systématique : incidences adaptées, alignement, corticales, interlignes, parties molles et lésions associées.",
    classification: "Classification adaptée à la lésion, à préciser selon l'imagerie.",
    management_plan: "Immobilisation, surélévation, bilan cutané et avis orthopédique car lésion instable.",
    treatment: "Traitement orthopédique ou chirurgical selon déplacement, stabilité, terrain et urgence fonctionnelle.",
    complications: "Déplacement secondaire, raideur, douleur chronique, complication neurovasculaire ou infectieuse selon le cas.",
    key_takeaways: "Toujours raisonner en trois temps : urgence vitale, urgence fonctionnelle, puis traitement définitif.",
    image_url: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1200&auto=format&fit=crop",
    source: "Cas pédagogique",
    license: "Usage éducatif",
    estimated_minutes: 12,
    is_published: true,
    created_at: "2026-02-10T09:00:00Z",
    updated_at: "2026-02-10T09:00:00Z",
    status: "non_commence",
    questions: [
      { id: "q300", case_id: "c10", question_text: "Quel est le diagnostic le plus probable ?", question_type: "single_choice", explanation: "Les données cliniques et radiologiques orientent vers Fracture bimalléolaire de cheville.", order_index: 1, answers: [
        { id: "a300", question_id: "q300", answer_text: "Fracture bimalléolaire de cheville", is_correct: true, order_index: 1 },
        { id: "a301", question_id: "q300", answer_text: "Contusion simple sans gravité", is_correct: false, order_index: 2 },
        { id: "a302", question_id: "q300", answer_text: "Pathologie non traumatique isolée", is_correct: false, order_index: 3 }
      ]},
      { id: "q301", case_id: "c10", question_text: "Quels points vérifier systématiquement ?", question_type: "multiple_choice", explanation: "L'examen neurovasculaire et la recherche de lésions associées doivent être documentés avant et après immobilisation.", order_index: 2, answers: [
        { id: "a303", question_id: "q301", answer_text: "Pouls et recoloration distale", is_correct: true, order_index: 1 },
        { id: "a304", question_id: "q301", answer_text: "Sensibilité et motricité distales", is_correct: true, order_index: 2 },
        { id: "a305", question_id: "q301", answer_text: "Ignorer l'articulation sus- et sous-jacente", is_correct: false, order_index: 3 }
      ]},
      { id: "q302", case_id: "c10", question_text: "Quelle est la conduite initiale la plus sûre ?", question_type: "single_choice", explanation: "La priorité est l'antalgie, l'immobilisation adaptée et l'orientation spécialisée si critères de gravité.", order_index: 3, answers: [
        { id: "a306", question_id: "q302", answer_text: "Antalgie, immobilisation, bilan adapté puis avis spécialisé", is_correct: true, order_index: 1 },
        { id: "a307", question_id: "q302", answer_text: "Retour immédiat sans consignes", is_correct: false, order_index: 2 },
        { id: "a308", question_id: "q302", answer_text: "Réduction forcée sans contrôle", is_correct: false, order_index: 3 }
      ]}
    ]
  },
  {
    id: "c11",
    title: "Radiographie : fracture du col fémoral",
    slug: "radio-fracture-col-femoral",
    clinical_story: "Sujet âgé chuté de sa hauteur, douleur de hanche et impossibilité de se relever.",
    age: 36,
    sex: "M",
    mechanism: "Traumatisme direct ou indirect selon le contexte clinique",
    clinical_exam: "Membre inférieur raccourci en rotation externe, douleur inguinale, appui impossible.",
    body_region: "membre_inferieur",
    difficulty: "intermediaire",
    case_type: "radio",
    is_emergency: false,
    diagnosis: "Fracture du col fémoral",
    radiology_findings: "Analyse systématique : incidences adaptées, alignement, corticales, interlignes, parties molles et lésions associées.",
    classification: "Classification adaptée à la lésion, à préciser selon l'imagerie.",
    management_plan: "Antalgie, bilan préopératoire et chirurgie précoce selon Garden et terrain.",
    treatment: "Traitement orthopédique ou chirurgical selon déplacement, stabilité, terrain et urgence fonctionnelle.",
    complications: "Déplacement secondaire, raideur, douleur chronique, complication neurovasculaire ou infectieuse selon le cas.",
    key_takeaways: "Toujours raisonner en trois temps : urgence vitale, urgence fonctionnelle, puis traitement définitif.",
    image_url: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1200&auto=format&fit=crop",
    source: "Cas pédagogique",
    license: "Usage éducatif",
    estimated_minutes: 12,
    is_published: true,
    created_at: "2026-02-11T09:00:00Z",
    updated_at: "2026-02-11T09:00:00Z",
    status: "non_commence",
    questions: [
      { id: "q310", case_id: "c11", question_text: "Quel est le diagnostic le plus probable ?", question_type: "single_choice", explanation: "Les données cliniques et radiologiques orientent vers Fracture du col fémoral.", order_index: 1, answers: [
        { id: "a310", question_id: "q310", answer_text: "Fracture du col fémoral", is_correct: true, order_index: 1 },
        { id: "a311", question_id: "q310", answer_text: "Contusion simple sans gravité", is_correct: false, order_index: 2 },
        { id: "a312", question_id: "q310", answer_text: "Pathologie non traumatique isolée", is_correct: false, order_index: 3 }
      ]},
      { id: "q311", case_id: "c11", question_text: "Quels points vérifier systématiquement ?", question_type: "multiple_choice", explanation: "L'examen neurovasculaire et la recherche de lésions associées doivent être documentés avant et après immobilisation.", order_index: 2, answers: [
        { id: "a313", question_id: "q311", answer_text: "Pouls et recoloration distale", is_correct: true, order_index: 1 },
        { id: "a314", question_id: "q311", answer_text: "Sensibilité et motricité distales", is_correct: true, order_index: 2 },
        { id: "a315", question_id: "q311", answer_text: "Ignorer l'articulation sus- et sous-jacente", is_correct: false, order_index: 3 }
      ]},
      { id: "q312", case_id: "c11", question_text: "Quelle est la conduite initiale la plus sûre ?", question_type: "single_choice", explanation: "La priorité est l'antalgie, l'immobilisation adaptée et l'orientation spécialisée si critères de gravité.", order_index: 3, answers: [
        { id: "a316", question_id: "q312", answer_text: "Antalgie, immobilisation, bilan adapté puis avis spécialisé", is_correct: true, order_index: 1 },
        { id: "a317", question_id: "q312", answer_text: "Retour immédiat sans consignes", is_correct: false, order_index: 2 },
        { id: "a318", question_id: "q312", answer_text: "Réduction forcée sans contrôle", is_correct: false, order_index: 3 }
      ]}
    ]
  },
  {
    id: "c12",
    title: "Radiographie : fracture du bassin",
    slug: "radio-fracture-bassin",
    clinical_story: "AVP à haute énergie avec douleur pelvienne et instabilité hémodynamique possible.",
    age: 37,
    sex: "M",
    mechanism: "Traumatisme direct ou indirect selon le contexte clinique",
    clinical_exam: "Douleur pelvienne, recherche de choc, lésions urinaires et cutanées périnéales.",
    body_region: "bassin",
    difficulty: "avance",
    case_type: "radio",
    is_emergency: false,
    diagnosis: "Fracture de l’anneau pelvien",
    radiology_findings: "Analyse systématique : incidences adaptées, alignement, corticales, interlignes, parties molles et lésions associées.",
    classification: "Classification adaptée à la lésion, à préciser selon l'imagerie.",
    management_plan: "Approche ABCDE, binder pelvien si instabilité, scanner si patient stable, embolisation ou chirurgie selon saignement.",
    treatment: "Traitement orthopédique ou chirurgical selon déplacement, stabilité, terrain et urgence fonctionnelle.",
    complications: "Déplacement secondaire, raideur, douleur chronique, complication neurovasculaire ou infectieuse selon le cas.",
    key_takeaways: "Toujours raisonner en trois temps : urgence vitale, urgence fonctionnelle, puis traitement définitif.",
    image_url: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1200&auto=format&fit=crop",
    source: "Cas pédagogique",
    license: "Usage éducatif",
    estimated_minutes: 12,
    is_published: true,
    created_at: "2026-02-12T09:00:00Z",
    updated_at: "2026-02-12T09:00:00Z",
    status: "non_commence",
    questions: [
      { id: "q320", case_id: "c12", question_text: "Quel est le diagnostic le plus probable ?", question_type: "single_choice", explanation: "Les données cliniques et radiologiques orientent vers Fracture de l’anneau pelvien.", order_index: 1, answers: [
        { id: "a320", question_id: "q320", answer_text: "Fracture de l’anneau pelvien", is_correct: true, order_index: 1 },
        { id: "a321", question_id: "q320", answer_text: "Contusion simple sans gravité", is_correct: false, order_index: 2 },
        { id: "a322", question_id: "q320", answer_text: "Pathologie non traumatique isolée", is_correct: false, order_index: 3 }
      ]},
      { id: "q321", case_id: "c12", question_text: "Quels points vérifier systématiquement ?", question_type: "multiple_choice", explanation: "L'examen neurovasculaire et la recherche de lésions associées doivent être documentés avant et après immobilisation.", order_index: 2, answers: [
        { id: "a323", question_id: "q321", answer_text: "Pouls et recoloration distale", is_correct: true, order_index: 1 },
        { id: "a324", question_id: "q321", answer_text: "Sensibilité et motricité distales", is_correct: true, order_index: 2 },
        { id: "a325", question_id: "q321", answer_text: "Ignorer l'articulation sus- et sous-jacente", is_correct: false, order_index: 3 }
      ]},
      { id: "q322", case_id: "c12", question_text: "Quelle est la conduite initiale la plus sûre ?", question_type: "single_choice", explanation: "La priorité est l'antalgie, l'immobilisation adaptée et l'orientation spécialisée si critères de gravité.", order_index: 3, answers: [
        { id: "a326", question_id: "q322", answer_text: "Antalgie, immobilisation, bilan adapté puis avis spécialisé", is_correct: true, order_index: 1 },
        { id: "a327", question_id: "q322", answer_text: "Retour immédiat sans consignes", is_correct: false, order_index: 2 },
        { id: "a328", question_id: "q322", answer_text: "Réduction forcée sans contrôle", is_correct: false, order_index: 3 }
      ]}
    ]
  },
  {
    id: "c13",
    title: "CAT : polytraumatisé instable",
    slug: "cat-polytraumatise-instable",
    clinical_story: "Motard projeté, hypotension, tachycardie, douleur thoraco-abdomino-pelvienne.",
    age: 38,
    sex: "M",
    mechanism: "Traumatisme direct ou indirect selon le contexte clinique",
    clinical_exam: "Évaluation ABCDE, signes de choc, lésions externes multiples.",
    body_region: "urgences",
    difficulty: "avance",
    case_type: "cat",
    is_emergency: true,
    diagnosis: "Polytraumatisme avec instabilité hémodynamique",
    radiology_findings: "Analyse systématique : incidences adaptées, alignement, corticales, interlignes, parties molles et lésions associées.",
    classification: "Classification adaptée à la lésion, à préciser selon l'imagerie.",
    management_plan: "Réanimation trauma team, contrôle hémorragique, transfusion massive, imagerie ciblée selon stabilité.",
    treatment: "Traitement orthopédique ou chirurgical selon déplacement, stabilité, terrain et urgence fonctionnelle.",
    complications: "Déplacement secondaire, raideur, douleur chronique, complication neurovasculaire ou infectieuse selon le cas.",
    key_takeaways: "Toujours raisonner en trois temps : urgence vitale, urgence fonctionnelle, puis traitement définitif.",
    image_url: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1200&auto=format&fit=crop",
    source: "Cas pédagogique",
    license: "Usage éducatif",
    estimated_minutes: 12,
    is_published: true,
    created_at: "2026-02-13T09:00:00Z",
    updated_at: "2026-02-13T09:00:00Z",
    status: "non_commence",
    questions: [
      { id: "q330", case_id: "c13", question_text: "Quel est le diagnostic le plus probable ?", question_type: "single_choice", explanation: "Les données cliniques et radiologiques orientent vers Polytraumatisme avec instabilité hémodynamique.", order_index: 1, answers: [
        { id: "a330", question_id: "q330", answer_text: "Polytraumatisme avec instabilité hémodynamique", is_correct: true, order_index: 1 },
        { id: "a331", question_id: "q330", answer_text: "Contusion simple sans gravité", is_correct: false, order_index: 2 },
        { id: "a332", question_id: "q330", answer_text: "Pathologie non traumatique isolée", is_correct: false, order_index: 3 }
      ]},
      { id: "q331", case_id: "c13", question_text: "Quels points vérifier systématiquement ?", question_type: "multiple_choice", explanation: "L'examen neurovasculaire et la recherche de lésions associées doivent être documentés avant et après immobilisation.", order_index: 2, answers: [
        { id: "a333", question_id: "q331", answer_text: "Pouls et recoloration distale", is_correct: true, order_index: 1 },
        { id: "a334", question_id: "q331", answer_text: "Sensibilité et motricité distales", is_correct: true, order_index: 2 },
        { id: "a335", question_id: "q331", answer_text: "Ignorer l'articulation sus- et sous-jacente", is_correct: false, order_index: 3 }
      ]},
      { id: "q332", case_id: "c13", question_text: "Quelle est la conduite initiale la plus sûre ?", question_type: "single_choice", explanation: "La priorité est l'antalgie, l'immobilisation adaptée et l'orientation spécialisée si critères de gravité.", order_index: 3, answers: [
        { id: "a336", question_id: "q332", answer_text: "Antalgie, immobilisation, bilan adapté puis avis spécialisé", is_correct: true, order_index: 1 },
        { id: "a337", question_id: "q332", answer_text: "Retour immédiat sans consignes", is_correct: false, order_index: 2 },
        { id: "a338", question_id: "q332", answer_text: "Réduction forcée sans contrôle", is_correct: false, order_index: 3 }
      ]}
    ]
  },
  {
    id: "c14",
    title: "CAT : syndrome des loges",
    slug: "cat-syndrome-des-loges",
    clinical_story: "Patient plâtré pour fracture de jambe, douleur croissante non calmée par morphine.",
    age: 39,
    sex: "M",
    mechanism: "Traumatisme direct ou indirect selon le contexte clinique",
    clinical_exam: "Loges tendues, douleur à l’étirement passif, paresthésies débutantes.",
    body_region: "membre_inferieur",
    difficulty: "avance",
    case_type: "cat",
    is_emergency: true,
    diagnosis: "Syndrome des loges aigu",
    radiology_findings: "Analyse systématique : incidences adaptées, alignement, corticales, interlignes, parties molles et lésions associées.",
    classification: "Classification adaptée à la lésion, à préciser selon l'imagerie.",
    management_plan: "Retirer compression, alerter chirurgien, aponévrotomie urgente si diagnostic clinique.",
    treatment: "Traitement orthopédique ou chirurgical selon déplacement, stabilité, terrain et urgence fonctionnelle.",
    complications: "Déplacement secondaire, raideur, douleur chronique, complication neurovasculaire ou infectieuse selon le cas.",
    key_takeaways: "Toujours raisonner en trois temps : urgence vitale, urgence fonctionnelle, puis traitement définitif.",
    image_url: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1200&auto=format&fit=crop",
    source: "Cas pédagogique",
    license: "Usage éducatif",
    estimated_minutes: 12,
    is_published: true,
    created_at: "2026-02-14T09:00:00Z",
    updated_at: "2026-02-14T09:00:00Z",
    status: "non_commence",
    questions: [
      { id: "q340", case_id: "c14", question_text: "Quel est le diagnostic le plus probable ?", question_type: "single_choice", explanation: "Les données cliniques et radiologiques orientent vers Syndrome des loges aigu.", order_index: 1, answers: [
        { id: "a340", question_id: "q340", answer_text: "Syndrome des loges aigu", is_correct: true, order_index: 1 },
        { id: "a341", question_id: "q340", answer_text: "Contusion simple sans gravité", is_correct: false, order_index: 2 },
        { id: "a342", question_id: "q340", answer_text: "Pathologie non traumatique isolée", is_correct: false, order_index: 3 }
      ]},
      { id: "q341", case_id: "c14", question_text: "Quels points vérifier systématiquement ?", question_type: "multiple_choice", explanation: "L'examen neurovasculaire et la recherche de lésions associées doivent être documentés avant et après immobilisation.", order_index: 2, answers: [
        { id: "a343", question_id: "q341", answer_text: "Pouls et recoloration distale", is_correct: true, order_index: 1 },
        { id: "a344", question_id: "q341", answer_text: "Sensibilité et motricité distales", is_correct: true, order_index: 2 },
        { id: "a345", question_id: "q341", answer_text: "Ignorer l'articulation sus- et sous-jacente", is_correct: false, order_index: 3 }
      ]},
      { id: "q342", case_id: "c14", question_text: "Quelle est la conduite initiale la plus sûre ?", question_type: "single_choice", explanation: "La priorité est l'antalgie, l'immobilisation adaptée et l'orientation spécialisée si critères de gravité.", order_index: 3, answers: [
        { id: "a346", question_id: "q342", answer_text: "Antalgie, immobilisation, bilan adapté puis avis spécialisé", is_correct: true, order_index: 1 },
        { id: "a347", question_id: "q342", answer_text: "Retour immédiat sans consignes", is_correct: false, order_index: 2 },
        { id: "a348", question_id: "q342", answer_text: "Réduction forcée sans contrôle", is_correct: false, order_index: 3 }
      ]}
    ]
  },
  {
    id: "c15",
    title: "CAT : luxation du genou",
    slug: "cat-luxation-genou",
    clinical_story: "Traumatisme violent du genou, déformation initiale réduite spontanément.",
    age: 40,
    sex: "M",
    mechanism: "Traumatisme direct ou indirect selon le contexte clinique",
    clinical_exam: "Instabilité majeure, douleur, examen vasculaire répété indispensable.",
    body_region: "membre_inferieur",
    difficulty: "avance",
    case_type: "cat",
    is_emergency: true,
    diagnosis: "Luxation du genou avec risque poplité",
    radiology_findings: "Analyse systématique : incidences adaptées, alignement, corticales, interlignes, parties molles et lésions associées.",
    classification: "Classification adaptée à la lésion, à préciser selon l'imagerie.",
    management_plan: "Réduction si luxation persistante, immobilisation, angio-scanner ou doppler selon pouls, avis urgent.",
    treatment: "Traitement orthopédique ou chirurgical selon déplacement, stabilité, terrain et urgence fonctionnelle.",
    complications: "Déplacement secondaire, raideur, douleur chronique, complication neurovasculaire ou infectieuse selon le cas.",
    key_takeaways: "Toujours raisonner en trois temps : urgence vitale, urgence fonctionnelle, puis traitement définitif.",
    image_url: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1200&auto=format&fit=crop",
    source: "Cas pédagogique",
    license: "Usage éducatif",
    estimated_minutes: 12,
    is_published: true,
    created_at: "2026-02-15T09:00:00Z",
    updated_at: "2026-02-15T09:00:00Z",
    status: "non_commence",
    questions: [
      { id: "q350", case_id: "c15", question_text: "Quel est le diagnostic le plus probable ?", question_type: "single_choice", explanation: "Les données cliniques et radiologiques orientent vers Luxation du genou avec risque poplité.", order_index: 1, answers: [
        { id: "a350", question_id: "q350", answer_text: "Luxation du genou avec risque poplité", is_correct: true, order_index: 1 },
        { id: "a351", question_id: "q350", answer_text: "Contusion simple sans gravité", is_correct: false, order_index: 2 },
        { id: "a352", question_id: "q350", answer_text: "Pathologie non traumatique isolée", is_correct: false, order_index: 3 }
      ]},
      { id: "q351", case_id: "c15", question_text: "Quels points vérifier systématiquement ?", question_type: "multiple_choice", explanation: "L'examen neurovasculaire et la recherche de lésions associées doivent être documentés avant et après immobilisation.", order_index: 2, answers: [
        { id: "a353", question_id: "q351", answer_text: "Pouls et recoloration distale", is_correct: true, order_index: 1 },
        { id: "a354", question_id: "q351", answer_text: "Sensibilité et motricité distales", is_correct: true, order_index: 2 },
        { id: "a355", question_id: "q351", answer_text: "Ignorer l'articulation sus- et sous-jacente", is_correct: false, order_index: 3 }
      ]},
      { id: "q352", case_id: "c15", question_text: "Quelle est la conduite initiale la plus sûre ?", question_type: "single_choice", explanation: "La priorité est l'antalgie, l'immobilisation adaptée et l'orientation spécialisée si critères de gravité.", order_index: 3, answers: [
        { id: "a356", question_id: "q352", answer_text: "Antalgie, immobilisation, bilan adapté puis avis spécialisé", is_correct: true, order_index: 1 },
        { id: "a357", question_id: "q352", answer_text: "Retour immédiat sans consignes", is_correct: false, order_index: 2 },
        { id: "a358", question_id: "q352", answer_text: "Réduction forcée sans contrôle", is_correct: false, order_index: 3 }
      ]}
    ]
  },
  {
    id: "c16",
    title: "CAT : déficit neurologique après traumatisme rachidien",
    slug: "cat-trauma-rachis-deficit-neuro",
    clinical_story: "Chute de hauteur avec douleur cervicale et faiblesse des membres.",
    age: 41,
    sex: "M",
    mechanism: "Traumatisme direct ou indirect selon le contexte clinique",
    clinical_exam: "Immobilisation rachidienne, déficit moteur ou sensitif, recherche de troubles sphinctériens.",
    body_region: "rachis",
    difficulty: "avance",
    case_type: "cat",
    is_emergency: true,
    diagnosis: "Traumatisme rachidien avec déficit neurologique",
    radiology_findings: "Analyse systématique : incidences adaptées, alignement, corticales, interlignes, parties molles et lésions associées.",
    classification: "Classification adaptée à la lésion, à préciser selon l'imagerie.",
    management_plan: "Immobilisation stricte, ABCDE, scanner/IRM urgente et avis neurochirurgical.",
    treatment: "Traitement orthopédique ou chirurgical selon déplacement, stabilité, terrain et urgence fonctionnelle.",
    complications: "Déplacement secondaire, raideur, douleur chronique, complication neurovasculaire ou infectieuse selon le cas.",
    key_takeaways: "Toujours raisonner en trois temps : urgence vitale, urgence fonctionnelle, puis traitement définitif.",
    image_url: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1200&auto=format&fit=crop",
    source: "Cas pédagogique",
    license: "Usage éducatif",
    estimated_minutes: 12,
    is_published: true,
    created_at: "2026-02-16T09:00:00Z",
    updated_at: "2026-02-16T09:00:00Z",
    status: "non_commence",
    questions: [
      { id: "q360", case_id: "c16", question_text: "Quel est le diagnostic le plus probable ?", question_type: "single_choice", explanation: "Les données cliniques et radiologiques orientent vers Traumatisme rachidien avec déficit neurologique.", order_index: 1, answers: [
        { id: "a360", question_id: "q360", answer_text: "Traumatisme rachidien avec déficit neurologique", is_correct: true, order_index: 1 },
        { id: "a361", question_id: "q360", answer_text: "Contusion simple sans gravité", is_correct: false, order_index: 2 },
        { id: "a362", question_id: "q360", answer_text: "Pathologie non traumatique isolée", is_correct: false, order_index: 3 }
      ]},
      { id: "q361", case_id: "c16", question_text: "Quels points vérifier systématiquement ?", question_type: "multiple_choice", explanation: "L'examen neurovasculaire et la recherche de lésions associées doivent être documentés avant et après immobilisation.", order_index: 2, answers: [
        { id: "a363", question_id: "q361", answer_text: "Pouls et recoloration distale", is_correct: true, order_index: 1 },
        { id: "a364", question_id: "q361", answer_text: "Sensibilité et motricité distales", is_correct: true, order_index: 2 },
        { id: "a365", question_id: "q361", answer_text: "Ignorer l'articulation sus- et sous-jacente", is_correct: false, order_index: 3 }
      ]},
      { id: "q362", case_id: "c16", question_text: "Quelle est la conduite initiale la plus sûre ?", question_type: "single_choice", explanation: "La priorité est l'antalgie, l'immobilisation adaptée et l'orientation spécialisée si critères de gravité.", order_index: 3, answers: [
        { id: "a366", question_id: "q362", answer_text: "Antalgie, immobilisation, bilan adapté puis avis spécialisé", is_correct: true, order_index: 1 },
        { id: "a367", question_id: "q362", answer_text: "Retour immédiat sans consignes", is_correct: false, order_index: 2 },
        { id: "a368", question_id: "q362", answer_text: "Réduction forcée sans contrôle", is_correct: false, order_index: 3 }
      ]}
    ]
  },
];

export const MOCK_LIBRARY_ARTICLES: LibraryArticle[] = [
  {
    id: "l1",
    title: "Fracture du radius distal",
    slug: "fracture-radius-distal",
    body_region: "membre_superieur",
    definition: "Solution de continuité osseuse de l'extrémité distale du radius, la fracture la plus fréquente du membre supérieur.",
    mechanism: "Chute sur la main en hyperextension (Pouteau-Colles) ou en flexion (Goyrand-Smith).",
    clinical_signs: "Déformation en dos de fourchette, tuméfaction, impotence fonctionnelle.",
    radiology: "Face + profil du poignet : bascule, impaction, atteinte articulaire à rechercher.",
    classification: "Classification de Frykman, classification AO.",
    management_plan: "Antalgie, immobilisation provisoire, examen neurovasculaire avant et après réduction.",
    treatment: "Orthopédique (réduction + plâtre) ou chirurgical (broches, plaque) selon stabilité et déplacement.",
    complications: "Syndrome du canal carpien, algodystrophie, cal vicieux.",
    exam_pitfalls: "Ne pas omettre l'examen du scaphoïde et du coude associé (fracture étagée).",
    is_published: true,
    created_at: "2026-01-05T09:00:00Z",
    updated_at: "2026-01-05T09:00:00Z",
  },
  {
    id: "l2",
    title: "Fracture du col fémoral",
    slug: "fracture-col-femoral",
    body_region: "membre_inferieur",
    definition: "Fracture de l'extrémité supérieure du fémur au niveau du col, fréquente chez le sujet âgé ostéoporotique.",
    mechanism: "Chute de sa hauteur chez le sujet âgé ; traumatisme à haute énergie chez le sujet jeune.",
    clinical_signs: "Raccourcissement, rotation externe, impotence fonctionnelle totale.",
    radiology: "Bassin de face + hanche de profil : trait cervical, déplacement selon Garden.",
    classification: "Classification de Garden (I à IV).",
    management_plan: "Bilan préopératoire urgent, antalgie, chirurgie précoce < 48h.",
    treatment: "Ostéosynthèse (Garden I-II) ou prothèse (Garden III-IV).",
    complications: "Nécrose de la tête fémorale, pseudarthrose, mortalité périopératoire.",
    exam_pitfalls: "Ne jamais méconnaître une fracture engrenée non déplacée (Garden I) qui peut marcher.",
    is_published: true,
    created_at: "2026-01-06T09:00:00Z",
    updated_at: "2026-01-06T09:00:00Z",
  },
  {
    id: "l3",
    title: "Luxation antérieure de l'épaule",
    slug: "luxation-anterieure-epaule",
    body_region: "membre_superieur",
    definition: "Perte de contact permanente entre la tête humérale et la glène, déplacement vers l'avant (forme la plus fréquente, >95%).",
    mechanism: "Traumatisme en abduction-rotation externe forcée.",
    clinical_signs: "Signe de l'épaulette, coup de hache externe, bras bloqué.",
    radiology: "Face + profil de Lamy : perte de rapport gléno-huméral.",
    classification: "Sous-coracoïdienne, extra-coracoïdienne, intra-thoracique (rares).",
    management_plan: "Examen du nerf axillaire avant/après réduction, réduction précoce sous sédation.",
    treatment: "Réduction orthopédique, immobilisation 3 semaines, rééducation.",
    complications: "Lésion du nerf axillaire, Hill-Sachs, Bankart, instabilité récidivante.",
    exam_pitfalls: "Toujours tester et documenter la sensibilité du moignon de l'épaule.",
    is_published: true,
    created_at: "2026-01-07T09:00:00Z",
    updated_at: "2026-01-07T09:00:00Z",
  },
  {
    id: "l4",
    title: "Fracture de cheville",
    slug: "fracture-cheville",
    body_region: "membre_inferieur",
    definition: "Fracture impliquant une ou plusieurs malléoles, parfois associée à une lésion ligamentaire.",
    mechanism: "Torsion en inversion ou éversion forcée.",
    clinical_signs: "Tuméfaction bi-malléolaire, déformation, impossibilité d'appui.",
    radiology: "Face + profil : trait, déplacement, diastasis tibio-fibulaire.",
    classification: "Classification de Weber (A, B, C) selon le niveau du trait fibulaire.",
    management_plan: "Vérifier la congruence articulaire, immobilisation, avis chirurgical si déplacement.",
    treatment: "Orthopédique si stable et non déplacée ; ostéosynthèse si instable.",
    complications: "Arthrose post-traumatique, raideur, pseudarthrose.",
    exam_pitfalls: "Rechercher une fracture de Maisonneuve (péroné proximal) devant une douleur du col fibulaire.",
    is_published: true,
    created_at: "2026-01-08T09:00:00Z",
    updated_at: "2026-01-08T09:00:00Z",
  },
  {
    id: "l5",
    title: "Fracture tibia-péroné",
    slug: "fracture-tibia-perone",
    body_region: "membre_inferieur",
    definition: "Fracture diaphysaire des deux os de la jambe, souvent liée à un traumatisme à haute énergie.",
    mechanism: "Choc direct (AVP) ou torsion (sport).",
    clinical_signs: "Déformation, douleur, impotence fonctionnelle, vérifier l'état cutané.",
    radiology: "Jambe face + profil prenant genou et cheville.",
    classification: "Classification AO, Gustilo-Anderson si fracture ouverte.",
    management_plan: "Surveillance du syndrome de loges, antalgie, immobilisation.",
    treatment: "Enclouage centromédullaire le plus souvent.",
    complications: "Syndrome de loges, pseudarthrose, infection si fracture ouverte.",
    exam_pitfalls: "Le syndrome de loges peut survenir même sur fracture fermée — douleur disproportionnée = alerte.",
    is_published: true,
    created_at: "2026-01-09T09:00:00Z",
    updated_at: "2026-01-09T09:00:00Z",
  },
  {
    id: "l6",
    title: "Fracture de clavicule",
    slug: "fracture-clavicule",
    body_region: "membre_superieur",
    definition: "Fracture fréquente, souvent au tiers moyen de la clavicule.",
    mechanism: "Chute sur le moignon de l'épaule ou sur la main.",
    clinical_signs: "Déformation visible, douleur, attitude des traumatisés du membre supérieur.",
    radiology: "Cliché de clavicule face : siège et déplacement du trait.",
    classification: "Classification d'Allman (tiers proximal, moyen, distal).",
    management_plan: "Antalgie, immobilisation par écharpe ou anneaux.",
    treatment: "Le plus souvent orthopédique ; chirurgie si raccourcissement majeur ou ouverte.",
    complications: "Pseudarthrose, atteinte vasculo-nerveuse sous-clavière (rare mais à rechercher).",
    exam_pitfalls: "Vérifier systématiquement les pouls et la sensibilité du membre supérieur.",
    is_published: true,
    created_at: "2026-01-10T09:00:00Z",
    updated_at: "2026-01-10T09:00:00Z",
  },
  {
    id: "l7",
    title: "Entorse grave de cheville",
    slug: "entorse-grave-cheville",
    body_region: "membre_inferieur",
    definition: "Lésion ligamentaire du complexe latéral de la cheville, le plus souvent le ligament talo-fibulaire antérieur.",
    mechanism: "Inversion forcée de la cheville.",
    clinical_signs: "Œuf de pigeon sous-malléolaire, ecchymose, douleur à l'appui.",
    radiology: "Règles d'Ottawa pour guider l'indication radiographique.",
    classification: "Grade I (bénigne), II (modérée), III (rupture complète).",
    management_plan: "Protocole RICE/GREC, antalgie, réévaluation à J7.",
    treatment: "Immobilisation par attelle, rééducation proprioceptive précoce.",
    complications: "Instabilité chronique, entorses à répétition.",
    exam_pitfalls: "Ne pas négliger la palpation de la base du 5e métatarsien et du scaphoïde tarsien.",
    is_published: true,
    created_at: "2026-01-11T09:00:00Z",
    updated_at: "2026-01-11T09:00:00Z",
  },
  {
    id: "l8",
    title: "Syndrome de loges",
    slug: "syndrome-de-loges",
    body_region: "urgences",
    definition: "Augmentation critique de la pression dans une loge musculaire inextensible, compromettant la perfusion tissulaire.",
    mechanism: "Fracture (notamment tibiale), traumatisme par écrasement, brûlure, contention trop serrée.",
    clinical_signs: "Douleur disproportionnée, augmentée à l'étirement passif, loge tendue, paresthésies précoces.",
    radiology: "Pas d'imagerie spécifique ; mesure des pressions intra-compartimentales si doute.",
    classification: "Aucune classification standard, diagnostic clinique avant tout.",
    management_plan: "Urgence absolue : lever toute contention, aponévrotomie de décharge sans délai.",
    treatment: "Aponévrotomie chirurgicale en urgence.",
    complications: "Nécrose musculaire et nerveuse, rétraction ischémique de Volkmann, amputation.",
    exam_pitfalls:
      "Les pouls périphériques peuvent rester perçus longtemps : leur présence n'élimine PAS le diagnostic.",
    is_published: true,
    created_at: "2026-01-12T09:00:00Z",
    updated_at: "2026-01-12T09:00:00Z",
  },
  {
    id: "l9",
    title: "Fracture ouverte",
    slug: "fracture-ouverte",
    body_region: "urgences",
    definition: "Fracture associée à une plaie mettant en communication le foyer de fracture avec l'extérieur.",
    mechanism: "Traumatisme à haute énergie le plus souvent (AVP, chute de hauteur).",
    clinical_signs: "Plaie en regard du foyer, exposition osseuse possible, contamination.",
    radiology: "Standard du segment atteint ; évaluer le degré de comminution.",
    classification: "Classification de Gustilo-Anderson (I à IIIc).",
    management_plan: "Antibioprophylaxie précoce, prévention antitétanique, parage chirurgical en urgence.",
    treatment: "Lavage, parage, stabilisation (fixateur externe souvent en 1er temps), couverture différée.",
    complications: "Infection osseuse, pseudarthrose, syndrome de loges, amputation.",
    exam_pitfalls: "Ne jamais réintroduire un fragment osseux exposé dans la plaie sur le terrain.",
    is_published: true,
    created_at: "2026-01-13T09:00:00Z",
    updated_at: "2026-01-13T09:00:00Z",
  },
  {
    id: "l10",
    title: "Polytraumatisé",
    slug: "polytraumatise",
    body_region: "urgences",
    definition: "Patient présentant au moins deux lésions traumatiques graves dont une menace le pronostic vital.",
    mechanism: "Accidents à haute énergie : AVP, chutes de grande hauteur, polycriblage.",
    clinical_signs: "Évaluation ABCDE systématique : voies aériennes, respiration, circulation, neurologique, exposition.",
    radiology: "Bilan lésionnel guidé par la clinique : FAST-écho, scanner corps entier injecté si stable.",
    classification: "Score de gravité (ISS), triage selon stabilité hémodynamique.",
    management_plan: "Prise en charge simultanée multidisciplinaire, damage control si instable.",
    treatment: "Hiérarchisation des gestes : sauvetage vital d'abord, lésions orthopédiques différées si besoin.",
    complications: "Choc hémorragique, coagulopathie, défaillance multiviscérale.",
    exam_pitfalls:
      "Une fracture évidente ne doit jamais détourner l'attention d'une lésion vitale occulte (hémorragie interne).",
    is_published: true,
    created_at: "2026-01-14T09:00:00Z",
    updated_at: "2026-01-14T09:00:00Z",
  },
];

export function getCaseBySlug(slug: string): TraumaCase | undefined {
  return MOCK_CASES.find((c) => c.slug === slug);
}

export function getArticleBySlug(slug: string): LibraryArticle | undefined {
  return MOCK_LIBRARY_ARTICLES.find((a) => a.slug === slug);
}

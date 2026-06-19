# TraumaMaster

Plateforme premium d'apprentissage en traumatologie / orthopédie pour étudiants en médecine, externes, internes et jeunes médecins.

Entraîne-toi avec des cas cliniques interactifs, des radiographies commentées, des QCM corrigés et des conduites à tenir (CAT) structurées.

---

## Stack technique

- **Next.js 16** (App Router, Server Actions, Turbopack)
- **TypeScript**
- **Tailwind CSS v4**
- **Supabase** — authentification, base de données Postgres, stockage des images radio
- **Vercel** — déploiement recommandé
- Design responsive mobile / tablette / desktop, thème sombre premium

---

## 1. Installation locale

### Prérequis
- Node.js 20+
- npm
- Un compte [Supabase](https://supabase.com) (gratuit pour démarrer)

### Étapes

```bash
# 1. Installer les dépendances
npm install

# 2. Copier le fichier d'environnement
cp .env.local.example .env.local
```

Édite `.env.local` avec tes propres clés Supabase (Dashboard Supabase → Project Settings → API) :

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

```bash
# 3. Lancer le serveur de développement
npm run dev
```

L'application est disponible sur **http://localhost:3000**.

> **Note** : tant que Supabase n'est pas connecté, l'application reste **entièrement fonctionnelle** grâce aux données mockées dans `src/lib/data/`. La landing page, le dashboard, les cas cliniques, le quiz et la bibliothèque fonctionnent sans aucune configuration. Seules l'authentification réelle, la persistance des tentatives et l'admin panel nécessitent Supabase.

---

## 2. Configurer Supabase

### a. Créer le projet
Crée un nouveau projet sur [supabase.com](https://supabase.com).

### b. Exécuter le schéma SQL
Dans le Dashboard Supabase → **SQL Editor**, colle et exécute l'intégralité du fichier :

```
supabase/schema.sql
```

Ce script crée :
- Toutes les tables (`profiles`, `trauma_cases`, `questions`, `answers`, `attempts`, `attempt_answers`, `favorites`, `library_articles`)
- Les types énumérés (difficulté, région anatomique, etc.)
- Les triggers (création automatique de profil à l'inscription, `updated_at`)
- Toutes les **policies RLS** (Row Level Security)
- Le bucket de stockage `radiology-images` avec ses policies

### c. Activer l'authentification Email/Password
Dashboard Supabase → **Authentication** → **Providers** → vérifier que **Email** est activé (activé par défaut).

### d. Créer un compte admin
1. Inscris-toi normalement via `/register`.
2. Dans le Dashboard Supabase → **Table Editor** → `profiles`, trouve ta ligne et change `role` de `student` à `admin`.
3. Tu as maintenant accès à `/admin`.

---

## 3. Structure du projet

```
src/
├── app/
│   ├── (marketing)/          → Landing page publique
│   ├── (auth)/                → Login, register
│   ├── (dashboard)/           → Tout l'espace connecté (sidebar)
│   │   ├── dashboard/         → Tableau de bord étudiant
│   │   ├── cases/              → Liste + détail des cas cliniques
│   │   ├── quiz/               → Quiz rapide chronométré
│   │   ├── radiology/          → Mode interprétation radio
│   │   ├── library/            → Bibliothèque de fiches
│   │   ├── profile/            → Profil utilisateur
│   │   └── admin/               → Panel d'administration
│   ├── layout.tsx, globals.css
│   └── middleware.ts (racine)  → Protection des routes + refresh session
├── components/
│   ├── ui/                     → Button, Card, Badge, Input, badges métier
│   ├── layout/                 → Navbar, Sidebar, Topbar, nav mobile
│   ├── marketing/               → Sections de la landing page
│   ├── cases/                   → CaseCard, filtres, interaction QCM
│   ├── quiz/                    → QuestionCard, ScoreModal, quiz runner
│   ├── radiology/                → RadioViewer (viewer zoomable), interprétation
│   ├── admin/                    → AdminCaseForm, ImageUploader
│   └── dashboard/                → StatCard, ProgressCard, anneau de progression
├── lib/
│   ├── supabase/                 → client.ts, server.ts, middleware.ts, actions.ts
│   ├── types/                    → Types TypeScript (miroir du schéma SQL)
│   ├── data/                     → Données mockées (cas, bibliothèque, dashboard)
│   └── utils/                    → cn() helper
supabase/
└── schema.sql                    → Schéma complet + RLS + storage
```

---

## 4. Design system

| Token | Valeur | Usage |
|---|---|---|
| `--color-ink` | `#0b1220` | Fond principal |
| `--color-ink-2` | `#121b2e` | Surfaces (cards) |
| `--color-paper` | `#f4f2ec` | Texte principal |
| `--color-clinical-blue` | `#2f6fed` | Actions primaires |
| `--color-cyan-trace` | `#4fd1c5` | Succès, données positives |
| `--color-alert-amber` | `#e8a33d` | Avertissement |
| `--color-critical` | `#e15554` | Urgence vitale |

- **Display** : Fraunces (serif, titres, restraint)
- **UI / texte** : Inter
- **Data / mono** : JetBrains Mono (scores, timers, codes de cas)

Tous les tokens sont définis dans `src/app/globals.css` via `@theme inline` (Tailwind v4).

---

## 5. Scripts disponibles

```bash
npm run dev      # Serveur de développement (Turbopack)
npm run build    # Build de production
npm run start    # Lance le build de production
npm run lint     # ESLint
```

---

## 6. Déploiement (Vercel)

1. Pousse le projet sur GitHub.
2. Importe le repo sur [vercel.com/new](https://vercel.com/new).
3. Ajoute les variables d'environnement `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` dans les Project Settings de Vercel.
4. Déploie.

---

## 7. Prochaines étapes suggérées

- Brancher les Server Components des pages cas/bibliothèque sur Supabase au lieu des données mockées (`src/lib/data/mock-*.ts` → requêtes `supabase.from(...)`)
- Implémenter la persistance des `attempts` / `attempt_answers` à la validation d'un QCM
- Finaliser l'upload réel vers le bucket `radiology-images` dans `ImageUploader`
- Ajouter la pagination sur `/cases` et `/library`
- Construire le flux d'abonnement premium (Stripe) en s'appuyant sur la section déjà préparée sur la landing page

---

## Licence du contenu pédagogique

Les cas cliniques fournis en données mockées sont à but strictement éducatif et ne remplacent pas une formation médicale certifiante.

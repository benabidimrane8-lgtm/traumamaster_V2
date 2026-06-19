-- ============================================================================
-- TraumaMaster — Schéma Supabase (PostgreSQL)
-- Plateforme d'apprentissage en traumatologie / orthopédie
-- ============================================================================
-- À exécuter dans : Supabase Dashboard > SQL Editor
-- Ordre d'exécution : ce fichier est idempotent partiellement (DROP IF EXISTS
-- absents volontairement pour éviter la perte de données en prod — exécuter
-- sur un projet neuf).
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 0. Extensions
-- ----------------------------------------------------------------------------
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. Types énumérés
-- ----------------------------------------------------------------------------
create type public.user_role as enum ('student', 'admin');
create type public.difficulty_level as enum ('debutant', 'intermediaire', 'avance');
create type public.body_region as enum (
  'membre_superieur',
  'membre_inferieur',
  'bassin',
  'rachis',
  'urgences'
);
create type public.case_type as enum ('qcm', 'radio', 'cat', 'cas_clinique');
create type public.question_type as enum ('single_choice', 'multiple_choice', 'text');
create type public.case_status as enum ('draft', 'published');

-- ----------------------------------------------------------------------------
-- 2. profiles — étend auth.users
-- ----------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text not null,
  role public.user_role not null default 'student',
  level text not null default 'Externe',
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.profiles is 'Profil utilisateur, étend auth.users avec rôle et niveau académique.';

-- Auto-création du profil à l'inscription
create function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.email
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ----------------------------------------------------------------------------
-- 3. trauma_cases — cas cliniques
-- ----------------------------------------------------------------------------
create table public.trauma_cases (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  clinical_story text not null,
  age integer,
  sex text check (sex in ('M', 'F')),
  mechanism text,
  clinical_exam text,
  body_region public.body_region not null,
  difficulty public.difficulty_level not null default 'intermediaire',
  case_type public.case_type not null default 'cas_clinique',
  is_emergency boolean not null default false,
  diagnosis text,
  radiology_findings text,
  classification text,
  management_plan text,
  treatment text,
  complications text,
  key_takeaways text,
  image_url text,
  source text,
  license text,
  estimated_minutes integer not null default 10,
  is_published boolean not null default false,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index trauma_cases_body_region_idx on public.trauma_cases (body_region);
create index trauma_cases_difficulty_idx on public.trauma_cases (difficulty);
create index trauma_cases_published_idx on public.trauma_cases (is_published);
create index trauma_cases_case_type_idx on public.trauma_cases (case_type);

comment on table public.trauma_cases is 'Cas cliniques de traumatologie avec histoire, imagerie, et conduite à tenir.';

-- ----------------------------------------------------------------------------
-- 4. questions — QCM rattachés à un cas
-- ----------------------------------------------------------------------------
create table public.questions (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.trauma_cases (id) on delete cascade,
  question_text text not null,
  question_type public.question_type not null default 'single_choice',
  explanation text,
  order_index integer not null default 0,
  created_at timestamptz not null default now()
);

create index questions_case_id_idx on public.questions (case_id);

-- ----------------------------------------------------------------------------
-- 5. answers — réponses possibles à une question
-- ----------------------------------------------------------------------------
create table public.answers (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions (id) on delete cascade,
  answer_text text not null,
  is_correct boolean not null default false,
  order_index integer not null default 0
);

create index answers_question_id_idx on public.answers (question_id);

-- ----------------------------------------------------------------------------
-- 6. attempts — tentatives utilisateur sur un cas
-- ----------------------------------------------------------------------------
create table public.attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  case_id uuid not null references public.trauma_cases (id) on delete cascade,
  score numeric(5, 2) not null default 0,
  total_questions integer not null default 0,
  correct_answers integer not null default 0,
  started_at timestamptz not null default now(),
  completed_at timestamptz
);

create index attempts_user_id_idx on public.attempts (user_id);
create index attempts_case_id_idx on public.attempts (case_id);

-- ----------------------------------------------------------------------------
-- 7. attempt_answers — réponses choisies par tentative
-- ----------------------------------------------------------------------------
create table public.attempt_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.attempts (id) on delete cascade,
  question_id uuid not null references public.questions (id) on delete cascade,
  answer_id uuid references public.answers (id) on delete set null,
  is_correct boolean not null default false,
  created_at timestamptz not null default now()
);

create index attempt_answers_attempt_id_idx on public.attempt_answers (attempt_id);

-- ----------------------------------------------------------------------------
-- 8. favorites — cas favoris d'un utilisateur
-- ----------------------------------------------------------------------------
create table public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  case_id uuid not null references public.trauma_cases (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, case_id)
);

-- ----------------------------------------------------------------------------
-- 9. library_articles — fiches de la bibliothèque
-- ----------------------------------------------------------------------------
create table public.library_articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  body_region public.body_region not null,
  definition text,
  mechanism text,
  clinical_signs text,
  radiology text,
  classification text,
  management_plan text,
  treatment text,
  complications text,
  exam_pitfalls text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index library_articles_body_region_idx on public.library_articles (body_region);

-- ----------------------------------------------------------------------------
-- 10. updated_at triggers
-- ----------------------------------------------------------------------------
create function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_updated_at before update on public.profiles
  for each row execute procedure public.set_updated_at();
create trigger set_updated_at before update on public.trauma_cases
  for each row execute procedure public.set_updated_at();
create trigger set_updated_at before update on public.library_articles
  for each row execute procedure public.set_updated_at();

-- ============================================================================
-- ROW LEVEL SECURITY
-- ============================================================================

alter table public.profiles enable row level security;
alter table public.trauma_cases enable row level security;
alter table public.questions enable row level security;
alter table public.answers enable row level security;
alter table public.attempts enable row level security;
alter table public.attempt_answers enable row level security;
alter table public.favorites enable row level security;
alter table public.library_articles enable row level security;

-- Helper: vérifie si l'utilisateur courant est admin
create function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ---------- profiles ----------
create policy "Les utilisateurs peuvent lire leur propre profil"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Les admins peuvent lire tous les profils"
  on public.profiles for select
  using (public.is_admin());

create policy "Les utilisateurs peuvent modifier leur propre profil"
  on public.profiles for update
  using (auth.uid() = id);

-- ---------- trauma_cases ----------
create policy "Tous les utilisateurs connectés peuvent lire les cas publiés"
  on public.trauma_cases for select
  using (is_published = true and auth.role() = 'authenticated');

create policy "Les admins peuvent lire tous les cas (y compris brouillons)"
  on public.trauma_cases for select
  using (public.is_admin());

create policy "Seuls les admins peuvent créer des cas"
  on public.trauma_cases for insert
  with check (public.is_admin());

create policy "Seuls les admins peuvent modifier des cas"
  on public.trauma_cases for update
  using (public.is_admin());

create policy "Seuls les admins peuvent supprimer des cas"
  on public.trauma_cases for delete
  using (public.is_admin());

-- ---------- questions ----------
create policy "Lecture des questions si cas publié ou utilisateur admin"
  on public.questions for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.trauma_cases tc
      where tc.id = case_id and tc.is_published = true
    )
  );

create policy "Seuls les admins gèrent les questions (insert)"
  on public.questions for insert
  with check (public.is_admin());

create policy "Seuls les admins gèrent les questions (update)"
  on public.questions for update
  using (public.is_admin());

create policy "Seuls les admins gèrent les questions (delete)"
  on public.questions for delete
  using (public.is_admin());

-- ---------- answers ----------
create policy "Lecture des réponses si cas publié ou utilisateur admin"
  on public.answers for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.questions q
      join public.trauma_cases tc on tc.id = q.case_id
      where q.id = question_id and tc.is_published = true
    )
  );

create policy "Seuls les admins gèrent les réponses (insert)"
  on public.answers for insert
  with check (public.is_admin());

create policy "Seuls les admins gèrent les réponses (update)"
  on public.answers for update
  using (public.is_admin());

create policy "Seuls les admins gèrent les réponses (delete)"
  on public.answers for delete
  using (public.is_admin());

-- ---------- attempts ----------
create policy "Les utilisateurs peuvent lire leurs propres tentatives"
  on public.attempts for select
  using (auth.uid() = user_id or public.is_admin());

create policy "Les utilisateurs peuvent créer leurs propres tentatives"
  on public.attempts for insert
  with check (auth.uid() = user_id);

create policy "Les utilisateurs peuvent modifier leurs propres tentatives"
  on public.attempts for update
  using (auth.uid() = user_id);

-- ---------- attempt_answers ----------
create policy "Les utilisateurs peuvent lire leurs propres réponses de tentative"
  on public.attempt_answers for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.attempts a
      where a.id = attempt_id and a.user_id = auth.uid()
    )
  );

create policy "Les utilisateurs peuvent créer leurs propres réponses de tentative"
  on public.attempt_answers for insert
  with check (
    exists (
      select 1 from public.attempts a
      where a.id = attempt_id and a.user_id = auth.uid()
    )
  );

-- ---------- favorites ----------
create policy "Les utilisateurs gèrent leurs propres favoris (select)"
  on public.favorites for select
  using (auth.uid() = user_id);

create policy "Les utilisateurs gèrent leurs propres favoris (insert)"
  on public.favorites for insert
  with check (auth.uid() = user_id);

create policy "Les utilisateurs gèrent leurs propres favoris (delete)"
  on public.favorites for delete
  using (auth.uid() = user_id);

-- ---------- library_articles ----------
create policy "Tous les utilisateurs connectés peuvent lire les fiches publiées"
  on public.library_articles for select
  using (is_published = true and auth.role() = 'authenticated');

create policy "Les admins peuvent lire toutes les fiches"
  on public.library_articles for select
  using (public.is_admin());

create policy "Seuls les admins gèrent les fiches (insert)"
  on public.library_articles for insert
  with check (public.is_admin());

create policy "Seuls les admins gèrent les fiches (update)"
  on public.library_articles for update
  using (public.is_admin());

create policy "Seuls les admins gèrent les fiches (delete)"
  on public.library_articles for delete
  using (public.is_admin());

-- ============================================================================
-- STORAGE — bucket pour les images radiologiques
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('radiology-images', 'radiology-images', true)
on conflict (id) do nothing;

create policy "Lecture publique des images radio"
  on storage.objects for select
  using (bucket_id = 'radiology-images');

create policy "Seuls les admins uploadent des images radio"
  on storage.objects for insert
  with check (bucket_id = 'radiology-images' and public.is_admin());

create policy "Seuls les admins modifient des images radio"
  on storage.objects for update
  using (bucket_id = 'radiology-images' and public.is_admin());

create policy "Seuls les admins suppriment des images radio"
  on storage.objects for delete
  using (bucket_id = 'radiology-images' and public.is_admin());

-- ============================================================================
-- VUE — statistiques de progression par utilisateur
-- ============================================================================
create view public.user_progress_stats as
select
  p.id as user_id,
  count(distinct a.case_id) filter (where a.completed_at is not null) as cases_completed,
  coalesce(avg(a.score) filter (where a.completed_at is not null), 0) as average_score,
  count(distinct a.id) as total_attempts
from public.profiles p
left join public.attempts a on a.user_id = p.id
group by p.id;

-- Fin du schéma.

-- Schéma Michi Quest pour Supabase (étape du sprint "Brancher Supabase").
-- Une seule personne utilise l'application : la sécurité repose sur l'authentification
-- et sur des règles RLS qui limitent chaque ligne à son propriétaire.

create table if not exists public.app_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  state jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.app_state enable row level security;
grant select, insert, update on public.app_state to authenticated;

create policy "lecture de son propre état" on public.app_state
  for select using (auth.uid() = user_id);
create policy "écriture de son propre état" on public.app_state
  for insert with check (auth.uid() = user_id);
create policy "mise à jour de son propre état" on public.app_state
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Version v1 : tout l'état de l'application dans une ligne jsonb, synchronisé depuis le navigateur.
-- Version v2 (exercice de la semaine 20) : tables séparées sessions, quiz_results, cards, notes.

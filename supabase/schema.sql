-- ============================================================
-- Cativo Estudos / Estuda+ — estrutura do Supabase (Postgres)
-- Rode este arquivo uma vez no SQL Editor do seu projeto Supabase.
-- O progresso só pode ser lido/gravado pelo próprio usuário (RLS).
-- ============================================================

-- 1) Perfis mínimos (sem dados pessoais: apenas o id da conta e data de criação)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- 2) Progresso do app (um registro por usuário; o app guarda tudo no campo data)
create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3) Histórico de conversas com o Cativo IA
create table if not exists public.chat_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  mode text not null default 'professor' check (mode in ('professor', 'auxiliador', 'organizador')),
  role text not null check (role in ('user', 'assistant')),
  content text not null check (char_length(content) <= 8000),
  year text not null default '',
  created_at timestamptz not null default now()
);
create index if not exists chat_history_user_created_idx on public.chat_history (user_id, created_at desc);

-- 4) Cronogramas gerados pelo modo Organizador
create table if not exists public.schedules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  year text not null default '',
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists schedules_user_created_idx on public.schedules (user_id, created_at desc);

-- 5) Feedback: visitantes podem enviar (user_id nulo) e usuários logados vinculam a conta
create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  category text not null default 'sugestao',
  rating integer not null default 5 check (rating between 1 and 5),
  message text not null check (char_length(message) between 1 and 1200),
  page text not null default '',
  created_at timestamptz not null default now()
);

-- ============================================================
-- Ativação do RLS
-- ============================================================
alter table public.profiles enable row level security;
alter table public.progress enable row level security;
alter table public.chat_history enable row level security;
alter table public.schedules enable row level security;
alter table public.feedback enable row level security;

-- Perfis: cada pessoa só vê/edita o próprio
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);
drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = id);

-- Progresso: somente o dono
drop policy if exists "progress_select_own" on public.progress;
create policy "progress_select_own" on public.progress
  for select using (auth.uid() = user_id);
drop policy if exists "progress_insert_own" on public.progress;
create policy "progress_insert_own" on public.progress
  for insert with check (auth.uid() = user_id);
drop policy if exists "progress_update_own" on public.progress;
create policy "progress_update_own" on public.progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "progress_delete_own" on public.progress;
create policy "progress_delete_own" on public.progress
  for delete using (auth.uid() = user_id);

-- Histórico do tutor: somente o dono
drop policy if exists "chat_select_own" on public.chat_history;
create policy "chat_select_own" on public.chat_history
  for select using (auth.uid() = user_id);
drop policy if exists "chat_insert_own" on public.chat_history;
create policy "chat_insert_own" on public.chat_history
  for insert with check (auth.uid() = user_id);
drop policy if exists "chat_delete_own" on public.chat_history;
create policy "chat_delete_own" on public.chat_history
  for delete using (auth.uid() = user_id);

-- Cronogramas: somente o dono
drop policy if exists "schedules_select_own" on public.schedules;
create policy "schedules_select_own" on public.schedules
  for select using (auth.uid() = user_id);
drop policy if exists "schedules_insert_own" on public.schedules;
create policy "schedules_insert_own" on public.schedules
  for insert with check (auth.uid() = user_id);
drop policy if exists "schedules_delete_own" on public.schedules;
create policy "schedules_delete_own" on public.schedules
  for delete using (auth.uid() = user_id);

-- Feedback: qualquer visitante pode enviar; só o autor logado lê o próprio envio
drop policy if exists "feedback_insert_any" on public.feedback;
create policy "feedback_insert_any" on public.feedback
  for insert to anon, authenticated
  with check (user_id is null or auth.uid() = user_id);
drop policy if exists "feedback_select_own" on public.feedback;
create policy "feedback_select_own" on public.feedback
  for select to authenticated using (auth.uid() = user_id);

-- ============================================================
-- Permissões e rotina de boas-vindas
-- ============================================================
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.progress, public.chat_history, public.schedules to authenticated;
grant select, insert on public.profiles to authenticated;
grant insert on public.feedback to anon, authenticated;
grant select on public.feedback to authenticated;

-- Cria o perfil automaticamente quando uma conta é confirmada
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id) values (new.id) on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

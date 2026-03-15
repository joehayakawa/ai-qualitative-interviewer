create table if not exists public.waiting_room_questions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  prompt text not null,
  question_type text not null check (question_type in ('single', 'multiple', 'open')),
  is_required boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.waiting_room_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.waiting_room_questions (id) on delete cascade,
  label text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists waiting_room_questions_set_updated_at on public.waiting_room_questions;
create trigger waiting_room_questions_set_updated_at
  before update on public.waiting_room_questions
  for each row execute procedure public.set_updated_at();

alter table public.waiting_room_questions enable row level security;
alter table public.waiting_room_options enable row level security;

drop policy if exists "waiting_room_questions_owner_all" on public.waiting_room_questions;
create policy "waiting_room_questions_owner_all"
  on public.waiting_room_questions
  for all
  to authenticated
  using (
    exists (
      select 1
      from public.projects
      where projects.id = waiting_room_questions.project_id
        and projects.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1
      from public.projects
      where projects.id = waiting_room_questions.project_id
        and projects.owner_id = auth.uid()
    )
  );

drop policy if exists "waiting_room_options_owner_all" on public.waiting_room_options;
create policy "waiting_room_options_owner_all"
  on public.waiting_room_options
  for all
  to authenticated
  using (
    exists (
      select 1
      from public.waiting_room_questions
      join public.projects on projects.id = waiting_room_questions.project_id
      where waiting_room_questions.id = waiting_room_options.question_id
        and projects.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1
      from public.waiting_room_questions
      join public.projects on projects.id = waiting_room_questions.project_id
      where waiting_room_questions.id = waiting_room_options.question_id
        and projects.owner_id = auth.uid()
    )
  );

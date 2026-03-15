create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  interview_length_minutes integer not null check (interview_length_minutes in (15, 30, 60)),
  status text not null default 'draft' check (status in ('draft', 'live', 'archived')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.project_personas (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null unique references public.projects (id) on delete cascade,
  preset_id text not null check (
    preset_id in (
      'facilitator',
      'psychologist',
      'investigative-journalist',
      'conversational-host',
      'strategic-guide',
      'custom'
    )
  ),
  custom_description text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.discussion_guides (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null unique references public.projects (id) on delete cascade,
  content text not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
  before update on public.projects
  for each row execute procedure public.set_updated_at();

drop trigger if exists project_personas_set_updated_at on public.project_personas;
create trigger project_personas_set_updated_at
  before update on public.project_personas
  for each row execute procedure public.set_updated_at();

drop trigger if exists discussion_guides_set_updated_at on public.discussion_guides;
create trigger discussion_guides_set_updated_at
  before update on public.discussion_guides
  for each row execute procedure public.set_updated_at();

alter table public.projects enable row level security;
alter table public.project_personas enable row level security;
alter table public.discussion_guides enable row level security;

drop policy if exists "projects_owner_all" on public.projects;
create policy "projects_owner_all"
  on public.projects
  for all
  to authenticated
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

drop policy if exists "project_personas_owner_all" on public.project_personas;
create policy "project_personas_owner_all"
  on public.project_personas
  for all
  to authenticated
  using (
    exists (
      select 1
      from public.projects
      where projects.id = project_personas.project_id
        and projects.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1
      from public.projects
      where projects.id = project_personas.project_id
        and projects.owner_id = auth.uid()
    )
  );

drop policy if exists "discussion_guides_owner_all" on public.discussion_guides;
create policy "discussion_guides_owner_all"
  on public.discussion_guides
  for all
  to authenticated
  using (
    exists (
      select 1
      from public.projects
      where projects.id = discussion_guides.project_id
        and projects.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1
      from public.projects
      where projects.id = discussion_guides.project_id
        and projects.owner_id = auth.uid()
    )
  );

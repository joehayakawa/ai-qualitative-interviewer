create table if not exists public.interview_sessions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  invite_token_hash text not null unique,
  session_token_hash text not null unique,
  respondent_name text,
  mode text check (mode in ('text', 'voice')),
  status text not null default 'pending' check (
    status in ('pending', 'active', 'completed', 'abandoned')
  ),
  started_at timestamptz,
  completed_at timestamptz,
  guide_snapshot text not null,
  persona_snapshot jsonb not null,
  stimuli_snapshot jsonb not null default '[]'::jsonb,
  waiting_room_snapshot jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.respondent_answers (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.interview_sessions (id) on delete cascade,
  question_id uuid,
  question_prompt text not null,
  answer_text text,
  answer_json jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.session_state (
  session_id uuid primary key references public.interview_sessions (id) on delete cascade,
  current_section text,
  running_summary text not null default '',
  shown_stimulus_labels text[] not null default '{}',
  guardrail_flags jsonb not null default '{}'::jsonb,
  last_model_response_id text,
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists interview_sessions_set_updated_at on public.interview_sessions;
create trigger interview_sessions_set_updated_at
  before update on public.interview_sessions
  for each row execute procedure public.set_updated_at();

drop trigger if exists session_state_set_updated_at on public.session_state;
create trigger session_state_set_updated_at
  before update on public.session_state
  for each row execute procedure public.set_updated_at();

alter table public.interview_sessions enable row level security;
alter table public.respondent_answers enable row level security;
alter table public.session_state enable row level security;

drop policy if exists "interview_sessions_owner_select" on public.interview_sessions;
create policy "interview_sessions_owner_select"
  on public.interview_sessions
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.projects
      where projects.id = interview_sessions.project_id
        and projects.owner_id = auth.uid()
    )
  );

drop policy if exists "interview_sessions_owner_mutate" on public.interview_sessions;
create policy "interview_sessions_owner_mutate"
  on public.interview_sessions
  for all
  to service_role
  using (true)
  with check (true);

drop policy if exists "respondent_answers_owner_select" on public.respondent_answers;
create policy "respondent_answers_owner_select"
  on public.respondent_answers
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.interview_sessions
      join public.projects on projects.id = interview_sessions.project_id
      where interview_sessions.id = respondent_answers.session_id
        and projects.owner_id = auth.uid()
    )
  );

drop policy if exists "respondent_answers_service_mutate" on public.respondent_answers;
create policy "respondent_answers_service_mutate"
  on public.respondent_answers
  for all
  to service_role
  using (true)
  with check (true);

drop policy if exists "session_state_owner_select" on public.session_state;
create policy "session_state_owner_select"
  on public.session_state
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.interview_sessions
      join public.projects on projects.id = interview_sessions.project_id
      where interview_sessions.id = session_state.session_id
        and projects.owner_id = auth.uid()
    )
  );

drop policy if exists "session_state_service_mutate" on public.session_state;
create policy "session_state_service_mutate"
  on public.session_state
  for all
  to service_role
  using (true)
  with check (true);

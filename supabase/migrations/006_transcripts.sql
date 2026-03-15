create table if not exists public.transcript_entries (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.interview_sessions (id) on delete cascade,
  sequence_number integer not null,
  speaker text not null check (speaker in ('Moderator', 'Respondent')),
  transcript_timestamp timestamptz not null default timezone('utc', now()),
  text text not null,
  created_at timestamptz not null default timezone('utc', now()),
  unique (session_id, sequence_number)
);

create table if not exists public.session_events (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.interview_sessions (id) on delete cascade,
  sequence_number integer not null,
  event_type text not null check (
    event_type in (
      'session_started',
      'mode_selected',
      'stimulus_displayed',
      'session_completed',
      'system_note'
    )
  ),
  event_timestamp timestamptz not null default timezone('utc', now()),
  note text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  unique (session_id, sequence_number, event_type)
);

alter table public.transcript_entries enable row level security;
alter table public.session_events enable row level security;

drop policy if exists "transcript_entries_owner_select" on public.transcript_entries;
create policy "transcript_entries_owner_select"
  on public.transcript_entries
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.interview_sessions
      join public.projects on projects.id = interview_sessions.project_id
      where interview_sessions.id = transcript_entries.session_id
        and projects.owner_id = auth.uid()
    )
  );

drop policy if exists "transcript_entries_service_mutate" on public.transcript_entries;
create policy "transcript_entries_service_mutate"
  on public.transcript_entries
  for all
  to service_role
  using (true)
  with check (true);

drop policy if exists "session_events_owner_select" on public.session_events;
create policy "session_events_owner_select"
  on public.session_events
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.interview_sessions
      join public.projects on projects.id = interview_sessions.project_id
      where interview_sessions.id = session_events.session_id
        and projects.owner_id = auth.uid()
    )
  );

drop policy if exists "session_events_service_mutate" on public.session_events;
create policy "session_events_service_mutate"
  on public.session_events
  for all
  to service_role
  using (true)
  with check (true);

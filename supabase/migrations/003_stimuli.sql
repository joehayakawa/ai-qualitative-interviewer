create table if not exists public.stimuli (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  label text not null,
  stimulus_type text not null check (stimulus_type in ('image', 'video')),
  file_name text not null,
  storage_path text not null unique,
  mime_type text,
  duration_seconds integer check (duration_seconds is null or duration_seconds between 1 and 30),
  description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create unique index if not exists stimuli_project_label_idx
  on public.stimuli (project_id, label);

drop trigger if exists stimuli_set_updated_at on public.stimuli;
create trigger stimuli_set_updated_at
  before update on public.stimuli
  for each row execute procedure public.set_updated_at();

alter table public.stimuli enable row level security;

drop policy if exists "stimuli_owner_all" on public.stimuli;
create policy "stimuli_owner_all"
  on public.stimuli
  for all
  to authenticated
  using (
    exists (
      select 1
      from public.projects
      where projects.id = stimuli.project_id
        and projects.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1
      from public.projects
      where projects.id = stimuli.project_id
        and projects.owner_id = auth.uid()
    )
  );

insert into storage.buckets (id, name, public)
values ('project-stimuli', 'project-stimuli', false)
on conflict (id) do nothing;

drop policy if exists "pm_upload_project_stimuli" on storage.objects;
create policy "pm_upload_project_stimuli"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'project-stimuli'
    and exists (
      select 1
      from public.projects
      where projects.owner_id = auth.uid()
        and (storage.foldername(name))[1] = projects.id::text
    )
  );

drop policy if exists "pm_select_project_stimuli" on storage.objects;
create policy "pm_select_project_stimuli"
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'project-stimuli'
    and exists (
      select 1
      from public.projects
      where projects.owner_id = auth.uid()
        and (storage.foldername(name))[1] = projects.id::text
    )
  );

drop policy if exists "pm_update_project_stimuli" on storage.objects;
create policy "pm_update_project_stimuli"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'project-stimuli'
    and exists (
      select 1
      from public.projects
      where projects.owner_id = auth.uid()
        and (storage.foldername(name))[1] = projects.id::text
    )
  )
  with check (
    bucket_id = 'project-stimuli'
    and exists (
      select 1
      from public.projects
      where projects.owner_id = auth.uid()
        and (storage.foldername(name))[1] = projects.id::text
    )
  );

drop policy if exists "pm_delete_project_stimuli" on storage.objects;
create policy "pm_delete_project_stimuli"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'project-stimuli'
    and exists (
      select 1
      from public.projects
      where projects.owner_id = auth.uid()
        and (storage.foldername(name))[1] = projects.id::text
    )
  );

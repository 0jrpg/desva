create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  category text not null default 'Documentos',
  due date,
  done boolean not null default false,
  created_at timestamptz not null default now()
);
create index on public.tasks (user_id, due);
alter table public.tasks enable row level security;
create policy "dono" on public.tasks for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
revoke all on public.tasks from anon;
grant select, insert, update, delete on public.tasks to authenticated;

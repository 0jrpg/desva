-- Histórico das tarefas encadeado por SHA-256. Rode depois de schema.sql.
create table public.audit_log (
  id bigint generated always as identity primary key,
  user_id uuid not null,
  task_id uuid not null,
  action text not null,
  data_hash text not null,
  prev_hash text not null,
  hash text not null,
  at timestamptz not null default now()
);
create index on public.audit_log (user_id, id);
alter table public.audit_log enable row level security;
create policy "ler o proprio" on public.audit_log for select to authenticated using (user_id = auth.uid());
revoke all on public.audit_log from anon, authenticated;
grant select on public.audit_log to authenticated;

create function public.audit_hash(prev text, u uuid, t uuid, a text, d text, at timestamptz)
returns text language sql stable set search_path = '' as $$
  select encode(sha256(convert_to(concat_ws('|', prev, u, t, a, d, extract(epoch from at)), 'UTF8')), 'hex')
$$;

create function public.log_task() returns trigger
language plpgsql security definer set search_path = '' as $$
declare r public.tasks; p text; d text; n timestamptz := clock_timestamp();
begin
  if tg_op = 'DELETE' then r := old; else r := new; end if;
  perform pg_advisory_xact_lock(hashtext(r.user_id::text));
  select hash into p from public.audit_log where user_id = r.user_id order by id desc limit 1;
  p := coalesce(p, '');
  d := encode(sha256(convert_to(to_jsonb(r)::text, 'UTF8')), 'hex');
  insert into public.audit_log (user_id, task_id, action, data_hash, prev_hash, hash, at)
  values (r.user_id, r.id, tg_op, d, p, public.audit_hash(p, r.user_id, r.id, tg_op, d, n), n);
  return null;
end $$;
create trigger tasks_audit after insert or update or delete on public.tasks
for each row execute function public.log_task();

-- true se nenhum registro do usuário atual foi alterado ou removido do meio
create function public.verify_audit() returns boolean
language sql stable set search_path = '' as $$
  select coalesce(bool_and(ok), true) from (
    select prev_hash = coalesce(lag(hash) over (order by id), '')
       and hash = public.audit_hash(prev_hash, user_id, task_id, action, data_hash, at) as ok
    from public.audit_log where user_id = auth.uid()
  ) c
$$;

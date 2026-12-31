-- Esquema de VotaFMS en Supabase (ya aplicado en el proyecto). Pégalo en el SQL Editor si montas otro proyecto.
create table public.docs (col text not null, id text not null, data jsonb not null default '{}'::jsonb, updated_at timestamptz not null default now(), primary key (col,id));
create index docs_col_data_idx on public.docs using gin (data jsonb_path_ops);
create index docs_col_updated_idx on public.docs (col, updated_at);
create or replace function public.vfms_touch() returns trigger language plpgsql set search_path = public as $$ begin new.updated_at := now(); return new; end $$;
create trigger docs_touch before update on public.docs for each row execute function public.vfms_touch();
alter table public.docs enable row level security;
create or replace function public.vfms_is_admin() returns boolean language sql stable security definer set search_path = public as $$ select exists(select 1 from public.docs where col='admins' and id = auth.uid()::text) $$;
create or replace function public.vfms_is_collab() returns boolean language sql stable security definer set search_path = public as $$ select exists(select 1 from public.docs where col='collabs' and id = auth.uid()::text) $$;
create or replace function public.vfms_can_write(c text, i text, d jsonb) returns boolean language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and (public.vfms_is_admin() or case
    when c='users' then i=auth.uid()::text
    when c='usernames' then d->>'uid'=auth.uid()::text
    when c='votes' then d->>'uid'=auth.uid()::text
    when c='friends' then d->>'from'=auth.uid()::text or d->>'to'=auth.uid()::text
    when c='notifs' then d->>'to'=auth.uid()::text
    when c='likes' then d->>'from'=auth.uid()::text
    when c='presence' then i=auth.uid()::text
    when c='mensajeVotos' then d->>'uid'=auth.uid()::text
    when c in ('libres','comps') then d->>'uid'=auth.uid()::text
    when c='comments' then true
    when c like 'hx\_rooms%' then true
    when c in ('videos','config') then public.vfms_is_collab()
    else false end) $$;
create policy docs_select_auth on public.docs for select to authenticated using (true);
create policy docs_select_anon on public.docs for select to anon using (col in ('config','videos','avisos'));
create policy docs_insert on public.docs for insert to authenticated with check (public.vfms_can_write(col,id,data) or col='notifs');
create policy docs_update on public.docs for update to authenticated using (public.vfms_can_write(col,id,data)) with check (public.vfms_can_write(col,id,data) or col='notifs' and false);
create policy docs_delete on public.docs for delete to authenticated using (public.vfms_can_write(col,id,data));
create or replace function public.vfms_first_admin() returns trigger language plpgsql security definer set search_path = public as $$
begin if not exists(select 1 from public.docs where col='admins') then insert into public.docs(col,id,data) values ('admins', new.id::text, jsonb_build_object('ts',(extract(epoch from now())*1000)::bigint)); end if; return new; end $$;
create trigger vfms_first_admin_trg after insert on auth.users for each row execute function public.vfms_first_admin();
revoke execute on function public.vfms_first_admin() from public, anon, authenticated;
revoke execute on function public.vfms_is_admin() from public, anon;
revoke execute on function public.vfms_is_collab() from public, anon;
revoke execute on function public.vfms_can_write(text,text,jsonb) from public, anon;
grant select on public.docs to anon;
grant select, insert, update, delete on public.docs to authenticated;
grant execute on function public.vfms_is_admin() to authenticated;
grant execute on function public.vfms_is_collab() to authenticated;
grant execute on function public.vfms_can_write(text,text,jsonb) to authenticated;

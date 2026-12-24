-- Run in the Supabase SQL Editor after creating the project.
begin;

create table if not exists public.site_analytics_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  consent boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.site_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  session_id uuid not null,
  kind text not null check (kind in ('sign_in','page_view')),
  path text not null check (char_length(path) <= 240),
  created_at timestamptz not null default now()
);
create index if not exists site_events_created_at_idx on public.site_events(created_at);
create index if not exists site_events_user_id_idx on public.site_events(user_id);

alter table public.site_analytics_preferences enable row level security;
alter table public.site_events enable row level security;
-- Access is through the narrowly scoped functions below.
revoke all on public.site_analytics_preferences, public.site_events from public, anon, authenticated;
grant all on public.site_analytics_preferences, public.site_events to service_role;

create or replace function public.get_analytics_consent()
returns boolean language sql security definer set search_path = ''
as $$
  select coalesce((select consent from public.site_analytics_preferences where user_id = auth.uid()), false);
$$;

create or replace function public.set_analytics_consent(p_consent boolean,p_delete_events boolean default false)
returns void language plpgsql security definer set search_path = ''
as $$
declare uid uuid := auth.uid();
begin
  if uid is null or p_consent is null then raise exception 'Authentication required'; end if;
  insert into public.site_analytics_preferences(user_id,consent,updated_at)
    values(uid,p_consent,now())
    on conflict(user_id) do update set consent=excluded.consent,updated_at=excluded.updated_at;
  if not p_consent and p_delete_events then delete from public.site_events where user_id=uid; end if;
end;
$$;

create or replace function public.record_site_event(p_kind text,p_path text,p_session uuid)
returns void language plpgsql security definer set search_path = ''
as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'Authentication required'; end if;
  if p_kind is null or p_kind not in ('sign_in','page_view') or p_session is null
     or p_path is null or char_length(p_path)>240 or p_path !~ '^/[A-Za-z0-9/_-]*$'
  then raise exception 'Invalid event'; end if;
  if exists(select 1 from public.site_analytics_preferences where user_id=uid and consent) then
    insert into public.site_events(user_id,session_id,kind,path) values(uid,p_session,p_kind,p_path);
  end if;
end;
$$;

revoke all on function public.get_analytics_consent() from public, anon;
revoke all on function public.set_analytics_consent(boolean,boolean) from public, anon;
revoke all on function public.record_site_event(text,text,uuid) from public, anon;
grant execute on function public.get_analytics_consent() to authenticated;
grant execute on function public.set_analytics_consent(boolean,boolean) to authenticated;
grant execute on function public.record_site_event(text,text,uuid) to authenticated;
commit;

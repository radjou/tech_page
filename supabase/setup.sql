-- Run once in the Supabase SQL Editor after creating the project.
-- Covers signed-in analytics, anonymous visit counts, contact messages and the owner's report.
create extension if not exists pg_net with schema extensions;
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

-- Visits by everyone, signed in or not. Only daily totals are kept: no visitor id, IP address or browser details.
create table if not exists public.site_daily_views (
  day date not null,
  path text not null check (char_length(path) <= 240),
  views integer not null default 0,
  visits integer not null default 0,
  primary key (day, path)
);

-- Messages from the Let's Connect form.
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) <= 254),
  topic text not null,
  message text not null check (char_length(message) between 1 and 2000),
  suspected_spam boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists contact_messages_created_at_idx on public.contact_messages(created_at);

-- Accounts allowed to open /insights/. Add yours by hand (see SETUP.md).
create table if not exists public.site_owners (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.site_daily_views enable row level security;
alter table public.contact_messages enable row level security;
alter table public.site_owners enable row level security;
revoke all on public.site_daily_views, public.contact_messages, public.site_owners from public, anon, authenticated;
grant all on public.site_daily_views, public.contact_messages, public.site_owners to service_role;

create or replace function public.record_visit(p_path text,p_new_visit boolean)
returns void language plpgsql security definer set search_path = ''
as $$
declare
  today date := (now() at time zone 'Asia/Kolkata')::date;
  target text := p_path;
begin
  if p_path is null or p_new_visit is null or char_length(p_path)>240 or p_path !~ '^/[A-Za-z0-9/_-]*$'
  then raise exception 'Invalid visit'; end if;
  -- Made-up addresses cannot grow the table without limit.
  if not exists(select 1 from public.site_daily_views where day=today and path=p_path)
     and (select count(*) from public.site_daily_views where day=today)>=500
  then target := '/other/'; end if;
  insert into public.site_daily_views as v(day,path,views,visits) values(today,target,1,p_new_visit::int)
    on conflict(day,path) do update set views=v.views+1,visits=v.visits+excluded.visits;
end;
$$;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

-- Emails the owner through Resend. A failure here never loses the stored message.
create or replace function private.notify_contact(m public.contact_messages)
returns void language plpgsql security definer set search_path = ''
as $$
declare api_key text; recipient text;
begin
  select decrypted_secret into api_key from vault.decrypted_secrets where name='resend_api_key';
  select decrypted_secret into recipient from vault.decrypted_secrets where name='contact_notify_email';
  if api_key is null or recipient is null then return; end if;
  perform net.http_post(
    url := 'https://api.resend.com/emails',
    headers := jsonb_build_object('Content-Type','application/json','Authorization','Bearer '||api_key),
    body := jsonb_build_object(
      'from','AI Fieldnotes <onboarding@resend.dev>',
      'to',jsonb_build_array(recipient),
      'reply_to',m.email,
      'subject','Let''s Connect: '||m.topic,
      'text','From: '||m.name||' <'||m.email||'>'||E'\n'||'Topic: '||m.topic||E'\n\n'||m.message)
  );
exception when others then
  raise warning 'Contact notification failed: %', sqlerrm;
end;
$$;
revoke all on function private.notify_contact(public.contact_messages) from public, anon, authenticated;

create or replace function public.send_contact_message(p_name text,p_email text,p_topic text,p_message text,p_website text default '')
returns text language plpgsql security definer set search_path = ''
as $$
declare
  row_in public.contact_messages;
  v_name text := btrim(regexp_replace(coalesce(p_name,''),'\s+',' ','g'));
  v_email text := lower(btrim(coalesce(p_email,'')));
  v_message text := btrim(coalesce(p_message,''),E' \t\r\n');
begin
  if char_length(v_name) not between 1 and 100
     or char_length(v_email)>254 or v_email !~ '^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$'
     or p_topic is null or p_topic not in ('A role or a project','A question about a lesson','Working together','Something else')
     or char_length(v_message) not between 1 and 2000
  then return 'invalid'; end if;
  -- One sender: 5 an hour. Whole site: 100 a day, of which the first 30 are emailed.
  if (select count(*) from public.contact_messages where email=v_email and created_at>now()-interval '1 hour')>=5
     or (select count(*) from public.contact_messages where created_at>now()-interval '1 day')>=100
  then return 'busy'; end if;
  insert into public.contact_messages(name,email,topic,message,suspected_spam)
    values(v_name,v_email,p_topic,v_message,btrim(coalesce(p_website,''))<>'')
    returning * into row_in;
  if not row_in.suspected_spam
     and (select count(*) from public.contact_messages where not suspected_spam and created_at>now()-interval '1 day')<=30
  then perform private.notify_contact(row_in); end if;
  return 'sent';
end;
$$;

-- Everything the owner's /insights/ page shows. Anyone else is refused.
create or replace function public.owner_report()
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
declare today date := (now() at time zone 'Asia/Kolkata')::date;
begin
  if not exists(select 1 from public.site_owners where user_id=auth.uid()) then
    raise exception 'Owner only' using errcode='42501';
  end if;
  return jsonb_build_object(
    'accounts',(select count(*) from auth.users),
    'new_accounts_30d',(select count(*) from auth.users where created_at>now()-interval '30 days'),
    'active_accounts_30d',(select count(distinct user_id) from public.site_events where created_at>now()-interval '30 days'),
    'visits_30d',(select coalesce(sum(visits),0) from public.site_daily_views where day>today-30),
    'views_30d',(select coalesce(sum(views),0) from public.site_daily_views where day>today-30),
    'days',(select jsonb_agg(jsonb_build_object('day',d::date,'visits',coalesce(t.visits,0),'views',coalesce(t.views,0)) order by d)
      from generate_series(today-29,today,interval '1 day') d
      left join (select day,sum(visits) visits,sum(views) views from public.site_daily_views group by day) t on t.day=d::date),
    'pages',(select coalesce(jsonb_agg(p),'[]') from (select path,sum(views) views from public.site_daily_views
      where day>today-30 group by path order by 2 desc,1 limit 10) p),
    'messages',(select coalesce(jsonb_agg(m),'[]') from (select id,name,email,topic,message,suspected_spam,created_at
      from public.contact_messages order by created_at desc limit 50) m)
  );
end;
$$;

revoke all on function public.record_visit(text,boolean) from public;
revoke all on function public.send_contact_message(text,text,text,text,text) from public;
revoke all on function public.owner_report() from public, anon;
grant execute on function public.record_visit(text,boolean) to anon, authenticated;
grant execute on function public.send_contact_message(text,text,text,text,text) to anon, authenticated;
grant execute on function public.owner_report() to authenticated;

-- Finished lessons of signed-in visitors, so progress follows them between devices.
create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson text not null check (lesson ~ '^[a-z0-9-]{1,80}:[a-z0-9-]{1,80}$'),
  done boolean not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson)
);
alter table public.lesson_progress enable row level security;
revoke all on public.lesson_progress from public, anon, authenticated;
grant all on public.lesson_progress to service_role;

-- Saves the caller's changes, such as {"rag:0": true}, and returns every lesson they have finished.
create or replace function public.sync_lesson_progress(p_changes jsonb default '{}')
returns text[] language plpgsql security definer set search_path = ''
as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'Authentication required'; end if;
  if p_changes is null or jsonb_typeof(p_changes)<>'object' then raise exception 'Invalid progress'; end if;
  if exists(select 1 from jsonb_each(p_changes) c
    where jsonb_typeof(c.value)<>'boolean' or c.key !~ '^[a-z0-9-]{1,80}:[a-z0-9-]{1,80}$')
  then raise exception 'Invalid progress'; end if;
  insert into public.lesson_progress as l(user_id,lesson,done)
    select uid,c.key,c.value::boolean from jsonb_each(p_changes) c
    on conflict(user_id,lesson) do update set done=excluded.done,updated_at=now() where l.done<>excluded.done;
  if (select count(*) from public.lesson_progress where user_id=uid)>2000 then raise exception 'Too many lessons'; end if;
  return array(select lesson from public.lesson_progress where user_id=uid and done order by updated_at,lesson);
end;
$$;
revoke all on function public.sync_lesson_progress(jsonb) from public, anon;
grant execute on function public.sync_lesson_progress(jsonb) to authenticated;
commit;

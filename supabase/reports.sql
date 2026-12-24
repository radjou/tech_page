-- Run these read-only queries in the Supabase SQL Editor as the project owner.
-- Daily consenting traffic (UTC)
select date_trunc('day',created_at at time zone 'UTC') as day_utc,
       count(*) filter (where kind='page_view') as page_views,
       count(distinct user_id) as signed_in_visitors,
       count(distinct session_id) as sessions,
       count(*) filter (where kind='sign_in') as sign_ins
from public.site_events group by 1 order by 1 desc;

-- Most viewed pages
select path,count(*) as views from public.site_events
where kind='page_view' group by path order by views desc;

-- Authenticated accounts are visible in Authentication → Users.
-- This count includes accounts that did not consent to analytics.
select count(*) as accounts from auth.users;

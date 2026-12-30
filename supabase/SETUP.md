# Google sign-in, visitor numbers and contact messages

Until the two Supabase values below are set, the live site shows no sign-in link and no contact form, and counts nothing. Once they are set, everything stays readable without signing in.

| Part | What it does |
|---|---|
| Visit counts | Daily totals per page for everyone. No cookie, account, IP address or browser details are stored. |
| Google sign-in | Optional. Supabase keeps the account's name, email and picture. |
| Signed-in analytics | Optional and off by default. Records page visits of people who tick the box. |
| Lesson progress | Saves the lessons a signed-in visitor marks as finished, so they appear on their other devices. |
| Let's Connect form | Stores each message, then emails the owner through Resend. Works without signing in. |
| /insights/ | The owner's private page: accounts, visits, top pages and messages. |

## 1. Create the database

1. Create a project at https://supabase.com/dashboard. Pick a region close to most visitors, such as Mumbai.
2. Open SQL Editor, paste all of `supabase/setup.sql` and run it. It can be run again safely.

## 2. Turn on Google sign-in

1. In Supabase, open Authentication → Sign In / Providers → Google and copy the callback URL shown there.
2. In the Google Cloud Console, create a project, open Google Auth Platform, and set the audience to External. Use only the `openid`, `email` and `profile` scopes. Set the privacy policy link to https://radjou.in/privacy/.
3. Create an OAuth client of type Web application. Add `https://radjou.in` as an authorized JavaScript origin and the Supabase callback URL as an authorized redirect URI.
4. Paste the client ID and client secret into the Google provider page in Supabase and enable it.
5. Publish the app in Google Auth Platform → Audience. If the button is disabled, fill in the home page, privacy policy, authorized domain and developer contact on the Branding page first.
6. In Supabase, open Authentication → URL Configuration. Set the Site URL to `https://radjou.in` and add `https://radjou.in/auth/callback/` to the redirect URLs.

Google's sign-in screen shows the Supabase project address instead of radjou.in, unless the project has a paid custom domain.

## 3. Turn on message emails

1. Create a Resend account with the email address that should receive the messages. Without a verified domain, Resend only delivers to that address.
2. Create an API key with sending access only.
3. In the Supabase SQL Editor, run this with your own values. Never save the values in this repository.

```sql
select vault.create_secret('YOUR_RESEND_KEY','resend_api_key');
select vault.create_secret('YOUR_EMAIL','contact_notify_email');
```

Messages are stored even if an email fails. To see why one failed, run `select status_code, content, error_msg from net._http_response order by created desc limit 5;` within about six hours.

The database extension that sends the request holds the key in a queue for a moment, where other database roles could read it. Visitors cannot reach that queue unless the `net` schema is added to the project's exposed schemas, so leave it out. The sending-only key limits the harm if it ever leaks.

## 4. Connect the website

In the GitHub repository, open Settings → Secrets and variables → Actions → Variables and add:

- `VITE_SUPABASE_URL`: the project URL
- `VITE_SUPABASE_PUBLISHABLE_KEY`: the publishable key, which is made for use in browsers

Then run the Deploy AI Fieldnotes workflow. Keep the Google client secret, the Supabase secret key and the Resend key out of the repository and out of these variables.

For local testing, put the same two values in `.env.local`, and add the local callback address, such as `http://localhost:5173/auth/callback/`, to the redirect URLs.

## 5. Open your private page

Sign in once on the site, then run this in the SQL Editor with your own address:

```sql
insert into public.site_owners select id from auth.users where email='YOUR_EMAIL';
```

Open https://radjou.in/insights/. The database refuses the report to every other account.

## Limits

- Form: 5 messages an hour from one address and 100 a day in total. The first 30 a day are emailed. Messages that fill the hidden field are stored as possible spam and not emailed.
- Visit counts are sent by the browser, so blockers lower them and scripts can raise them. A visit is one browser tab session, not one person.
- Supabase pauses free projects after about a week with very little activity and emails a warning first. While paused, sign-in, counting and the form stop, and the rest of the site keeps working.
- The free plan has no automatic backups.
- GitHub Pages serves public files. Sign-in cannot hide published lessons.

To delete a person's data, remove their account in Authentication → Users, which also deletes their analytics and lesson progress, and delete their rows in `contact_messages`.

# Google sign-in and traffic analytics

The site remains publicly browsable until Supabase is configured. Once configured, visitors see the Google sign-in screen before accessing the site. Analytics is optional and off by default. Only consenting signed-in visitors are counted.

## 1. Create the database

1. Create a project at https://supabase.com/dashboard.
2. Open SQL Editor and run supabase/analytics.sql once.
3. In Authentication → Providers, enable Google. Disable other providers if you want Google-only sign-in.
4. Copy the Google callback URL displayed by Supabase. Create a Web application OAuth client in Google Cloud Console, add that exact URL as an authorized redirect URI, and enter the client ID and secret in Supabase. Configure the Google consent screen and publish it when ready for public use. Testing mode may restrict access to test users.
5. In Supabase Authentication → URL Configuration, set the Site URL to https://radjou.in and add https://radjou.in/auth/callback/ to the redirect allow list. For local testing add the exact localhost callback URL printed by Vite, such as http://localhost:5173/auth/callback/.

## 2. Configure the website

Copy .env.example to .env.local for local testing and fill in the project URL and publishable key from Supabase project settings. Run npm run dev. Do not commit the local environment file.

For GitHub Pages, open repository Settings → Secrets and variables → Actions → Variables and create VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY using the same public values. Run the Deploy AI Fieldnotes workflow or push a commit to main to rebuild. The publishable key is intended for browser use. Keep the Google client secret, Supabase secret key and service-role key out of the repository and frontend.

## 3. Review traffic

Authentication → Users lists accounts and sign-in information managed by Supabase. Run supabase/reports.sql in SQL Editor for daily consenting page views, distinct signed-in visitors, sessions and popular pages. Events contain the authenticated user ID, session ID, path, type and timestamp. Query strings and fragments are excluded. The application does not collect IP addresses in its event table. Supabase and Google may process data in their own infrastructure logs.

Visitors can change analytics consent in Account. Turning it off deletes their event records. Account deletion can be performed by the project owner in Supabase Authentication → Users. Foreign keys cascade deletion to analytics records. Review the privacy page, retention policy and applicable consent requirements before enabling production traffic. Configure a retention schedule in Supabase if needed.

## Security and limitations

The database uses row-level security and denies direct client access to analytics tables. Authenticated users can call narrowly scoped functions that derive their identity from the verified session. The dashboard and SQL Editor are owner-only. Page events are client-reported and can be blocked or manipulated, so they are directional analytics. Anonymous visitors and users who decline analytics are excluded.

GitHub Pages serves public static files. The sign-in screen controls the interface and does not protect the source or published content from direct access. Private content would require an authenticated backend.

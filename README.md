# AI Fieldnotes

Optional Google sign-in, visitor numbers and the Let's Connect form use Supabase. Follow [the setup guide](supabase/SETUP.md). They stay off until the public Supabase configuration is supplied.

A static React and TypeScript learning platform by Radjou S. The supplied mascot is displayed as a single image with restrained motion. The approved brand SVGs remain in public/brand.

## Local development

Install Node.js 22 or newer, then run:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To validate the production site:

```sh
npm run build
npm run preview
```

## Content

Edit src/data.ts for learning paths, project proposals and fieldnote metadata. Technical chapters live in src/chapters as MDX. Add a chapter component and route mapping in src/main.tsx when adding an article. The build generates static route entry points, article metadata and sitemap. No client secrets are needed.

Reading history is stored in the current browser only. Finished lessons are too, until a visitor signs in: then src/progress.ts also saves them to the visitor's account. Playground responses and project briefs are educational presets and proposals. Add verified project, video, Topmate and profile links when available.

## Daily fieldnote

Each note is one file in src/daily-notes, named after its date, such as 2026-12-28.json. The home page shows the newest note, and /daily/ shows the notes from the 30 days up to the newest one. To publish a note, add its file and merge the change to main. Keep older files: they leave the page after 30 days but stay in the repository for reuse, for example in a newsletter.

- date: the publication date in IST, as YYYY-MM-DD. It cannot be in the future.
- topic, title, summary and body: plain text. A blank line (`\n\n`) in body starts a new paragraph.
- sources: at least one primary source, each with a title and an https:// address.

`npm run build` checks these rules first and stops if a note breaks one.

## Forward Deployed Engineering lessons

The path at /learn/fde/ lists the lessons in src/fde-lessons.json, in that order. To publish a lesson, add its text as src/fde/<slug>.mdx with a Sources section, add its entry to the JSON file and merge the change to main.

`npm run build` stops if a lesson has no source link, has a future date, or has a text file that isn't listed.

A lesson can have a short animated video: add public/lessons/<slug>.mp4 and <slug>.jpg (the still shown before it plays, each up to 3 MB), and a `video` entry with its length in seconds and the same content in words. Set `voice` to true when the video has a voice-over. The build stops if a file is missing or belongs to no lesson.

This repository is public, so keep unpublished lessons and plans out of it, including branches and pull requests.

## Recent research

The page at /research/ shows the findings in src/research.json, in that order, and the home page shows the first three. To publish a finding, add its entry at the top of the file and merge the change to main. Take every number from the paper itself, and use the paper's own date and link in `source`.

`npm run build` stops if a finding has no source link, has a future date, or is missing a part.

## GitHub Pages

The included workflow builds dist and deploys it to GitHub Pages on pushes to main. In repository Settings → Pages, select GitHub Actions as the source. The public/CNAME file contains radjou.in. Keep the custom domain configured in Pages and point DNS to GitHub Pages. The generated static paths support direct navigation and refresh on the custom domain. Do not publish source or local environment files as deployment artifacts.

## Assets

Brand SVGs and mascot artwork were supplied for this site. Fonts are bundled through Fontsource. Confirm redistribution rights for any new assets before publishing.

The expression sheet is stored in artwork/mascot-expression-sheet.png. Transparent WebP poses live in public/mascots. Mascot.tsx provides reusable 3.8-second motion, a hero replay control and reduced-motion support. The illustrations are flat images, so movement is applied to each complete pose. Facial or limb animation would require rigged source artwork.

To regenerate the poses, install Python with Pillow, NumPy and SciPy, then run python scripts/prepare-mascots.py.

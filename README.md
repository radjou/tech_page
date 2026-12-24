# AI Fieldnotes

For Google sign-in and database-backed traffic analytics, follow [the Supabase setup guide](supabase/SETUP.md). The feature activates after the public Supabase configuration is supplied.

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

Edit src/data.ts for learning paths, project proposals and fieldnote metadata. Technical chapters live in src/chapters as MDX. Add a chapter component and route mapping in src/main.tsx when adding an article. The build generates static route entry points, article metadata and sitemap. The existing /api/daily-note integration is requested when the daily card loads and falls back to the dated, cited note in src/Daily.tsx on static hosting. A separate server can implement that endpoint. No client secrets are needed.

Progress and reading history are stored in the current browser only. Playground responses and project briefs are educational presets and proposals. Add verified project, video, Topmate and profile links when available.

## GitHub Pages

The included workflow builds dist and deploys it to GitHub Pages on pushes to main. In repository Settings → Pages, select GitHub Actions as the source. The public/CNAME file contains radjou.in. Keep the custom domain configured in Pages and point DNS to GitHub Pages. The generated static paths support direct navigation and refresh on the custom domain. Do not publish source or local environment files as deployment artifacts.

## Assets

Brand SVGs and mascot artwork were supplied for this site. Fonts are bundled through Fontsource. Confirm redistribution rights for any new assets before publishing.

The expression sheet is stored in artwork/mascot-expression-sheet.png. Transparent WebP poses live in public/mascots. Mascot.tsx provides reusable 3.8-second motion, a hero replay control and reduced-motion support. The illustrations are flat images, so movement is applied to each complete pose. Facial or limb animation would require rigged source artwork.

To regenerate the poses, install Python with Pillow, NumPy and SciPy, then run python scripts/prepare-mascots.py.

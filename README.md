# Radjou S · AI Fieldnotes

The site is a static HTML, CSS and JavaScript website published from the repository root.

## Pages and assets

- `index.html` contains the homepage, topic library, learning paths and featured fieldnote.
- `rag-first-principles.html` is the first article and a starting point for future articles.
- `profile.html` holds the professional and personal placeholders.
- `fieldnotes.css` and `fieldnotes.js` provide the reading layout, interactive walkthrough and motion.
- `styles.css` and `script.js` contain the original site styling and functionality.
- `brand/` contains the approved logo and loading assets.

## Add a fieldnote

1. Copy `rag-first-principles.html` to a new descriptive filename.
2. Update its title, description, headings, article text, table of contents and source links.
3. Add a link to the new page in `index.html` alongside the featured fieldnote or in the relevant learning path.
4. Commit and push the changes to the branch configured in GitHub Pages.

The interactive RAG walkthrough uses an illustrative policy and runs entirely in the browser.
The daily fieldnote still attempts to load `/api/daily-note` and displays its built-in fallback if that endpoint is unavailable. GitHub Pages does not provide that API.

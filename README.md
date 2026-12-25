# Character Lab

Stories after the famous moment. Indian myth and modern science figures redesigned for
illustrators, concept and game artists — story, character design, palette, ability kit,
and a Draw This Week challenge for every figure.

A **public portfolio built for Hemanth to own later**. Approved by Pavan on
25 Dec 2026; hosted on Netlify; repo lives under the `naatu-paakam` GitHub org
until ownership transfers to Hemanth.

## Stack

Vite + React + TypeScript + Tailwind, deployed on Netlify. Static data only —
no database. Playwright for e2e smoke tests. Every figure gets its own
prerendered HTML page with SEO / Open Graph / Twitter / JSON-LD metadata
(`scripts/prerender.mjs`), plus `sitemap.xml` and `robots.txt`.

## Routes

| Route | What |
|---|---|
| `/` | Lab-wide home for fellow artists: method, phases, Myth roster, latest figure, open challenge, next in the lab |
| `/modern-india/` | Modern India: Science & Research archive (current phase) with search + motif/era filters |
| `/modern-india/ramanujan/` | Full native figure page: four acts, design sheet, maths cards, character sheet/palette, ability kit (metaphor), set piece, challenges, Romi's outcomes, guardrails, sources |
| `/modern-india/<slug>/` | Proposed figures 02–08: person, design angle, after story, first draw prompt, palette |
| `/modern-india/ramanujan-legacy/` | Exported legacy Ramanujan page, preserved as-is |
| `/myth/` | Myth archive (9 figures) with search + motif/era filters |
| `/myth/<slug>/` | Exported full story pages (Prahlada … Parikshit), served directly as static HTML |
| `/challenge/` | Current Draw This Week, Romi's outcomes/dates, Hemanth's outcome slot |
| `/upcoming/` | Roster 02–08, alternates, Netlify Form pick/swap |
| `/about/` | Purpose, AI-assisted labelling, sources/guardrails, ownership |

Exported legacy pages live in `public/myth/<slug>/index.html` and
`public/modern-india/ramanujan-legacy/index.html` (self-contained HTML,
assets inlined). Vite copies them to `dist/` untouched; the prerender script
deliberately excludes those paths so it can never overwrite them, and the
React router does not define `/myth/<slug>/` — Netlify serves the static file.

## Local development

```bash
npm install
npm run dev          # http://127.0.0.1:5181
npm run build        # tsc + vite build + prerender + no-secrets check -> dist/
npm run preview      # serve the production build
npm run test:e2e     # Playwright smoke tests (dev server auto-started)
npm run check:secrets
```

## Deploy (Netlify)

1. Push to GitHub (`naatu-paakam/character-lab`).
2. In Netlify: **Add new site → Import an existing project**, pick the repo.
   `netlify.toml` already sets build command `npm run build` and publish `dist`.
3. Optional: set `SITE_URL` (e.g. `https://character-lab-hemanth.netlify.app` or a
   custom domain) in Site config → Environment variables so canonical/OG/
   sitemap URLs use the real origin. Defaults to
   `https://character-lab-hemanth.netlify.app`.
4. Netlify Forms: the `character-lab-pick` form is detected from the static
   hidden copy in `index.html`; submissions appear under **Forms** in Netlify.
   Enable email notifications there if wanted.
5. Custom domain later: add it in Netlify, then update `SITE_URL` and redeploy.

No environment secrets are required for the static site. `.env.example`
documents the only optional future key. Never commit `.env.local`; never use
a `VITE_`-prefixed secret (it would ship to browsers). The build fails if a
secret-looking string appears in `dist/`, `src/` or `scripts/`
(`scripts/check-no-secrets.mjs`).

## Adding a figure

1. Add the figure to `src/data.ts` (`modernFigures` or `mythFigures`):
   slug, number, name, subtitle, era, motif, object, hook, summary,
   design angle, after story, draw prompt, palette, status.
2. For a full native page like Ramanujan, add a component (see
   `src/Ramanujan.tsx`) and branch on the slug in `ModernFigurePage`.
3. Add the route metadata to `scripts/prerender.mjs` (`modern` list) so the
   prerendered page, sitemap and social cards stay correct.
4. Put images in `public/images/<slug>/` and reference them by absolute path.
5. For an exported legacy page, drop the self-contained HTML at
   `public/<series>/<slug>/index.html`, keep it out of the React router and
   out of the prerender route list, and add it to the prerender `legacy`
   check + sitemap list.
6. `npm run build && npm run test:e2e`, then open a PR — Netlify deploy
   previews give a shareable URL before merging to production.

## Content rules

- Sources credited on the figure page; contested claims flagged.
- Ability kits are metaphor, labelled as such — never biography.
- AI-assisted designs are labelled interpretations, never historical photos
  or Hemanth's own artwork. Hemanth's outcomes are credited as his.
- No private family details on this public site.

## Ownership transfer (to Hemanth, later)

- Transfer the GitHub repo to Hemanth's account (Settings → Transfer), or add
  him as admin first and let him fork/transfer when ready.
- Transfer or re-link the Netlify site to his Netlify account; re-set
  `SITE_URL` and any form notification emails.
- If a custom domain is bought, register/transfer it in his name.
- Content and images in this repo are the archive; nothing depends on a
  private database or account to rebuild.

## Optional future: natural-language search

Archive search/filter is client-side over static data today. A future
Netlify Function could classify natural-language queries into structured
filters (the `claude-proxy` pattern from `keep-plants-alive`), with the API
key server-side only and a spend cap. Not enabled: it adds a key dependency
the site does not yet need.


## Phases

1. **Myth** — complete (9 figures, exported full story pages in `public/myth/`).
2. **Modern India: Science & Research** — current. Roster: Ramanujan (live),
   Sawai Jai Singh II, Jagadish Chandra Bose, Prafulla Chandra Ray,
   Satyendra Nath Bose, C. V. Raman, Kamala Sohonie, Vikram Sarabhai.
   Alternates: Meghnad Saha, Homi Bhabha, Anna Mani, E. K. Janaki Ammal,
   G. N. Ramachandran, Asima Chatterjee, Subrahmanyan Chandrasekhar,
   A. P. J. Abdul Kalam.
3. **Indian Film** — next phase, teaser only; roster not announced yet.
   Film figures are deliberately not in the current roster.

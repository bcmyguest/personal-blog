# CLAUDE.md

personal-blog: the portfolio site at https://bcmyguest.com. Astro renders React
components to static HTML; no React runs in the browser.

## Rules

- Read `DESIGN.md` before changing the look, and its "Voice" section before
  changing any wording.
- A project needs an entry in `site/src/data/projects.ts`. The array order is
  the order on the home page and of the "Next" links; `GROUPS` sets
  the sections. `note` is the home page text and the link preview; `body` is the
  project page.
- First person is the owner speaking. Never write a story, feeling, use or
  opinion that a repository or the owner has not stated.
- Pictures live in `site/src/components/visuals.tsx`: `visuals` for project
  pages, `previews` for the home page. A project with a real
  picture shows it in both. Use the project's own image
  first, with its light and dark versions and a phone version when the whole
  one is too small to read. Leave out logos, promotion cards and any measured
  claim without its limits. A project with nothing worth showing gets none.
- Videos have controls, no sound, a poster and no autoplay.
- A picture shows made-up data, and says so when that is not obvious.
  It never shows real names, contact details, photos of a home or real forecasts.
- Describe only what the project's own docs or code support, and keep the scope
  of every number.
- Four private projects are named with the owner's approval: `jev-debugger`,
  `HAL-Predictor`, `ple-harness`, `disaster-harness`. They have no `repo`, so the
  page says "Code is private". Name no other private repository.
- The only contact details are the ones in `site/src/site.config.mjs`.
- Yellow (`mark`) is the one accent: the highlighter on the names under "Start
  here". oncebitten's logo is copied from its repo (`docs/media/icon*.svg`),
  never redrawn.
- Colours live in `site/src/theme.yml`; the build rejects text below WCAG AA.
  Branding and URLs live in `site/src/site.config.mjs`.
- `site/src/data/statusline.json` holds output of `powerline-claude`;
  `statusline-subset.woff2` holds only the glyphs that output uses.
- After changing a project's name or note, run `pnpm build && pnpm og` and
  commit `site/public/og/`.
- Blog posts are the owner's own text in `site/src/content/blog/*.md`: fix markup,
  never wording. The dates are when each piece first appeared in the public
  `reading-list` repo. `site/public/Interviews*.html` and the script in
  `pages/index.astro` keep that site's old addresses working.
- Never commit `site/src/styles/tokens.css`: the build generates it.

## Commands

```bash
cd site
pnpm install --frozen-lockfile
pnpm test
pnpm typecheck
pnpm build    # theme + astro build + link check
pnpm og       # link-preview images; needs Chrome or CHROME=/path
```

`pages.yml` deploys `main` to GitHub Pages; `ci.yml` builds pull requests.

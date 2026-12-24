# CLAUDE.md

personal-blog: the portfolio site at https://bcmyguest.com. Astro renders React
components to static HTML; no React runs in the browser.

## Rules

- Read `DESIGN.md` before changing the look, and its "Voice" section before
  changing any wording.
- A project needs an entry in `site/src/data/projects.ts`. The array order is
  the order of the "Next" links and, within each section of `GROUPS`, of the
  home page. The three in `first` are full-width bands, the rest a list.
  `note` is the home page text and the link preview; `body` is the project page.
- First person is the owner speaking. Never write a story, feeling, use or
  opinion that a repository or the owner has not stated.
- Pictures live in `site/src/components/visuals.tsx`: `visuals` for project
  pages, `previews` for the three bands on the home page. Every other
  picture and all videos stay on the project page, on a `.plate`. Use the project's own image
  first, in its dark version when it has one, with a phone version when the whole
  one is too small to read. Leave out promotion cards and any measured
  claim without its limits. A project with nothing worth showing gets none.
- Videos have no sound and a poster. `Loop` replaces a project's GIF: the script in
  `layouts/Page.astro` plays it while it is on screen and gives it a Pause button;
  under reduced motion it waits for Play. `Video` waits for the reader.
- Home pictures have no captions. A project page has one only when it explains
  something the picture does not.
- A picture never shows real people's names, contact details or photos of a home.
  The HAL picture is a crop of its public-safe games page, with the owner's
  approval; never show the people's picks, email or other tabs.
  Give no accuracy figure for HAL and no comparison with the betting line, in
  text or in a picture. The teams' own records on the cards may stay.
- Describe only what the project's own docs or code support, and keep the scope
  of every number.
- Four private projects are named with the owner's approval: `jev-debugger`,
  `HAL-Predictor`, `ple-harness`, `disaster-harness`. They have no `repo`, so the
  name has a small "private" beside it. Name no other private repository.
- The only contact details are the ones in `site/src/site.config.mjs`.
- temmo, oncebitten and HAL-Predictor each have one flat colour (`.tone-<slug>`
  in `site.css`), on the home page and their own page. Everything else is neutral.
- oncebitten's logo is copied from its repo (`docs/media/icon*.svg`), never
  redrawn; `.cookie` only turns it brown.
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
- A removed project keeps its address: `site/public/projects/<slug>/index.html`
  redirects to the home page.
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

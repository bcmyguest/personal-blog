# CLAUDE.md

personal-blog: the portfolio site at https://bcmyguest.com. Astro renders React
components to static HTML; no React runs in the browser.

## Rules

- A project needs an entry in `site/src/data/projects.ts`. The array order is
  the order on the home page and of the "Next project" links; `GROUPS` sets the
  sections.
- Only a project with a real screen worth looking at (or a logo) gets a picture,
  in `site/src/components/visuals.tsx` under its slug and in group `first`.
  Every other project gets `use`: two or three plain sentences with its line. No
  invented diagrams or boxes.
- A picture is a capture of the running project with made-up data, and says so.
  It never shows real names, contact details, photos of a home or real forecasts.
- Describe only what the project's own docs or code support, and keep the scope
  of every number.
- Four private projects are named with the owner's approval: `jev-debugger`,
  `HAL-Predictor`, `ple-harness`, `disaster-harness`. They have no `repo`, so the
  page says "Code is private". Name no other private repository.
- The only contact details are the ones in `site/src/site.config.mjs`.
- Yellow (`mark`) is the one accent. It marks the part to notice. Pictures of a project keep that project's own colours; oncebitten's logo and gold are copied from its repo (`docs/media/icon*.svg`), never redrawn.
- Colours live in `site/src/theme.yml`; the build rejects text below WCAG AA.
  Branding and URLs live in `site/src/site.config.mjs`.
- `site/src/data/statusline.json` holds output of `powerline-claude`;
  `statusline-subset.woff2` holds only the glyphs that output uses.
- After changing a project's name or line, run `pnpm build && pnpm og` and
  commit `site/public/og/`.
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

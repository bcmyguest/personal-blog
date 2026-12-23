# CLAUDE.md

personal-blog: the portfolio site at https://bcmyguest.com. Astro renders React
components to static HTML; no React runs in the browser.

## Rules

- A project needs an entry in `site/src/data/projects.ts` and a visual with the
  same slug in `site/src/components/visuals.tsx`. The array order is the order
  on the home page and of the "Next project" links.
- Visuals show the real thing: output from a run, a screenshot, published data
  or a diagram of how it works. Say in the caption when output is trimmed.
- Describe only what the project's public README or code supports.
- Name only public repositories.
- Yellow (`mark`) is the one accent. It marks the part a project does.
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

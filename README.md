# personal-blog

The portfolio site at [bcmyguest.com](https://bcmyguest.com): the tools
I build to make my life easier, one short page each.

Built with React and [Astro](https://astro.build), which renders every page to
static HTML. Started from
[template-docs-site](https://github.com/bcmyguest/template-docs-site).

## Layout

- `site/src/data/projects.ts`: the projects and their text.
- `site/src/components/visuals.tsx`: one visual per project.
- `site/src/theme.yml`: light and dark colours.
- `site/scripts/`: theme generator, link checker, link-preview images.

## Develop

```bash
cd site
pnpm install
pnpm dev     # http://localhost:4321/
pnpm test
pnpm build   # fails on a broken link or a text colour below WCAG AA contrast
```

## License

Apache-2.0. The fonts are Archivo and IBM Plex Mono (SIL OFL 1.1) and a glyph
subset of JetBrainsMono Nerd Font (SIL OFL 1.1).

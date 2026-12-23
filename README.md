# personal-blog

Portfolio site: my open-source projects, one short page each

Docs: https://bcmyguest.github.io/personal-blog/


## Layout

- `docs/*.md`: the pages, readable on GitHub as they are.
- `site/`: Astro + Starlight. `pnpm build` copies `docs/` in, rewrites links,
  generates the theme from `site/src/theme.yml`, builds, then fails on any
  broken link or a text colour below WCAG AA contrast.
- The build also emits `llms.txt` and `llms-full.txt`.

```bash
cd site
pnpm install
pnpm dev     # http://localhost:4321/personal-blog/
pnpm test
pnpm build
```

## License

Apache-2.0

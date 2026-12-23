// Single source of truth for branding and URLs. Plain .mjs so build scripts,
// the Astro config, and pages all read the same values.
//
// SITE_URL and BASE_PATH override siteUrl and basePath at build time.

export const site = {
  name: 'bcmyguest',
  title: 'bcmyguest: tools to make my life easier',
  description: 'Tools I build to make my life easier: machine setup, project templates, maps, a booking calendar, and helpers for coding agents. Each has a short page.',
  repoUrl: 'https://github.com/bcmyguest/personal-blog',
  profileUrl: 'https://github.com/bcmyguest',
  siteUrl: 'https://bcmyguest.com',
  basePath: '/',
};

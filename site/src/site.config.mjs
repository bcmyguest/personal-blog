// Single source of truth for branding and URLs. Plain .mjs so build scripts,
// the Astro config, and pages all read the same values.
//
// SITE_URL and BASE_PATH override siteUrl and basePath at build time. Use
// BASE_PATH=/ for a custom domain at the root.

export const site = {
  name: 'personal-blog',
  tagline: 'Portfolio site: my open-source projects, one short page each',
  description: 'Portfolio site: my open-source projects, one short page each',
  repoUrl: 'https://github.com/bcmyguest/personal-blog',
  /** Branch that source links in the docs point at. */
  branch: 'main',
  siteUrl: 'https://bcmyguest.github.io',
  basePath: '/personal-blog/',
};

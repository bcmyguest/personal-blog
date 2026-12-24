// Single source of truth for branding and URLs. Plain .mjs so build scripts,
// the Astro config, and pages all read the same values.
//
// SITE_URL and BASE_PATH override siteUrl and basePath at build time.

export const site = {
  name: 'Brandon Guest',
  title: 'Brandon Guest: tools I build and share',
  description: 'If something annoys Brandon Guest twice, he builds a tool for it and shares it. Tools for coding agents, machine setup, maps, bookings and forecasts.',
  repoUrl: 'https://github.com/bcmyguest/personal-blog',
  profileUrl: 'https://github.com/bcmyguest',
  linkedinUrl: 'https://www.linkedin.com/in/brandon-g-048aa411a',
  email: 'brandoncguest@gmail.com',
  siteUrl: 'https://bcmyguest.com',
  basePath: '/',
};

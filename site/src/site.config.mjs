// Single source of truth for branding and URLs. Plain .mjs so build scripts,
// the Astro config, and pages all read the same values.
//
// SITE_URL and BASE_PATH override siteUrl and basePath at build time.

export const site = {
  name: 'Brandon Guest',
  title: 'Brandon Guest: tools I’ve built',
  description: 'A list of the tools I’ve built to make my life easier, with a short note on each.',
  repoUrl: 'https://github.com/bcmyguest/personal-blog',
  profileUrl: 'https://github.com/bcmyguest',
  linkedinUrl: 'https://www.linkedin.com/in/brandon-g-048aa411a',
  email: 'brandoncguest@gmail.com',
  siteUrl: 'https://bcmyguest.com',
  basePath: '/',
};

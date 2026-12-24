// Single source of truth for branding and URLs. Plain .mjs so build scripts,
// the Astro config, and pages all read the same values.
//
// SITE_URL and BASE_PATH override siteUrl and basePath at build time.

export const site = {
  name: 'Brandon Guest',
  title: 'Brandon Guest',
  description: 'I build tools to make my life easier, and other people’s too if I can.',
  repoUrl: 'https://github.com/bcmyguest/personal-blog',
  profileUrl: 'https://github.com/bcmyguest',
  linkedinUrl: 'https://www.linkedin.com/in/brandon-g-048aa411a',
  email: 'brandoncguest@gmail.com',
  siteUrl: 'https://bcmyguest.com',
  basePath: '/',
};

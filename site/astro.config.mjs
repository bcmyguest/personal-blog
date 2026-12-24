import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { site } from './src/site.config.mjs';

// SITE_URL / BASE_PATH let one build target another host, such as
// https://bcmyguest.github.io with BASE_PATH=/personal-blog/.
export default defineConfig({
  site: process.env.SITE_URL || site.siteUrl,
  base: process.env.BASE_PATH || site.basePath,
  trailingSlash: 'ignore',
  integrations: [react()],
});

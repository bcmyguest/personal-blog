import type { APIRoute } from 'astro';
import { projects } from '../data/projects';
import { href } from '../lib';

export const GET: APIRoute = ({ site }) => {
  const urls = ['', ...projects.map((p) => `projects/${p.slug}/`)].map((p) => `<url><loc>${new URL(href(p), site)}</loc></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};

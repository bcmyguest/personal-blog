// Draws the 1200x630 link-preview images in public/og from a built site.
// Usage: pnpm build && pnpm og   (CHROME=/path/to/chrome when none is installed)
import { mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { chromium } from 'playwright-core';

const DIST = new URL('../dist/', import.meta.url);
const OUT = new URL('../public/og/', import.meta.url);

const description = (html) => html.match(/<meta name="description" content="([^"]*)"/)[1];
const card = (title, note, css) => `<!doctype html><html data-theme="light"><body class="tone-${title}"><style>${css}
body{background:var(--tone);color:var(--on-tone);width:1200px;height:630px;padding:72px 88px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
h1{font-size:${title.length > 24 ? 72 : 104}px;letter-spacing:-.035em}p{font-size:36px;line-height:1.4;margin-top:28px}b{font-size:28px;font-weight:400}</style>
<div><h1>${title}</h1><p>${note}</p></div><b>${title === 'Brandon Guest' ? '' : 'Brandon Guest, '}bcmyguest.com</b>`;

mkdirSync(OUT, { recursive: true });
const cssFile = readdirSync(new URL('_astro/', DIST)).find((f) => f.endsWith('.css'));
const css = readFileSync(new URL(`_astro/${cssFile}`, DIST), 'utf8').replace(/url\(["']?[^)"']*\/_astro\/([^)"']+)["']?\)/g, (_, f) => {
  return `url(data:font/woff2;base64,${readFileSync(new URL(`_astro/${f}`, DIST)).toString('base64')})`;
});

// Old addresses only hold a redirect, so they get no card.
const slugs = readdirSync(new URL('projects/', DIST)).filter((s) => !/http-equiv="refresh"/.test(readFileSync(new URL(`projects/${s}/index.html`, DIST), 'utf8')));
const pages = [['home', 'Brandon Guest', description(readFileSync(new URL('index.html', DIST), 'utf8'))]];
for (const slug of slugs) {
  const html = readFileSync(new URL(`projects/${slug}/index.html`, DIST), 'utf8');
  pages.push([slug, slug, description(html)]);
}

for (const slug of readdirSync(new URL('blog/', DIST))) {
  const blog = slug === 'index.html';
  const html = readFileSync(new URL(blog ? 'blog/index.html' : `blog/${slug}/index.html`, DIST), 'utf8');
  pages.push([blog ? 'blog' : `blog-${slug}`, html.match(/<h1[^>]*>([^<]*)/)[1], description(html)]);
}

const browser = await chromium.launch({ executablePath: process.env.CHROME, channel: process.env.CHROME ? undefined : 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, title, line] of pages) {
  await page.setContent(card(title, line, css));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL(`${name}.png`, OUT).pathname });
}
await browser.close();
console.log(`og: drew ${pages.length} cards`);

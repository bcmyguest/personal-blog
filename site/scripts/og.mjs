// Draws the 1200x630 link-preview images in public/og from a built site.
// Usage: pnpm build && pnpm og   (CHROME=/path/to/chrome when none is installed)
import { mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { chromium } from 'playwright-core';

const DIST = new URL('../dist/', import.meta.url);
const OUT = new URL('../public/og/', import.meta.url);

const text = (html, re) => html.match(re)[1].replace(/<[^>]+>/g, '');
const card = (title, line, css) => `<!doctype html><html data-theme="light"><style>${css}
body{width:1200px;height:630px;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
h1{font-size:${title.length > 16 ? 104 : 132}px;max-width:none;line-height:1}
h1 mark{padding:0 .1em;margin-left:-.1em}p{font-size:40px;line-height:1.3;max-width:26em;margin-top:28px}b{font-size:30px}</style>
<div><h1><mark>${title}</mark></h1><p>${line}</p></div><b>${title === 'Brandon Guest' ? '' : 'Brandon Guest, '}bcmyguest.com</b>`;

mkdirSync(OUT, { recursive: true });
const cssFile = readdirSync(new URL('_astro/', DIST)).find((f) => f.endsWith('.css'));
const css = readFileSync(new URL(`_astro/${cssFile}`, DIST), 'utf8').replace(/url\(["']?[^)"']*\/_astro\/([^)"']+)["']?\)/g, (_, f) => {
  return `url(data:font/woff2;base64,${readFileSync(new URL(`_astro/${f}`, DIST)).toString('base64')})`;
});

const slugs = readdirSync(new URL('projects/', DIST));
const pages = [['home', 'Brandon Guest', text(readFileSync(new URL('index.html', DIST), 'utf8'), /<h1>(.*?)<\/h1>/s)]];
for (const slug of slugs) {
  const html = readFileSync(new URL(`projects/${slug}/index.html`, DIST), 'utf8');
  pages.push([slug, slug, text(html, /<p class="lead">(.*?)<\/p>/s)]);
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

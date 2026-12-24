import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { site, pages } from './src/content.mjs';
import { render, lost, privacy } from './src/page.mjs';

const at = (p) => new URL(p, import.meta.url);
const read = (p) => readFileSync(at(p), 'utf8');
const hash = (data) => createHash('sha256').update(data).digest();

rmSync(at('./docs'), { recursive: true, force: true });
for (const d of ['docs/media', 'docs/fonts', 'docs/uk', 'docs/privacy', 'docs/uk/privacy']) mkdirSync(at(`./${d}`), { recursive: true });

const files = {};
for (const [from, ext] of [
  ['media', '.webp'],
  ['art', '.svg'],
]) {
  for (const f of readdirSync(at(`./${from}`)).filter((x) => x.endsWith(ext))) {
    const data = readFileSync(at(`./${from}/${f}`));
    const name = f.replace(ext, `.${hash(data).toString('hex').slice(0, 8)}${ext}`);
    files[`/media/${f}`] = `/media/${name}`;
    writeFileSync(at(`./docs/media/${name}`), data);
  }
}
const v = (p) => {
  if (!files[p]) throw new Error(`Немає файлу ${p}`);
  return files[p];
};
for (const f of readdirSync(at('./fonts'))) cpSync(at(`./fonts/${f}`), at(`./docs/fonts/${f}`));
cpSync(at('./brand'), at('./docs'), { recursive: true });
cpSync(at('./demos'), at('./docs'), { recursive: true });

const css = read('./src/style.css')
  .replace(/\s*\n\s*/g, ' ')
  .trim();
const js = read('./src/app.js').trim();
const csp = `default-src 'none'; img-src 'self'; font-src 'self'; manifest-src 'self'; style-src 'unsafe-inline'; script-src 'sha256-${hash(js).toString('base64')}'; connect-src ${new URL(site.form).origin}; form-action ${new URL(site.form).origin}; frame-src https://www.youtube-nocookie.com; base-uri 'none'`;

for (const p of Object.values(pages)) writeFileSync(at(`./docs${p.path}index.html`), render(p, site, { css, js, csp, v }));
const paths = Object.fromEntries(Object.values(pages).map((p) => [p.lang, p.privacy.path]));
for (const p of Object.values(pages)) writeFileSync(at(`./docs${p.privacy.path}index.html`), privacy(p, site, { css, csp, paths }));
writeFileSync(at('./docs/404.html'), lost(pages.en, site, { css, csp }));
writeFileSync(at('./docs/.nojekyll'), '');
writeFileSync(at('./docs/robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
writeFileSync(
  at('./docs/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${Object.values(
    pages,
  )
    .map(
      (p) =>
        `<url><loc>${site.url}${p.path}</loc>${Object.values(pages)
          .map((o) => `<xhtml:link rel="alternate" hreflang="${o.lang}" href="${site.url}${o.path}"/>`)
          .join('')}</url>`,
    )
    .join('')}</urlset>\n`,
);
writeFileSync(
  at('./docs/site.webmanifest'),
  JSON.stringify({
    name: 'Denys makes',
    short_name: 'Denys',
    start_url: '/',
    display: 'standalone',
    background_color: '#ff5a1f',
    theme_color: '#ff5a1f',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
    ],
  }),
);

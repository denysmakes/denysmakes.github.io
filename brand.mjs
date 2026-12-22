import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { site, pages } from './src/content.mjs';
const require = createRequire(process.env.PLAYWRIGHT || import.meta.url);
const { chromium } = require('playwright');
const at = (p) => new URL(p, import.meta.url);
const b64 = (p, t) => `data:${t};base64,${readFileSync(at(p)).toString('base64')}`;
const art = (n) => b64(`./art/${n}.svg`, 'image/svg+xml');
const big =
  '<circle cx="64" cy="92" r="20"/><circle cx="64" cy="164" r="20"/><path fill-rule="evenodd" d="M112 48h20a80 80 0 0 1 0 160h-20a12 12 0 0 1-12-12V60a12 12 0 0 1 12-12zM140 88v80a40 40 0 0 0 0-80z"/>';
const small =
  '<circle cx="56" cy="92" r="20"/><circle cx="56" cy="164" r="20"/><path fill-rule="evenodd" d="M116 48h16a80 80 0 0 1 0 160h-16a12 12 0 0 1-12-12V60a12 12 0 0 1 12-12zM140 80v96a48 48 0 0 0 0-96z"/>';
const svg = (g, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">${bg}<g fill="#2a0614">${g}</g></svg>`;
const square = '<rect width="256" height="256" fill="#ff5a1f"/>';
mkdirSync(at('./brand'), { recursive: true });
mkdirSync(at('./channels'), { recursive: true });
writeFileSync(at('./brand/icon.svg'), svg(small, '<circle cx="128" cy="128" r="128" fill="#ff5a1f"/>'));

const fonts = ['latin', 'cyrillic']
  .map(
    (f) =>
      `@font-face{font-family:M;font-weight:400 800;src:url(${b64(`./fonts/${f}.woff2`, 'font/woff2')});unicode-range:${f === 'latin' ? 'U+0000-00FF,U+2000-206F' : 'U+0400-045F,U+0490-0491'}}`,
  )
  .join('');
const base = `<style>${fonts}*{margin:0;box-sizing:border-box}body{background:#ff5a1f;color:#2a0614;font-family:M;font-weight:700;letter-spacing:-.03em;overflow:hidden}.eye{border-radius:50%;background:#2a0614}.d{position:relative;background:#2a0614;border-radius:10.71% 71.43% 71.43% 10.71%/7.5% 50% 50% 7.5%}.d img{position:absolute;inset:0;width:100%;height:100%}.row{display:flex}.eyes{display:flex;flex-direction:column}</style>`;
const face = (u, names) =>
  `<div class="row" style="gap:${u * 16}px"><div class="eyes" style="gap:${u * 32}px;padding-top:${u * 24}px"><i class="eye" style="width:${u * 40}px;height:${u * 40}px"></i><i class="eye" style="width:${u * 40}px;height:${u * 40}px"></i></div>${names.map((n) => `<div class="d" style="width:${u * 112}px;height:${u * 160}px"><img src="${art(n)}"></div>`).join('')}</div>`;

const browser = await chromium.launch({ executablePath: process.env.CHROME });
const shot = async (path, width, height, html) => {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(base + html);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: at(path).pathname });
  await page.close();
};
const pic = (g, size) => `<div style="width:${size}px;height:${size}px">${svg(g, square)}</div>`;
await shot('./brand/icon-32.png', 32, 32, pic(small, 32));
await shot('./brand/apple-touch-icon.png', 180, 180, pic(big, 180));
await shot('./brand/icon-192.png', 192, 192, pic(big, 192));
await shot('./brand/icon-512.png', 512, 512, pic(big, 512));
await shot('./brand/avatar.png', 1024, 1024, pic(big, 1024));
for (const p of Object.values(pages)) {
  const [a, b, c] = p.items.games.head;
  await shot(
    `./brand/og-${p.lang}.png`,
    1200,
    630,
    `<div class="row" style="width:1200px;height:630px;padding:0 72px;align-items:center;justify-content:space-between"><h1 style="font-size:92px;line-height:1.06;font-weight:700">${a}<br>${b}<br><span style="color:#fff">${c}</span></h1>${face(2.6, ['games'])}</div>`,
  );
}
await shot(
  './channels/youtube-banner.png',
  2560,
  1440,
  `<div class="row" style="width:2560px;height:1440px;align-items:center;justify-content:center"><div class="row" style="width:1420px;align-items:center;justify-content:space-between"><h1 style="font-size:148px;line-height:1.02;font-weight:700">Denys<br><span style="color:#fff">makes</span></h1>${face(2.1, ['games', 'kopiyka', 'smak'])}</div></div>`,
);
await browser.close();

import { order } from './content.mjs';
import { icon } from './icons.mjs';

const MARK =
  '<circle cx="68" cy="92" r="20"/><circle cx="68" cy="164" r="20"/><path fill-rule="evenodd" d="M116 48h20a80 80 0 0 1 0 160h-20a12 12 0 0 1-12-12V60a12 12 0 0 1 12-12zM144 88v80a40 40 0 0 0 0-80z"/>';
const ENYS =
  'M337 170.4 355.3 193Q346.8 201.7 332.9 206.7Q318.9 211.6 302.8 211.6Q281.9 211.6 266.5 204Q251.1 196.4 242.4 182.7Q233.8 169.1 233.8 151.2Q233.8 133 242.1 119.3Q250.4 105.5 264.6 97.9Q278.8 90.3 296.3 90.3Q313.5 90.3 326.9 97.8Q340.3 105.3 348 118.6Q355.6 131.9 355.6 149.6V150.9H318.9V146.9Q318.9 138.2 316.2 131.9Q313.5 125.7 308.5 122.2Q303.4 118.7 296 118.7Q288.9 118.7 283.4 122.4Q277.9 126.1 274.8 133Q271.7 140 271.7 150.3Q271.7 161.2 275.9 168.5Q280.2 175.8 287.8 179.4Q295.4 182.9 305.2 182.9Q323.3 182.9 337 170.4ZM355.6 161.9H256.4V140H351.8L355.6 149.8Z M488.3 208H450.5V142Q450.5 131.5 445.8 126.3Q441.1 121.2 433 121.2Q427.4 121.2 422.4 124.2Q417.3 127.2 414.2 133.5Q411.1 139.7 411.1 150V208H373.3V93.9H410.9V129.9H406.6Q408.2 113.8 414.4 105.3Q420.7 96.8 429.1 93.5Q437.5 90.3 445.1 90.3Q465 90.3 476.6 102.6Q488.3 114.9 488.3 138.2Z M595.3 93.9H633.1L581.2 216.7Q573.8 234.2 562 242.8Q550.3 251.4 532.6 251.4H515.6V221H529.9Q536.4 221 541 218.3Q545.6 215.6 548 209.3L548.5 208L499.9 93.9H538.6L572.4 186.3H561.2Z M638.9 191.2 657.9 168.4Q665.3 175.8 676.5 180Q687.7 184.3 698 184.3Q706.5 184.3 711.1 181.7Q715.7 179.1 715.7 175.6Q715.7 171.3 711.2 169.4Q706.7 167.5 693.5 165.7Q669.3 162.3 657 154Q644.7 145.6 644.7 130.1Q644.7 118.3 651.4 109.3Q658.2 100.4 669.8 95.3Q681.4 90.3 696.2 90.3Q714.1 90.3 727.9 95.7Q741.6 101 750.8 109.1L731.8 132.1Q724.8 125.7 715.6 121.6Q706.3 117.6 696.4 117.6Q688.8 117.6 684.6 120.2Q680.3 122.7 680.3 126.1Q680.3 129.9 685.1 131.5Q689.9 133 702.5 134.8Q725.5 138.4 738.5 146.9Q751.5 155.4 751.5 172Q751.5 184.1 744.5 193Q737.6 202 725.1 206.8Q712.5 211.6 695.7 211.6Q678.7 211.6 663.6 206Q648.5 200.4 638.9 191.2Z';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SHORT = 'а|б|в|є|з|і|й|о|у|я|до|за|зі|із|на|не|ні|по|та|то|це|що|як|а|an|the|to|of|in|on|or|and|by|with|it|is';
export const type = (s) =>
  esc(s)
    .replace(new RegExp(`(^|[\\s«(])(${SHORT}) (?=\\S)`, 'gi'), '$1$2\u00a0')
    .replace(new RegExp(`(\u00a0)(${SHORT}) (?=\\S)`, 'gi'), '$1$2\u00a0')
    .replace(/(\d) (\d{3})/g, '$1\u00a0$2')
    .replace(/(\d) (?=[а-яa-z])/gi, '$1\u00a0')
    .replace(/ –/g, '\u00a0–')
    .replace(/World at War/g, 'World\u00a0at\u00a0War')
    .replace(/Google (Play|C|К)/g, 'Google\u00a0$1');

export const logo = `<svg viewBox="40 20 720 240" fill="currentColor" aria-hidden="true">${MARK}<path d="${ENYS}"/></svg>`;

const SMILE = `<g transform="translate(208 -48) rotate(90)">${MARK}</g>`;
const face = (cls, box, body) => `<svg class="${cls}" viewBox="${box}" fill="currentColor" aria-hidden="true">${body}</svg>`;
const grin = face('grin', '0 0 160 168', SMILE);

const img = (v, s, { alt = true, eager = false } = {}) => {
  const text = alt ? esc(s.alt || '') : '';
  const load = eager ? 'fetchpriority="high"' : 'loading="lazy"';
  return `<img src="${v(`/media/${s.src}.webp`)}" width="${s.w}" height="${s.h}" alt="${text}" decoding="async" draggable="false" ${load}>`;
};
const art = (v, id) => `<img src="${v(`/media/${id}.svg`)}" width="224" height="320" alt="" loading="lazy">`;

const ext = (href) => (href.startsWith('http') ? ' target="_blank" rel="noopener"' : '');

const action = ([text, href, ico], i) => {
  const body = `<span>${type(text)}</span>${icon(ico || 'out')}`;
  if (!href) return `<button type="button" class="btn main" data-play>${body}</button>`;
  return `<a class="btn ${i ? 'quiet' : 'main'}" href="${esc(href)}"${ico === 'download' ? '' : ext(href)}>${body}</a>`;
};
const actions = (list) => `<div class="actions">${list.map(action).join('')}</div>`;

const arrows = (ui) => `
  <div class="arrows">
    <button type="button" class="round" data-step="-1" aria-label="${esc(ui.prev)}" aria-disabled="true">${icon('prev')}</button>
    <button type="button" class="round" data-step="1" aria-label="${esc(ui.next)}">${icon('next')}</button>
  </div>`;

const picture = (v, ui, s, video) =>
  video
    ? `<button type="button" class="video" data-video="${video}" data-title="${esc(s.alt)}" aria-label="${esc(ui.play)}">
      ${img(v, s, { alt: false })}<span class="disc">${icon('play')}</span>
    </button>`
    : `<button type="button" class="pic" data-zoom aria-label="${esc(`${ui.zoom}: ${s.alt}`)}">${img(v, s, { alt: false })}</button>`;

const slides = (v, ui, name, shots, { captions = true, video = null, cls = '' } = {}) => `
  <div class="slides ${cls}">
    <ul class="track" tabindex="0" aria-label="${esc(`${name}: ${ui.shots.toLowerCase()}`)}">
      ${shots
        .map(
          (s, i) => `
        <li style="--ratio:${s.w / s.h}">
          <figure>${picture(v, ui, s, i ? null : video)}${captions ? `<figcaption>${type(s.alt)}</figcaption>` : ''}</figure>
        </li>`,
        )
        .join('')}
    </ul>
    ${shots.length > 1 ? arrows(ui) : ''}
  </div>`;

const top = (v, id, ui, title) => `
  <header class="top">
    <h2 id="t-${id}">
      ${order.includes(id) && id !== 'idea' ? art(v, id) : face('sm', '48 48 168 160', MARK)}
      <span>${type(title)}</span>
    </h2>
    <button type="button" class="round" data-close aria-label="${esc(ui.close)}">${icon('close')}</button>
  </header>`;

const sheet = (id, cls, html) => `
  <dialog id="${id}" class="sheet ${cls}" aria-labelledby="t-${id}">
    <div class="in">${html}</div>
  </dialog>`;

const gameCard = (v, ui, g) => `
  <article class="card">
    ${slides(v, ui, g.name, g.shots, { captions: false, cls: 'fit' })}
    <div class="body">
      <h3>${type(g.name)}</h3>
      <p>${type(g.text)}</p>
      ${actions(g.actions)}
    </div>
  </article>`;

const gamesSheet = (v, p, x) =>
  sheet(
    'games',
    'games',
    `
  ${top(v, 'games', p.ui, x.title)}
  <div class="lead">
    <p>${type(x.text)}</p>
    ${actions(x.actions).replace('btn main', 'btn quiet')}
  </div>
  <div class="cards">${x.games.map((g) => gameCard(v, p.ui, g)).join('')}</div>`,
  );

const workSheet = (v, p, id, x) =>
  sheet(
    id,
    `work ${id}`,
    `
  ${top(v, id, p.ui, x.title)}
  <div class="text">
    <p>${type(x.text)}</p>
    ${actions(x.actions)}
  </div>
  ${slides(v, p.ui, x.title, x.shots, { video: x.video })}`,
  );

const label = (text) => `placeholder="${esc(text)}" aria-label="${esc(text)}"`;

const ideaForm = (p, f, site) => `
  <form class="form" action="${site.form}" method="post" novalidate
    data-error="${esc(f.error)}" data-sending="${esc(f.sending)}"
    data-mail="${esc(f.badEmail)}" data-short="${esc(f.short)}">
    <input type="hidden" name="form-name" value="contact">
    <input type="hidden" name="app" value="other">
    <input type="hidden" name="language" value="${p.lang}">
    <p class="trap"><label>Website <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
    <div class="pair">
      <div>
        <input class="field" name="name" maxlength="80" autocomplete="name" ${label(f.name)}>
      </div>
      <div>
        <input class="field" name="email" type="email" maxlength="120" autocomplete="email" required aria-describedby="e-email" ${label(f.email)}>
        <p class="err" id="e-email" aria-live="polite"></p>
      </div>
    </div>
    <textarea class="field" name="message" maxlength="6000" required aria-describedby="e-message" ${label(f.message)}></textarea>
    <p class="err" id="e-message" aria-live="polite"></p>
    <div class="end">
      <button class="btn main" type="submit"><span data-label>${type(f.send)}</span>${icon('send')}</button>
      <p>${type(f.note)} <a href="${p.privacy.path}">${p.privacy.link}</a></p>
    </div>
    <p class="err" id="e-form" aria-live="assertive" data-email="${site.email}"></p>
  </form>
  <div class="done" hidden tabindex="-1">
    ${grin}
    <p>${type(f.done)}<br><span class="to" data-done-mail></span></p>
    <button type="button" class="btn quiet" data-again><span>${type(f.again)}</span></button>
  </div>`;

const ideaSheet = (v, p, x, site) =>
  sheet(
    'idea',
    'idea',
    `
  ${top(v, 'idea', p.ui, x.title)}
  <div class="text">
    <p>${type(x.text)}</p>
    <div class="actions"><a class="btn quiet" href="mailto:${site.email}"><span>${site.email}</span>${icon('mail')}</a></div>
  </div>
  ${ideaForm(p, x.form, site)}`,
  );

const linkBtn = (href, ico, text) => `<a class="btn quiet" href="${href}"${ext(href)}>${icon(ico)}<span>${text}</span></a>`;

const aboutSheet = (v, p, site) =>
  sheet(
    'about',
    'about',
    `
  ${top(v, 'about', p.ui, p.about.title)}
  <div class="text">${p.about.text.map((t) => `<p>${type(t)}</p>`).join('')}</div>
  <div class="fig" aria-hidden="true">${grin}</div>
  <div class="links">
    ${linkBtn(site.links.telegram, 'telegram', 'Telegram')}
    ${linkBtn(site.links.youtube, 'youtube', 'YouTube')}
    ${linkBtn(site.links.github, 'github', 'GitHub')}
    ${linkBtn(site.links.nexus, 'games', 'Nexus Mods')}
    ${linkBtn(`mailto:${site.email}`, 'mail', site.email)}
  </div>`,
  );

const giveBtn = (href, text) => `<a class="btn main" href="${href}"${ext(href)}><span>${text}</span>${icon('out')}</a>`;

const supportSheet = (v, p, site) =>
  sheet(
    'support',
    'support',
    `
  ${top(v, 'support', p.ui, p.support.title)}
  <div class="text"><p>${type(p.support.text)}</p></div>
  <div class="fig" aria-hidden="true">${art(v, 'kopiyka')}</div>
  <div class="links">
    ${giveBtn(site.donate.mono, p.support.mono)}
    ${giveBtn(site.donate.privat, p.support.privat)}
  </div>`,
  );

const head = (p, site, { css, csp, title, robots, path = p.path, paths = { en: '/', uk: '/uk/' } }) => `<!doctype html>
<html lang="${p.lang}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${
  robots
    ? '<meta name="robots" content="noindex">'
    : `<link rel="canonical" href="${site.url}${path}">
<link rel="alternate" hreflang="en" href="${site.url}${paths.en}">
<link rel="alternate" hreflang="uk" href="${site.url}${paths.uk}">
<link rel="alternate" hreflang="x-default" href="${site.url}${paths.en}">`
}
<meta property="og:type" content="profile">
<meta property="og:site_name" content="Denys makes">
<meta property="og:title" content="Denys makes">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${site.url}${path}">
<meta property="og:image" content="${site.url}/og-${p.lang}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${p.lang === 'uk' ? 'uk_UA' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ff5a1f">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="icon" href="/icon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fonts/${p.lang === 'uk' ? 'cyrillic' : 'latin'}.woff2" as="font" type="font/woff2" crossorigin>
<style>${css}</style>`;

const about = (p, site) =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    inLanguage: p.lang,
    mainEntity: {
      '@type': 'Person',
      name: 'Denys',
      alternateName: ['denysmakes', 'Stepovyk'],
      url: `${site.url}/`,
      image: `${site.url}/avatar.png`,
      email: site.email,
      description: p.description,
      sameAs: Object.values(site.links),
    },
  });

const langChip = (p, path) =>
  `<a class="chip lang" href="${path}" hreflang="${p.other.lang}" lang="${p.other.lang}" aria-label="${p.other.name} – ${p.other.label}">${p.other.name}</a>`;
const openChip = (id, text) => `<a class="chip" href="#${id}" data-open="${id}">${icon(id)}<span>${text}</span></a>`;
const linkChip = (id, p, site) => `<a class="chip only wide" href="${site.links[id]}" target="_blank" rel="noopener" aria-label="${p.ui[id]}">${icon(id)}</a>`;

const bar = (p, chips) => `
  <header class="bar">
    <a class="logo" href="${p.path}" aria-label="${p.ui.home}">${logo}</a>
    <div class="side">${chips}</div>
  </header>`;

const hidden = (i) => (i ? ' aria-hidden="true"' : '');

const say = (items) => `
  <div class="say">
    <h1>${items.map((x, i) => `<span class="v" data-v="${x.id}"${hidden(i)}>${x.head.map((t) => `<span class="ln">${esc(t)}</span>`).join(' ')}</span>`).join('')}</h1>
    <div class="subs">${items.map((x, i) => `<p data-v="${x.id}"${hidden(i)}>${type(x.sub)}</p>`).join('')}</div>
    <a class="cta" href="#games" data-go>
      <span class="labs">${items.map((x, i) => `<span data-v="${x.id}"${hidden(i)}>${esc(x.go)}</span>`).join('')}</span>
    </a>
  </div>`;

const screen = (v, x, i) => {
  const shot = x.card || x.shots?.[0];
  return shot ? `<span class="scr" data-v="${x.id}">${img(v, shot, { alt: false, eager: !i })}</span>` : '';
};
const object = (v, x) =>
  x.id === 'idea' ? '' : `<img class="obj" data-v="${x.id}" src="${v(`/media/${x.id}.svg`)}" width="224" height="320" alt="" draggable="false">`;

const stage = (v, items) => `
  <div class="stage">
    <div class="face">
      <span class="eyes" aria-hidden="true"><i></i><i></i></span>
      <button type="button" class="dee" data-go aria-label="${esc(items[0].go)}">
        <span class="glass"><span class="hole"></span>${items.map((x, i) => screen(v, x, i)).join('')}</span>
        ${items.map((x) => object(v, x)).join('')}
      </button>
    </div>
  </div>`;

const tabs = (p, items) => `
  <nav class="tabs" aria-label="${p.ui.projects}">
    <span class="pill" aria-hidden="true"></span>
    ${items.map((x, i) => `<button type="button" data-tab="${x.id}" data-go-label="${esc(x.go)}" aria-pressed="${!i}">${icon(x.id)}<span>${type(x.tab)}</span></button>`).join('')}
  </nav>`;

const zoom = (ui) => `
  <dialog class="zoom" aria-label="${ui.shots}">
    <img alt="">
    <button type="button" class="round" data-unzoom aria-label="${ui.close}">${icon('close')}</button>
    <button type="button" class="round" data-turn="-1" aria-label="${ui.prev}">${icon('prev')}</button>
    <button type="button" class="round" data-turn="1" aria-label="${ui.next}">${icon('next')}</button>
  </dialog>`;

const tidy = (html) => html.replace(/\s*\n\s*/g, '\n').replace(/>\n</g, '><');

export function render(p, site, { css, js, csp, v }) {
  const items = order.map((id) => ({ id, ...p.items[id] }));
  const title = `${p.title} – ${p.lang === 'uk' ? 'ігри українською, застосунки, твоя ідея' : 'games in Ukrainian, apps, your idea'}`;
  const chips = [
    openChip('about', p.ui.about),
    openChip('support', p.ui.support),
    ...['telegram', 'youtube', 'github'].map((id) => linkChip(id, p, site)),
    langChip(p, p.other.path),
  ].join('');
  return `${head(p, site, { css, csp, title })}
<script type="application/ld+json">${about(p, site)}</script>
<noscript><style>dialog.sheet{display:block;position:static;height:auto}.root [data-v]:not([data-v=games]),.tabs,.arrows,[data-close]{display:none}</style></noscript>
</head>
<body>
${tidy(`<div class="root" data-pick="games">
  ${bar(p, chips)}
  <main class="hero">${say(items)}${stage(v, items)}</main>
  ${tabs(p, items)}
</div>
${gamesSheet(v, p, p.items.games)}
${['kopiyka', 'smak', 'precedent', 'rozklad'].map((id) => workSheet(v, p, id, p.items[id])).join('')}
${ideaSheet(v, p, p.items.idea, site)}
${aboutSheet(v, p, site)}
${supportSheet(v, p, site)}
${zoom(p.ui)}`)}
<script>${js}</script>
</body>
</html>
`;
}

export function lost(p, site, { css, csp }) {
  return `${head(p, site, { css, csp, title: `${p.lost.title} – Denys makes`, robots: true })}
</head>
<body>
${tidy(`<main class="lost">
  ${face('grin', '0 0 160 168', `<g transform="translate(-48 216) rotate(-90)">${MARK}</g>`)}
  <h1>${p.lost.title}</h1>
  <p lang="uk">Такої сторінки немає</p>
  <div class="actions">
    <a class="btn dark" href="/"><span>${p.lost.go}</span></a>
    <a class="btn dark" href="/uk/" lang="uk"><span>На початок</span></a>
  </div>
</main>`)}
</body>
</html>
`;
}

export function privacy(p, site, { css, csp, paths }) {
  const x = p.privacy;
  const mail = (t) => type(t).replace(site.email, `<a href="mailto:${site.email}">${site.email}</a>`);
  return `${head(p, site, { css, csp, title: `${x.title} – Denys makes`, path: x.path, paths })}
</head>
<body>
${tidy(`<div class="page">
  ${bar(p, langChip(p, paths[p.other.lang]))}
  <main>
    <h1>${x.title}</h1>
    ${x.parts.map(([h, t]) => `<section><h2>${type(h)}</h2><p>${mail(t)}</p></section>`).join('')}
    <p>${type(x.updated)}</p>
    <a class="btn dark" href="${p.path}"><span>${x.back}</span></a>
  </main>
</div>`)}
</body>
</html>
`;
}

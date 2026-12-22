(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = $('.root');
const tabs = $('.tabs');
const pill = $('.pill');
const buttons = $$('[data-tab]');
const ids = buttons.map((b) => b.dataset.tab);
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const store = { get: () => { try { return sessionStorage.getItem('pick'); } catch { return null; } }, set: (v) => { try { sessionStorage.setItem('pick', v); } catch {} } };
let now = 0;

const labels = () => {
  const el = $(`.labs [data-v="${ids[now]}"]`);
  $('.labs').style.setProperty('--lw', `${Math.ceil(el.getBoundingClientRect().width)}px`);
};
const place = () => {
  const b = buttons[now];
  pill.style.width = `${b.offsetWidth}px`;
  pill.style.height = `${b.offsetHeight}px`;
  pill.style.transform = `translate(${b.offsetLeft}px,${b.offsetTop}px)`;
  tabs.classList.add('live');
};
const smile = (on) => {
  root.classList.toggle('smile', on);
  $('.eyes').setAttribute('aria-pressed', on);
};
const warm = () => $$(`#${ids[now]} img[loading]`).forEach((m) => m.removeAttribute('loading'));
const pick = (i, focus) => {
  if (i < 0 || i >= ids.length) return;
  now = i;
  const id = ids[i];
  smile(false);
  root.dataset.pick = id;
  $$('[data-v]', root).forEach((el) => {
    const at = ids.indexOf(el.dataset.v);
    el.classList.toggle('past', at < i);
    el.classList.toggle('next', at > i);
    if (el.closest('.dee')) return;
    if (at === i) el.removeAttribute('aria-hidden');
    else el.setAttribute('aria-hidden', 'true');
  });
  buttons.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  $('.cta').href = `#${id}`;
  $('.dee').setAttribute('aria-label', buttons[i].dataset.goLabel);
  labels();
  place();
  store.set(id);
  if (document.readyState === 'complete') warm();
  if (focus) buttons[i].focus();
};

const quiet = document.referrer.startsWith(location.origin) || calm.matches;
const saved = ids.indexOf(store.get());
const hashId = () => { const id = location.hash.slice(1); return id && $(`dialog[id="${CSS.escape(id)}"]`) ? id : null; };
const start = ids.indexOf(hashId());
root.classList.toggle('first', !quiet);
pick(start >= 0 ? start : saved >= 0 && quiet ? saved : 0);
requestAnimationFrame(() => requestAnimationFrame(() => tabs.classList.add('move')));
if (!quiet) setTimeout(() => root.classList.remove('first'), 1800);

addEventListener('load', () => setTimeout(warm, 400));

const settle = () => { tabs.classList.remove('move'); place(); labels(); requestAnimationFrame(() => tabs.classList.add('move')); };
new ResizeObserver(settle).observe(tabs);
document.fonts?.ready.then(settle);

buttons.forEach((b, i) => b.addEventListener('click', () => pick(i)));
tabs.addEventListener('keydown', (e) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  e.preventDefault();
  pick(now + step, true);
});

const face = $('.face');
let from = null;
let swiped = false;
face.addEventListener('pointerdown', (e) => { from = e.clientX; swiped = false; });
addEventListener('pointerup', (e) => {
  if (from === null) return;
  const d = e.clientX - from;
  from = null;
  if (Math.abs(d) < 40) return;
  swiped = true;
  pick(now + (d < 0 ? 1 : -1));
  setTimeout(() => { swiped = false; }, 60);
});
addEventListener('pointercancel', () => { from = null; });
$('.eyes').addEventListener('click', () => { if (!swiped) smile(!root.classList.contains('smile')); });

const shape = (el) => {
  const r = el.getBoundingClientRect();
  const w = innerWidth;
  const h = innerHeight;
  const box = `inset(${Math.max(0, r.top)}px ${Math.max(0, w - r.right)}px ${Math.max(0, h - r.bottom)}px ${Math.max(0, r.left)}px round `;
  const a = r.width * 0.1071;
  const b = r.width * 0.7143;
  const c = r.height * 0.075;
  const d = r.height * 0.5;
  return el.classList.contains('dee') ? `${box}${a}px ${b}px ${b}px ${a}px / ${c}px ${d}px ${d}px ${c}px)` : `${box}${Math.min(r.height / 2, 36)}px)`;
};
const FULL = 'inset(0px 0px 0px 0px round 0px 0px 0px 0px / 0px 0px 0px 0px)';
const seed = (id) => (ids.includes(id) ? $('.dee') : $(`[data-open="${id}"]`));
let running = null;
const move = (d, clipPath, options, after = () => {}) => {
  const a = d.animate({ clipPath }, { ...options, fill: 'both' });
  running = a;
  a.finished.then(() => { after(); a.cancel(); if (running === a) running = null; }, () => {});
};
const stopVideo = (d) => $$('iframe', d).forEach((f) => f.replaceWith(f.facade));
const show = (id, still) => {
  const d = $(`dialog[id="${id}"]`);
  if (running) {
    running.finish();
    setTimeout(() => { if (hashId() === id) show(id, still); });
    return;
  }
  if (d.open) return;
  d.showModal();
  d.scrollTop = 0;
  document.documentElement.style.overflow = 'hidden';
  $$('.track', d).forEach((t) => t.dispatchEvent(new Event('scroll')));
  if (still || calm.matches) return;
  d.classList.add('show');
  move(d, [shape(seed(id)), FULL], { duration: 560, easing: 'cubic-bezier(.3,.9,.2,1)' });
  setTimeout(() => d.classList.remove('show'), 1100);
};
const hide = (d) => {
  if (!d?.open) return;
  const end = () => { stopVideo(d); d.close(); document.documentElement.style.overflow = ''; };
  running?.finish();
  if (calm.matches) return end();
  move(d, [FULL, shape(seed(d.id))], { duration: 400, easing: 'cubic-bezier(.5,0,.2,1)' }, end);
};
const sync = (still) => {
  const id = hashId();
  const open = $('dialog[open]');
  if (open && open.id !== id) hide(open);
  if (id) {
    if (ids.includes(id)) pick(ids.indexOf(id));
    show(id, still);
  }
};
const go = (id) => { smile(false); history.pushState({ sheet: true }, '', `#${id}`); show(id); };
const back = () => {
  if (history.state?.sheet) history.back();
  else { history.replaceState(null, '', location.pathname); hide($('dialog[open]')); }
};
addEventListener('popstate', () => sync());
$$('[data-go]').forEach((b) => b.addEventListener('click', (e) => {
  e.preventDefault();
  if (swiped) return;
  if (root.classList.contains('smile') && b.classList.contains('dee')) return smile(false);
  go(ids[now]);
}));
$$('[data-open]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); go(b.dataset.open); }));
$$('dialog').forEach((d) => {
  d.addEventListener('cancel', (e) => { e.preventDefault(); back(); });
  $('[data-close]', d).addEventListener('click', back);
});
sync(true);

$$('.slides').forEach((s) => {
  const t = $('.track', s);
  const items = [...t.children];
  const ends = $$('[data-step]', s);
  if (!ends.length) return;
  const step = () => items[1].offsetLeft - items[0].offsetLeft;
  const state = () => {
    ends[0].disabled = t.scrollLeft < 8;
    ends[1].disabled = t.scrollLeft + t.clientWidth > t.scrollWidth - 8;
  };
  t.addEventListener('scroll', state, { passive: true });
  ends.forEach((b) => b.addEventListener('click', () => {
    const dir = Number(b.dataset.step);
    const x = items.map((i) => i.offsetLeft - items[0].offsetLeft);
    const next = dir > 0 ? x.find((v) => v > t.scrollLeft + 8) : x.filter((v) => v < t.scrollLeft - 8).pop();
    t.scrollTo({ left: next ?? t.scrollLeft + dir * step(), behavior: calm.matches ? 'auto' : 'smooth' });
  }));
});

$$('[data-video]').forEach((b) => b.addEventListener('click', () => {
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.video}?autoplay=1&rel=0`;
  f.title = b.dataset.title;
  f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
  f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.facade = b;
  b.replaceWith(f);
}));
$$('[data-play]').forEach((b) => b.addEventListener('click', () => {
  const d = b.closest('dialog');
  const t = $('.track', d);
  t.scrollTo({ left: 0, behavior: calm.matches ? 'auto' : 'smooth' });
  t.scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' });
  $('[data-video]', d)?.click();
}));

const form = $('.form');
const done = $('.done');
const send = $('[type=submit]', form);
const word = $('[data-label]', form);
const idle = word.textContent;
const fail = (name, text) => {
  const f = form.elements[name];
  $(`#e-${name}`).textContent = text;
  if (text) f.setAttribute('aria-invalid', 'true');
  else f.removeAttribute('aria-invalid');
  return text;
};
const check = (name) => {
  const v = form.elements[name].value.trim();
  return name === 'email' ? fail(name, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : form.dataset.mail) : fail(name, v.length >= 5 ? '' : form.dataset.short);
};
['email', 'message'].forEach((n) => form.elements[n].addEventListener('input', (e) => { if (e.target.hasAttribute('aria-invalid')) check(n); }));
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (send.disabled) return;
  const bad = ['email', 'message'].filter(check);
  if (bad.length) return form.elements[bad[0]].focus();
  const out = $('#e-form');
  out.textContent = '';
  send.disabled = true;
  word.textContent = form.dataset.sending;
  try {
    const r = await fetch(form.action, { method: 'POST', body: new URLSearchParams(new FormData(form)) });
    if (!r.ok) throw new Error(r.status);
    $('[data-done-text]').textContent = `${form.dataset.done} ${form.elements.email.value.trim()}`;
    form.reset();
    form.hidden = true;
    done.hidden = false;
    done.focus();
  } catch {
    const a = document.createElement('a');
    a.href = `mailto:${out.dataset.email}`;
    a.textContent = out.dataset.email;
    out.append(`${form.dataset.error} `, a);
  }
  send.disabled = false;
  word.textContent = idle;
});
$('[data-again]').addEventListener('click', () => { done.hidden = true; form.hidden = false; form.elements.message.focus(); });
})();

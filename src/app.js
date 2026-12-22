(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = $('.root');
  const tabs = $('.tabs');
  const pill = $('.pill');
  const buttons = $$('[data-tab]');
  const ids = buttons.map((b) => b.dataset.tab);
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const store = {
    get: () => {
      try {
        return sessionStorage.getItem('pick');
      } catch {
        return null;
      }
    },
    set: (v) => {
      try {
        sessionStorage.setItem('pick', v);
      } catch {}
    },
  };
  let now = 0;

  const even = (v) => Math.ceil(v / 2) * 2;
  const snap = (box) => {
    const list = $$('.chip span, .btn span, .tabs span, .lang', box).filter((el) => !el.matches('.pill') && el.offsetWidth > 1);
    list.forEach((el) => {
      el.style.minWidth = '';
    });
    const wide = list.map((el) => even(el.getBoundingClientRect().width));
    list.forEach((el, i) => {
      el.style.minWidth = `${wide[i]}px`;
    });
  };
  const labels = () => {
    const el = $(`.labs [data-v="${ids[now]}"]`);
    $('.labs').style.setProperty('--lw', `${even(el.getBoundingClientRect().width)}px`);
  };
  const place = () => {
    const b = buttons[now].getBoundingClientRect();
    const t = tabs.getBoundingClientRect();
    pill.style.width = `${b.width}px`;
    pill.style.height = `${b.height}px`;
    pill.style.transform = `translate(${b.left - t.left}px,${b.top - t.top}px)`;
    tabs.classList.add('live');
  };
  const warm = () => $$(`#${ids[now]} img[loading]`).forEach((m) => m.removeAttribute('loading'));
  const pick = (i, focus) => {
    if (i < 0 || i >= ids.length) return;
    now = i;
    const id = ids[i];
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
  const hashId = () => {
    const id = location.hash.slice(1);
    return id && $(`dialog[id="${CSS.escape(id)}"]`) ? id : null;
  };
  const start = ids.indexOf(hashId());
  root.classList.toggle('first', !quiet);
  pick(start >= 0 ? start : saved >= 0 && quiet ? saved : 0);
  requestAnimationFrame(() => requestAnimationFrame(() => tabs.classList.add('move')));
  if (!quiet) setTimeout(() => root.classList.remove('first'), 600);

  addEventListener('load', () => setTimeout(warm, 400));

  const settle = () => {
    tabs.classList.remove('move');
    snap(root);
    $$('dialog.sheet[open]').forEach(snap);
    place();
    labels();
    requestAnimationFrame(() => tabs.classList.add('move'));
  };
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
  face.addEventListener('pointerdown', (e) => {
    from = e.clientX;
    swiped = false;
  });
  addEventListener('pointerup', (e) => {
    if (from === null) return;
    const d = e.clientX - from;
    from = null;
    if (Math.abs(d) < 40) return;
    swiped = true;
    pick(now + (d < 0 ? 1 : -1));
    setTimeout(() => {
      swiped = false;
    }, 60);
  });
  addEventListener('pointercancel', () => {
    from = null;
  });

  const shape = (el) => {
    const r = el.getBoundingClientRect();
    const u = r.width / 112;
    const corners = el.classList.contains('dee') ? [12 * u, 80 * u, 80 * u, 12 * u] : [28, 28, 28, 28];
    const sides = [r.top, innerWidth - r.right, innerHeight - r.bottom, r.left].map((v) => Math.max(0, v));
    return `inset(${sides.join('px ')}px round ${corners.join('px ')}px)`;
  };
  const FULL = 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)';
  const seed = (id) => (ids.includes(id) ? $('.dee') : $(`[data-open="${id}"]`));
  let running = null;
  const move = (d, clipPath, opacity, options, after = () => {}) => {
    const a = d.animate(
      [
        { clipPath: clipPath[0], opacity: opacity[0], offset: 0 },
        { opacity: 1, offset: opacity[2] },
        { clipPath: clipPath[1], opacity: opacity[1], offset: 1 },
      ],
      { ...options, fill: 'both' },
    );
    running = a;
    a.finished.then(
      () => {
        after();
        a.cancel();
        if (running === a) running = null;
      },
      () => {},
    );
  };
  const stopVideo = (d) => $$('iframe', d).forEach((f) => f.replaceWith(f.facade));
  const show = (id, still) => {
    const d = $(`dialog[id="${id}"]`);
    if (running) {
      running.finish();
      setTimeout(() => {
        if (hashId() === id) show(id, still);
      });
      return;
    }
    if (d.open) return;
    d.showModal();
    snap(d);
    d.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
    $$('.track', d).forEach((t) => t.dispatchEvent(new Event('scroll')));
    if (still || calm.matches) return;
    d.classList.add('show');
    move(d, [shape(seed(id)), FULL], [0, 1, 0.12], { duration: 440, easing: 'cubic-bezier(.3,.9,.2,1)' });
    setTimeout(() => d.classList.remove('show'), 600);
  };
  const hide = (d) => {
    if (!d?.open) return;
    const end = () => {
      stopVideo(d);
      d.close();
      $('.in', d)
        .getAnimations()
        .forEach((x) => x.cancel());
      document.documentElement.style.overflow = '';
    };
    running?.finish();
    if (calm.matches) return end();
    $('.in', d).animate({ opacity: [1, 0] }, { duration: 140, fill: 'forwards' });
    move(d, [FULL, shape(seed(d.id))], [1, 0, 0.7], { duration: 400, easing: 'cubic-bezier(.5,0,.2,1)' }, end);
  };
  const sync = (still) => {
    const id = hashId();
    const open = $('dialog.sheet[open]');
    if (open && open.id !== id) hide(open);
    if (id) {
      if (ids.includes(id)) pick(ids.indexOf(id));
      show(id, still);
    }
  };
  const go = (id) => {
    history.pushState({ sheet: true }, '', `#${id}`);
    show(id);
  };
  const back = () => {
    if (history.state?.sheet) history.back();
    else {
      history.replaceState(null, '', location.pathname);
      hide($('dialog.sheet[open]'));
    }
  };
  addEventListener('popstate', () => sync());
  $$('[data-go]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.preventDefault();
      if (swiped) return;
      go(ids[now]);
    }),
  );
  $$('[data-open]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.preventDefault();
      go(b.dataset.open);
    }),
  );
  $$('dialog.sheet').forEach((d) => {
    d.addEventListener('cancel', (e) => {
      e.preventDefault();
      back();
    });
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
      ends[0].setAttribute('aria-disabled', t.scrollLeft < 8);
      ends[1].setAttribute('aria-disabled', t.scrollLeft + t.clientWidth > t.scrollWidth - 8);
    };
    t.addEventListener('scroll', state, { passive: true });
    ends.forEach((b) =>
      b.addEventListener('click', () => {
        if (b.getAttribute('aria-disabled') === 'true') return;
        const dir = Number(b.dataset.step);
        const x = items.map((i) => i.offsetLeft - items[0].offsetLeft);
        const next = dir > 0 ? x.find((v) => v > t.scrollLeft + 8) : x.filter((v) => v < t.scrollLeft - 8).pop();
        t.scrollTo({ left: next ?? t.scrollLeft + dir * step(), behavior: calm.matches ? 'auto' : 'smooth' });
      }),
    );
  });

  const zoom = $('.zoom');
  const big = $('img', zoom);
  let pics = [];
  let seen = 0;
  const still = (m, k) => m.animate(k, { duration: calm.matches ? 0 : 360, easing: 'cubic-bezier(.2,.8,.2,1)' });
  const between = () => {
    const a = $('img', pics[seen]).getBoundingClientRect();
    const z = big.getBoundingClientRect();
    return `translate(${a.x + a.width / 2 - z.x - z.width / 2}px,${a.y + a.height / 2 - z.y - z.height / 2}px) scale(${a.width / z.width})`;
  };
  const frame = () => {
    const m = $('img', pics[seen]);
    const [w, h] = ['width', 'height'].map((k) => Number(m.getAttribute(k)));
    big.style.setProperty('--r', w / h);
    big.style.setProperty('--max', `${w}px`);
    big.src = m.currentSrc || m.src;
    big.alt = pics[seen].closest('figure').querySelector('figcaption')?.textContent || pics[seen].getAttribute('aria-label').split(': ')[1];
    $('[data-turn="-1"]', zoom).setAttribute('aria-disabled', seen === 0);
    $('[data-turn="1"]', zoom).setAttribute('aria-disabled', seen === pics.length - 1);
  };
  const turn = (n) => {
    if (!pics[seen + n]) return;
    seen += n;
    frame();
    pics[seen].closest('.track').scrollTo({ left: pics[seen].closest('li').offsetLeft - pics[seen].closest('.track').children[0].offsetLeft });
    still(big, { opacity: [0, 1] });
  };
  const unzoom = () => {
    if (!zoom.open || zoom.dataset.out) return;
    zoom.dataset.out = '1';
    $$('.round', zoom).forEach((b) => still(b, { opacity: [1, 0] }));
    zoom.animate({ backgroundColor: ['#2a0614', '#2a061400'] }, { duration: calm.matches ? 0 : 300 });
    still(big, { transform: ['none', between()] }).finished.then(() => {
      delete zoom.dataset.out;
      zoom.close();
    });
  };
  $$('[data-zoom]').forEach((b) =>
    b.addEventListener('click', () => {
      pics = $$('[data-zoom]', b.closest('.track'));
      seen = pics.indexOf(b);
      frame();
      zoom.showModal();
      zoom.animate({ backgroundColor: ['#2a061400', '#2a0614'] }, { duration: calm.matches ? 0 : 300 });
      still(big, { transform: [between(), 'none'] });
    }),
  );
  $$('[data-turn]', zoom).forEach((b) => b.addEventListener('click', () => turn(Number(b.dataset.turn))));
  $('[data-unzoom]').addEventListener('click', unzoom);
  big.addEventListener('click', () => {
    if (!swiped) unzoom();
  });
  zoom.addEventListener('cancel', (e) => {
    e.preventDefault();
    unzoom();
  });
  zoom.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') turn(1);
    if (e.key === 'ArrowLeft') turn(-1);
  });
  big.addEventListener('pointerdown', (e) => {
    const x = e.clientX;
    addEventListener(
      'pointerup',
      (u) => {
        if (Math.abs(u.clientX - x) < 40) return;
        swiped = true;
        turn(u.clientX < x ? 1 : -1);
        setTimeout(() => {
          swiped = false;
        }, 60);
      },
      { once: true },
    );
  });

  $$('[data-video]').forEach((b) =>
    b.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.video}?autoplay=1&rel=0`;
      f.title = b.dataset.title;
      f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.facade = b;
      b.replaceWith(f);
    }),
  );
  $$('[data-play]').forEach((b) =>
    b.addEventListener('click', () => {
      const d = b.closest('dialog');
      const t = $('.track', d);
      t.scrollTo({ left: 0, behavior: calm.matches ? 'auto' : 'smooth' });
      t.scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' });
      $('[data-video]', d)?.click();
    }),
  );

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
  ['email', 'message'].forEach((n) =>
    form.elements[n].addEventListener('input', (e) => {
      if (e.target.hasAttribute('aria-invalid')) check(n);
    }),
  );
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
    if (!form.hidden) send.focus();
  });
  $('[data-again]').addEventListener('click', () => {
    done.hidden = true;
    form.hidden = false;
    form.elements.message.focus();
  });
})();

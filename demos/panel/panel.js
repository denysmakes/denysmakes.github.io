const canvas = document.querySelector('#screen');
const picture = canvas.getContext('2d', { alpha: false });
const quiet = new Proxy({}, { get: () => () => 0 });
const source = globalThis.PANEL ?? fetch('panel.wasm').then(reply => reply.arrayBuffer());
const { instance } = await WebAssembly.instantiate(await source, { wasi_snapshot_preview1: quiet });
const panel = instance.exports;
panel._initialize?.();
panel.start();

function point(event, down) {
  const area = canvas.getBoundingClientRect();
  panel.touch((event.clientX - area.left) * canvas.width / area.width, (event.clientY - area.top) * canvas.height / area.height, down);
}

canvas.addEventListener('pointerdown', event => {
  canvas.setPointerCapture(event.pointerId);
  point(event, true);
});
canvas.addEventListener('pointermove', event => point(event, event.buttons > 0));
canvas.addEventListener('pointerup', event => point(event, false));
canvas.addEventListener('pointercancel', event => point(event, false));
canvas.addEventListener('pointerleave', () => panel.touch(-1, -1, false));
canvas.addEventListener('keydown', event => {
  const page = Number(event.key) - 1;
  if (page >= 0 && page < 4) panel.open_page(page);
});

const tap = document.querySelector('.tap');
tap.addEventListener('input', event => {
  const open = event.target.value;
  tap.style.setProperty('--open', `${open}%`);
  tap.querySelector('output').textContent = `${open} %`;
  panel.demand(open / 100);
});

const water = document.querySelector('.water');
water.addEventListener('click', () => {
  const on = water.getAttribute('aria-pressed') !== 'true';
  water.setAttribute('aria-pressed', on);
  water.querySelector('output').textContent = on ? 'On' : 'Off';
  panel.water(on);
});

let last = performance.now();
function frame(now) {
  const passed = Math.min(100, Math.round(now - last));
  last = now;
  if (panel.step(passed)) {
    const pixels = new Uint8ClampedArray(panel.memory.buffer, panel.pixels(), canvas.width * canvas.height * 4);
    picture.putImageData(new ImageData(pixels, canvas.width, canvas.height), 0, 0);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

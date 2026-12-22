import { readFileSync } from 'node:fs';

const set = JSON.parse(readFileSync(new URL('./icons.json', import.meta.url)));
const LINE = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

export const icon = (name) => {
  const i = set[name];
  if (!i) throw new Error(`Немає значка ${name}`);
  return `<svg class="i" viewBox="0 0 24 24" ${i.fill ? 'fill="currentColor"' : LINE} aria-hidden="true">${i.body}</svg>`;
};

import { readFileSync } from 'node:fs';
const S = JSON.parse(readFileSync(new URL('./icons.json', import.meta.url)));
export const icon = (name, cls = '') => {
  const i = S[name];
  if (!i) throw new Error(`Немає значка ${name}`);
  return `<svg class="i${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" ${i.fill ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${i.body}</svg>`;
};

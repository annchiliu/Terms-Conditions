// WCAG contrast check for the theme colors in src/styles.css. Run with: npx tsx scripts/check-contrast.ts
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
const base: Record<string, string> = {};
const themes: Record<string, Record<string, string>> = {};

function parseVars(block: string) {
  const out: Record<string, string> = {};
  for (const m of block.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})/g)) out[m[1]] = m[2];
  return out;
}
const rules = [...css.matchAll(/(\.app(?:\[[^\]]+\])?)\s*\{([^}]*)\}/g)];
for (const [, sel, body] of rules) {
  const v = parseVars(body);
  if (Object.keys(v).length === 0) continue;
  if (sel === '.app') Object.assign(base, v);
  else themes[sel.replace('.app', '')] = v;
}

const lum = (hex: string) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const names = ['', "[data-level='2']", "[data-level='3']", "[data-level='4']", "[data-level='5']", "[data-theme='reveal']"];
let failed = 0;
for (const n of names) {
  const t: Record<string, string> = { ...base, ...themes[n] };
  const checks: [string, string, string, number][] = [
    ['text on surface', t.text, t.surface, 4.5],
    ['muted on surface', t.muted, t.surface, 4.5],
    ['muted on tint', t.muted, t.tint, 4.5],
    ['text on tint', t.text, t.tint, 4.5],
    ['accent on surface (links/status)', t.accent, t.surface, 4.5],
    ['accent on tint', t.accent, t.tint, 4.5],
    ['on-accent on accent (buttons)', t['on-accent'], t.accent, 4.5],
    ['story text on page bg', t.story, t.bg, 4.5],
    ['muted on page bg', t.muted, t.bg, 4.5],
    ['accent vs surface (borders, 3:1)', t.accent, t.surface, 3],
  ];
  for (const [label, fg, bg, min] of checks) {
    const r = ratio(fg, bg);
    const ok = r >= min;
    if (!ok) failed += 1;
    if (!ok) console.log(`FAIL ${n || '[base]'} ${label}: ${r.toFixed(2)} (need ${min})`);
  }
}
console.log(failed === 0 ? 'All contrast checks pass (WCAG AA).' : `${failed} contrast check(s) failed.`);
process.exit(failed ? 1 : 0);

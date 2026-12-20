import fs from 'node:fs';
import { CONTRAST_PAIRS, THEME_TOKENS, contrastRatio } from '../src/lib/contrast.mjs';

const css = fs.readFileSync('src/app/tokens.css', 'utf8');

const blocks = {
  dark: /:root,\s*:root\[data-theme='dark'\]\s*\{([^}]*)\}/,
  light: /:root\[data-theme='light'\]\s*\{([^}]*)\}/,
  system: /:root\[data-theme='system'\]\s*\{([^}]*)\}/,
};

const parse = (re) => {
  const match = css.match(re);
  if (!match) throw new Error(`token block not found: ${re}`);
  return Object.fromEntries(
    [...match[1].matchAll(/--([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)].map((m) => [m[1], m[2].toLowerCase()]),
  );
};

const themes = { dark: parse(blocks.dark), light: parse(blocks.light) };
const system = parse(blocks.system);
const errors = [];

if (JSON.stringify(system) !== JSON.stringify(themes.light)) {
  errors.push('system light block differs from the light theme block');
}

const themeSource = fs.readFileSync('src/lib/theme.ts', 'utf8');
for (const name of Object.keys(themes)) {
  const declared = themeSource.match(new RegExp(`${name}:\\s*'(#[0-9a-fA-F]{6})'`));
  if (!declared || declared[1].toLowerCase() !== themes[name].canvas) {
    errors.push(`${name}: THEME_COLORS in src/lib/theme.ts differs from --canvas in tokens.css`);
  }
}

const cited = [...new Set(CONTRAST_PAIRS.flatMap(([fg, bg]) => [fg, bg]))];

for (const name of Object.keys(themes)) {
  const declared = THEME_TOKENS[name];
  for (const token of cited) {
    if (!declared[token]) errors.push(`${name}: token ${token} cited by a pair is missing from src/lib/contrast.mjs`);
  }
  for (const [token, value] of Object.entries(declared)) {
    if (!themes[name][token]) errors.push(`${name}: --${token} not found in tokens.css`);
    else if (themes[name][token] !== value.toLowerCase()) errors.push(`${name}: --${token} in src/lib/contrast.mjs differs from tokens.css`);
  }
}

if (!errors.length) {
  for (const name of Object.keys(themes)) {
    for (const [fg, bg, min] of CONTRAST_PAIRS) {
      const value = contrastRatio(THEME_TOKENS[name][fg], THEME_TOKENS[name][bg]);
      const status = value >= min ? 'ok  ' : 'FAIL';
      console.log(`${status} ${name.padEnd(5)} ${fg} on ${bg}: ${value.toFixed(2)} (min ${min})`);
      if (value < min) errors.push(`${name}: ${fg} on ${bg} is ${value.toFixed(2)}, needs ${min}`);
    }
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

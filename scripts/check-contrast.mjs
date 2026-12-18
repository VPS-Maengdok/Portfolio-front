import fs from 'node:fs';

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

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const pairs = [
  ['fg', 'canvas', 4.5],
  ['fg', 'surface', 4.5],
  ['fg', 'surface-raised', 4.5],
  ['fg-muted', 'canvas', 4.5],
  ['fg-muted', 'surface', 4.5],
  ['fg-muted', 'surface-raised', 4.5],
  ['accent', 'canvas', 4.5],
  ['accent', 'surface', 4.5],
  ['support', 'canvas', 4.5],
  ['support', 'surface', 4.5],
  ['highlight', 'canvas', 4.5],
  ['highlight', 'surface', 4.5],
  ['on-accent', 'accent', 4.5],
  ['focus', 'canvas', 3],
  ['focus', 'surface', 3],
  ['border-strong', 'canvas', 3],
  ['border-strong', 'surface', 3],
  ['illustration-ink', 'canvas', 3],
  ['illustration-accent', 'canvas', 3],
  ['illustration-ink', 'surface', 3],
  ['illustration-accent', 'surface', 3],
  ['accent', 'surface-raised', 4.5],
  ['support', 'surface-raised', 4.5],
  ['highlight', 'surface-raised', 4.5],
  ['focus', 'surface-raised', 3],
  ['border-strong', 'surface-raised', 3],
];

const required = [...new Set(pairs.flatMap(([fg, bg]) => [fg, bg]))];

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

const contrastSource = fs.readFileSync('src/lib/contrast.ts', 'utf8');
for (const name of Object.keys(themes)) {
  const block = contrastSource.match(new RegExp(`\\s${name}: \\{([^}]*)\\}`));
  if (!block) {
    errors.push(`${name}: THEME_TOKENS block not found in src/lib/contrast.ts`);
    continue;
  }
  const declared = Object.fromEntries(
    [...block[1].matchAll(/'?([a-z-]+)'?:\s*'(#[0-9a-fA-F]{6})'/g)].map((m) => [m[1], m[2].toLowerCase()]),
  );
  for (const [token, value] of Object.entries(declared)) {
    if (themes[name][token] !== value) {
      errors.push(`${name}: --${token} in src/lib/contrast.ts differs from tokens.css`);
    }
  }
}

for (const [name, tokens] of Object.entries(themes)) {
  const missing = required.filter((token) => !tokens[token]);
  for (const token of missing) errors.push(`${name}: token --${token} not found`);
  if (missing.length) continue;
  for (const [fg, bg, min] of pairs) {
    const value = ratio(tokens[fg], tokens[bg]);
    const status = value >= min ? 'ok  ' : 'FAIL';
    console.log(`${status} ${name.padEnd(5)} ${fg} on ${bg}: ${value.toFixed(2)} (min ${min})`);
    if (value < min) errors.push(`${name}: ${fg} on ${bg} is ${value.toFixed(2)}, needs ${min}`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

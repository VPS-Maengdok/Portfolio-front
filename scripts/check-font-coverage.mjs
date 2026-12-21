import fs from 'node:fs';

const css = ['src/app/fonts.css', 'src/app/fonts-ko.css']
  .map((file) => fs.readFileSync(file, 'utf8'))
  .join('\n');

const coverage = (family) => {
  const covered = new Set();
  for (const block of css.split('@font-face').slice(1)) {
    if (!block.includes(`font-family: '${family}'`)) continue;
    const range = block.match(/unicode-range:\s*([^;]*);/);
    if (!range) continue;
    for (const part of range[1].split(',')) {
      const [low, high] = part.trim().replace(/U\+/gi, '').split('-');
      for (let code = parseInt(low, 16); code <= parseInt(high ?? low, 16); code++) covered.add(code);
    }
  }
  return covered;
};

const hangul = /[가-힣]/g;
const serif = coverage('Noto Serif KR');
const sans = coverage('Noto Sans KR');
const errors = [];

const collect = (node, path, out) => {
  for (const [key, value] of Object.entries(node)) {
    if (typeof value === 'object' && value !== null) collect(value, `${path}${key}.`, out);
    else out.push([`${path}${key}`, key, String(value)]);
  }
};

for (const locale of ['fr', 'en', 'ko']) {
  const entries = [];
  collect(JSON.parse(fs.readFileSync(`src/i18n/locales/${locale}.json`, 'utf8')), '', entries);
  for (const [path, key, value] of entries) {
    const font = key === 'glyph' ? sans : serif;
    const family = key === 'glyph' ? 'Noto Sans KR' : 'Noto Serif KR';
    for (const char of value.match(hangul) ?? []) {
      if (!font.has(char.codePointAt(0))) errors.push(`${locale}: ${path} uses ${char}, missing from ${family} faces`);
    }
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log('fonts: every Hangul syllable in the messages is covered by the self-hosted faces');

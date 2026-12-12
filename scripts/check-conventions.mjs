import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const files = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' })
  .split('\0')
  .filter((file) => file && fs.existsSync(file));

const EM_DASH = String.fromCharCode(0x2014);
const EN_DASH = String.fromCharCode(0x2013);
const DASH_EXCLUDED = new Set(['package-lock.json']);
const BINARY = /\.(png|jpe?g|gif|webp|ico|svg|woff2?|ttf|otf|pdf|zip)$/i;

const isCss = (file) => file.endsWith('.css');
const isHashCommentFile = (file) => {
  const base = path.basename(file);
  return (
    /\.(sh|ya?ml)$/.test(base) ||
    /^Dockerfile/.test(base) ||
    /\.Dockerfile$/.test(base) ||
    /^\.env/.test(base) ||
    base === '.gitignore' ||
    base === '.dockerignore'
  );
};

const quotesBalanced = (text) =>
  (text.match(/"/g) || []).length % 2 === 0 && (text.match(/'/g) || []).length % 2 === 0;

const errors = [];
const report = (file, line, message) => errors.push(`${file}:${line}: ${message}`);

for (const file of files) {
  if (BINARY.test(file)) continue;
  const lines = fs.readFileSync(file, 'utf8').split('\n');

  lines.forEach((text, index) => {
    const line = index + 1;
    if (!DASH_EXCLUDED.has(file) && (text.includes(EM_DASH) || text.includes(EN_DASH))) {
      report(file, line, 'em dash or en dash is not allowed');
    }

    if (isCss(file) && text.includes('/*')) {
      report(file, line, 'comments are not allowed in CSS');
    }

    if (isHashCommentFile(file)) {
      const trimmed = text.trim();
      if (trimmed.startsWith('#')) {
        const allowed =
          trimmed.startsWith('#!') ||
          /^# shellcheck disable=SC\d+$/.test(trimmed) ||
          /^# (syntax|escape)=/.test(trimmed);
        if (!allowed) report(file, line, 'comments are not allowed');
        return;
      }
      const match = /\s#(\s.*|)$/.exec(text);
      if (match && quotesBalanced(text.slice(0, match.index))) {
        const pinnedVersion = /\buses:\s+\S+@[0-9a-f]{40}\s+# v?\d[\w.-]*$/.test(text);
        if (!pinnedVersion) report(file, line, 'trailing comments are not allowed');
      }
    }
  });
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('conventions: no forbidden comment or dash found');

import fs from 'node:fs';
import path from 'node:path';

const dir = path.join(process.cwd(), 'src/i18n/locales');
const locales = ['fr', 'en', 'ko'];

const flatten = (value, prefix = '') => {
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => flatten(item, `${prefix}[${index}]`));
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) =>
      flatten(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [prefix];
};

const keys = Object.fromEntries(
  locales.map((locale) => [
    locale,
    new Set(
      flatten(JSON.parse(fs.readFileSync(path.join(dir, `${locale}.json`), 'utf8'))),
    ),
  ]),
);

let failures = 0;
for (const locale of locales) {
  for (const other of locales) {
    if (locale === other) continue;
    for (const key of keys[other]) {
      if (!keys[locale].has(key)) {
        console.error(`i18n: key "${key}" exists in ${other} but is missing in ${locale}`);
        failures += 1;
      }
    }
  }
}

for (const locale of locales) {
  const data = JSON.parse(fs.readFileSync(path.join(dir, `${locale}.json`), 'utf8'));
  const walk = (value, prefix) => {
    if (typeof value === 'string' && value.trim() === '') {
      console.error(`i18n: empty value for "${prefix}" in ${locale}`);
      failures += 1;
    } else if (Array.isArray(value)) {
      value.forEach((item, index) => walk(item, `${prefix}[${index}]`));
    } else if (value && typeof value === 'object') {
      Object.entries(value).forEach(([key, child]) =>
        walk(child, prefix ? `${prefix}.${key}` : key),
      );
    }
  };
  walk(data, '');
}

if (failures > 0) process.exit(1);
console.log('i18n: fr, en and ko have identical key sets');

import fs from 'node:fs';
import path from 'node:path';
import {
  CSP_ORIGINS,
  backendOrigin,
  buildContentSecurityPolicy,
  parseOrigins,
  securityHeaders,
} from '../src/lib/security.mjs';
import { safeHref } from '../src/app/utils/url/safeHref.mjs';

const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};

const allowedInnerHtml = new Map([
  ['src/app/[locale]/layout.tsx', 1],
  ['src/component/ui/creatureSprite/index.tsx', 1],
]);

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });

const sources = walk('src').filter((file) => /\.(tsx?|jsx?|mjs)$/.test(file));
const counts = new Map();

for (const file of sources) {
  const text = fs.readFileSync(file, 'utf8');
  const innerHtml = (text.match(/dangerouslySetInnerHTML/g) || []).length;
  if (innerHtml) counts.set(file, innerHtml);
  const tsx = file.endsWith('.tsx') ? text : '';
  for (const tag of tsx.match(/<(?:a|Link|TextLink)\b[^>]*>/gs) || []) {
    if (/target=(?:"_blank"|\{'_blank'\})/.test(tag)) {
      check(/rel=(?:"[^"]*noopener[^"]*"|\{'[^']*noopener[^']*'\})/.test(tag) && /rel=(?:"[^"]*noreferrer[^"]*"|\{'[^']*noreferrer[^']*'\})/.test(tag), `${file}: target="_blank" without rel="noopener noreferrer"`);
    }
  }
  check(!/\son[A-Z][A-Za-z]*=["']/.test(text), `${file}: inline event handler string`);
  check(!/unsafe-eval|unsafe-inline/.test(text) || file.endsWith('security.mjs'), `${file}: unsafe CSP keyword outside security.mjs`);
}

for (const [file, count] of counts) {
  check(allowedInnerHtml.get(file) === count, `${file}: ${count} dangerouslySetInnerHTML not in the allowlist`);
}
for (const [file, count] of allowedInnerHtml) {
  check(counts.get(file) === count, `${file}: expected ${count} allowlisted dangerouslySetInnerHTML`);
}

const hrefCases = [
  ['https://example.com/a?b=1', 'https://example.com/a?b=1'],
  ['http://example.com', 'http://example.com/'],
  ['  https://example.com  ', 'https://example.com/'],
  ['HTTPS://EXAMPLE.COM', 'https://example.com/'],
  ['javascript:alert(1)', undefined],
  ['JaVaScRiPt:alert(1)', undefined],
  [' javascript:alert(1)', undefined],
  ['data:text/html,x', undefined],
  ['vbscript:x', undefined],
  ['//example.com', undefined],
  ['/relative', undefined],
  ['example.com', undefined],
  ['https://', undefined],
  ['', undefined],
  [null, undefined],
  [undefined, undefined],
  [42, undefined],
];
for (const [input, expected] of hrefCases) {
  check(safeHref(input) === expected, `safeHref(${JSON.stringify(input)}) should be ${expected}`);
}

const nonce = 'TESTNONCE';
const production = buildContentSecurityPolicy({ nonce, isProduction: true });
const development = buildContentSecurityPolicy({ nonce, isProduction: false });
const directive = (policy, name) =>
  (policy.split('; ').find((part) => part.startsWith(`${name} `)) || '').split(' ').slice(1);

check(!/unsafe-eval/.test(production), 'production CSP allows unsafe-eval');
check(directive(production, 'style-src-elem').includes(`'nonce-${nonce}'`), 'production style-src-elem lacks the nonce');
check(directive(production, 'script-src').includes("'strict-dynamic'"), 'production script-src lacks strict-dynamic');
const unsafeInlineIn = (policy) =>
  policy.split('; ').filter((part) => part.includes("'unsafe-inline'")).map((part) => part.split(' ')[0]);
check(unsafeInlineIn(production).join() === 'style-src-attr', `production unsafe-inline outside style-src-attr: ${unsafeInlineIn(production)}`);
check(directive(development, 'script-src').includes("'unsafe-eval'"), 'development script-src lacks unsafe-eval');
check(directive(development, 'style-src-elem').includes("'unsafe-inline'"), 'development style-src-elem lacks unsafe-inline');
check(!directive(development, 'style-src-elem').some((value) => value.startsWith("'nonce-")), 'development style-src-elem keeps a nonce, which disables unsafe-inline');
check(!directive(development, 'script-src').includes("'unsafe-inline'"), 'development script-src allows unsafe-inline');
const productionTokens = new Set(production.split(/[\s;]+/));
const developmentOnly = development.split(/[\s;]+/).filter((token) => token && !productionTokens.has(token) && !token.startsWith("'nonce-"));
const allowedDevelopmentOnly = new Set(["'unsafe-eval'", "'unsafe-inline'"]);
check(developmentOnly.every((token) => allowedDevelopmentOnly.has(token)), `unexpected development-only CSP tokens: ${developmentOnly}`);
const proxySource = fs.readFileSync('src/proxy.ts', 'utf8');
check(/!isProduction\s*&&\s*host/.test(proxySource), 'development socket origins are not guarded by !isProduction');
check(!directive(production, 'script-src').includes("'unsafe-inline'"), 'production script-src allows unsafe-inline');
check(!directive(production, 'style-src-elem').includes("'unsafe-inline'"), 'production style-src-elem allows unsafe-inline');
check(directive(production, 'script-src').includes(`'nonce-${nonce}'`), 'production script-src lacks the nonce');
check(directive(production, 'frame-ancestors').join() === "'none'", 'frame-ancestors is not none');
check(directive(production, 'object-src').join() === "'none'", 'object-src is not none');
check(directive(production, 'base-uri').join() === "'self'", 'base-uri is not self');
check(directive(production, 'default-src').join() === "'self'", 'default-src is not self');
check(production.includes('upgrade-insecure-requests'), 'production CSP lacks upgrade-insecure-requests');
check(!development.includes('upgrade-insecure-requests'), 'development CSP forces https');
const withBackend = (raw, isProduction = true) => buildContentSecurityPolicy({ nonce, isProduction, backend: backendOrigin(raw) });
const hostedBackend = 'https://back.maengdok.fr';
check(directive(withBackend(hostedBackend), 'connect-src').join(',') === "'self'," + hostedBackend, 'connect-src must be self plus the hosted back-end origin only');
check(directive(withBackend(hostedBackend + '/some/path?x=1'), 'connect-src').join(',') === "'self'," + hostedBackend, 'connect-src must keep only the origin of the back-end URL');
check(directive(withBackend('http://127.0.0.1:8000', false), 'connect-src').join(',') === "'self',http://127.0.0.1:8000", 'connect-src lacks the local back-end origin');
check(directive(withBackend('http://127.0.0.1:8000', false), 'img-src').includes('http://127.0.0.1:8000'), 'img-src lacks the local back-end origin');
check(!directive(withBackend(hostedBackend), 'connect-src').includes('http://127.0.0.1:8000'), 'connect-src allows a host outside the configured back-end URL');
for (const invalid of [undefined, '', 'not a url', 'javascript:alert(1)', 'ftp://example.com', '*', 'https://*', 'data:text/html,x']) {
  check(backendOrigin(invalid) === null, 'backendOrigin accepts ' + JSON.stringify(invalid));
  check(directive(withBackend(invalid), 'connect-src').join(',') === "'self'", 'connect-src is not strict without a valid back-end URL');
}
check(backendOrigin('https://user:secret@back.maengdok.fr/x') === hostedBackend, 'backendOrigin keeps credentials or a path');
const connectOf = (raw, isProduction) => directive(withBackend(raw, isProduction), 'connect-src').join(',');
const imgOf = (raw, isProduction) => directive(withBackend(raw, isProduction), 'img-src').join(',');
check(connectOf('http://back.example.com', true) === "'self'", 'production connect-src accepts an http back-end origin');
check(connectOf('http://127.0.0.1:8000', true) === "'self'", 'production connect-src accepts a local http back-end origin');
check(!imgOf('http://127.0.0.1:8000', true).includes('127.0.0.1'), 'production img-src accepts an http back-end origin');
check(connectOf('https://back.maengdok.fr', true) === "'self',https://back.maengdok.fr", 'production connect-src rejects the https back-end origin');
check(imgOf('https://back.maengdok.fr', true) === "'self',data:,blob:,https://back.maengdok.fr", 'production img-src rejects the https back-end origin');
check(connectOf('http://localhost:8000', false) === "'self',http://localhost:8000", 'development connect-src rejects localhost');
check(connectOf('http://[::1]:8000', false) === "'self',http://[::1]:8000", 'development connect-src rejects an IPv6 loopback');
check(connectOf('http://[::1]:8000', true) === "'self'", 'production connect-src accepts an http IPv6 origin');
check(connectOf('https://[2001:db8::1]', true) === "'self',https://[2001:db8::1]", 'production connect-src rejects an https IPv6 origin');
for (const hostile of ['https://back.maengdok.fr;script-src *', 'https://a.example.com, https://b.example.com', 'https://back .example.com', "https://back.example.com'", 'https://back.example.com"', 'https://back.example.com;']) {
  check(backendOrigin(hostile) === null, 'backendOrigin accepts ' + JSON.stringify(hostile));
  check(connectOf(hostile, false) === "'self'", 'connect-src accepts ' + JSON.stringify(hostile));
}
const baselineImg = ["'self'", 'data:', 'blob:'];
const configuredImg = [...baselineImg, ...CSP_ORIGINS.img];
const imgSources = (policy) => directive(policy, 'img-src');
check(CSP_ORIGINS.img.every((origin) => origin.startsWith('https://')), `default img origins must be https: ${CSP_ORIGINS.img}`);
check(imgSources(production).join() === configuredImg.join(), `img-src differs from the configuration: ${imgSources(production)}`);
check(!imgSources(production).some((value) => value.startsWith('http:') || value.includes('*')), 'production img-src has http: or a wildcard');
const withImgEnv = buildContentSecurityPolicy({ nonce, isProduction: true, extraImg: parseOrigins('https://cdn.example.com, http://localhost:8000, *, https://*, https://*.example.com, javascript:x') });
check(imgSources(withImgEnv).join() === [...configuredImg, 'https://cdn.example.com'].join(), `production img-src from the variable is wrong: ${imgSources(withImgEnv)}`);
const devImgEnv = buildContentSecurityPolicy({ nonce, isProduction: false, extraImg: parseOrigins('http://localhost:8000, https://*, https://*.example.com') });
check(imgSources(devImgEnv).join() === [...configuredImg, 'http://localhost:8000'].join(), `development img-src from the variable is wrong: ${imgSources(devImgEnv)}`);
check(!imgSources(withImgEnv).some((value) => value.includes('*')), 'production img-src keeps a wildcard from the variable');
check(!imgSources(devImgEnv).some((value) => value.includes('*')), 'development img-src keeps a wildcard from the variable');
check(imgSources(buildContentSecurityPolicy({ nonce, isProduction: true, extraImg: [] })).join() === configuredImg.join(), 'img-src changes without the variable');
check(!/umami/.test(JSON.stringify(CSP_ORIGINS)), 'analytics origin must not be allowed yet');
check(!/\*/.test(production.replace(/'strict-dynamic'/g, '')), 'CSP contains a wildcard');
check(parseOrigins('http://localhost:8000, javascript:alert(1), ws://x;y').join() === 'http://localhost:8000', 'parseOrigins accepts an invalid origin');

const names = (list) => list.map((header) => header.key.toLowerCase());
for (const key of ['x-content-type-options', 'referrer-policy', 'permissions-policy', 'x-frame-options']) {
  check(names(securityHeaders(false)).includes(key), `missing header ${key}`);
}
check(!names(securityHeaders(false)).includes('strict-transport-security'), 'HSTS sent outside production');
check(names(securityHeaders(true)).includes('strict-transport-security'), 'HSTS missing in production');

const proxy = fs.readFileSync('src/proxy.ts', 'utf8');
check(proxy.includes('Content-Security-Policy') && proxy.includes('x-nonce'), 'proxy does not set the CSP and the nonce');

const urlIndex = process.argv.indexOf('--url');
if (urlIndex !== -1) {
  const base = process.argv[urlIndex + 1];
  for (const locale of ['fr', 'en', 'ko']) {
    const response = await fetch(`${base}/${locale}`, { signal: AbortSignal.timeout(90000) });
    const html = await response.text();
    const csp = response.headers.get('content-security-policy') || '';
    const live = (csp.match(/'nonce-([^']+)'/) || [])[1];
    check(response.status === 200, `${locale}: status ${response.status}`);
    check(Boolean(live), `${locale}: no nonce in the CSP header`);
    check(response.headers.get('x-content-type-options') === 'nosniff', `${locale}: nosniff missing`);
    check(Boolean(response.headers.get('referrer-policy')), `${locale}: referrer-policy missing`);
    check(Boolean(response.headers.get('permissions-policy')), `${locale}: permissions-policy missing`);
    const scripts = [...html.matchAll(/<script\b[^>]*>/g)].map((match) => match[0]);
    const unsafe = scripts.filter((tag) => !tag.includes(`nonce="${live}"`) && !tag.includes('application/ld+json'));
    check(unsafe.length === 0, `${locale}: ${unsafe.length} script without the request nonce`);
    const styles = [...html.matchAll(/<style\b[^>]*>/g)].map((match) => match[0]);
    check(styles.every((tag) => tag.includes(`nonce="${live}"`)), `${locale}: style element without the request nonce`);
    check(!/\son[a-z]+=["']/.test(html), `${locale}: inline event handler in the HTML`);
  }
}

if (errors.length) {
  console.error(errors.map((message) => `- ${message}`).join('\n'));
  process.exit(1);
}
console.log('security checks passed');

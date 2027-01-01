import fs from 'node:fs';
import { MAX_DEBUG_MESSAGE_LENGTH, debugMessageOf } from '../src/lib/apiLog.mjs';

const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};

const envelope = { request: { msg: 'x'.repeat(1000), key: 'error.internal' } };
check(debugMessageOf(envelope, false) === undefined, 'API error message is exposed outside development');
check(debugMessageOf(envelope, true)?.length === MAX_DEBUG_MESSAGE_LENGTH, 'API error message is not truncated in development');
check(debugMessageOf({ request: { msg: 'boom' } }, true) === 'boom', 'API error message is lost in development');
check(debugMessageOf({ request: {} }, true) === undefined, 'a missing message must stay undefined');
check(debugMessageOf(null, true) === undefined, 'a null envelope must stay undefined');
check(debugMessageOf({ request: { msg: 42 } }, true) === undefined, 'a non-string message must be ignored');

const apiClient = fs.readFileSync('src/service/apiClient.ts', 'utf8');
check(
  /debugMessageOf\(envelope, process\.env\.NODE_ENV === 'development'\)/.test(apiClient),
  'apiClient does not gate the API message on NODE_ENV development',
);
const detailedFailures = [...apiClient.matchAll(/new ApiFailure\(\s*'(http|envelope)'[\s\S]*?\}\);/g)];
check(detailedFailures.length >= 2, 'apiClient must build both http and envelope failures');
check(
  detailedFailures.every((match) => match[0].includes('detailOf(')),
  'apiClient must read the message for both http and envelope failures',
);
check(/message: failure\.detail/.test(apiClient), 'logFailure does not write the message field');
check(/typeof window !== 'undefined'/.test(apiClient), 'logFailure must detect the browser');
check(/inBrowser\s*&&\s*\(failure\.kind === 'network' \|\| failure\.kind === 'timeout'\)\s*\? 'warn'\s*: level/.test(apiClient), 'logFailure must downgrade network and timeout failures to warnings only in the browser and keep the requested level otherwise');

const apiErrorSource = fs.readFileSync('src/lib/apiError.ts', 'utf8');
const messageKeys = new Set(
  [...(apiErrorSource.match(/ApiErrorMessageKey =([^;]+);/)?.[1] ?? '').matchAll(/'([A-Za-z]+)'/g)].map((match) => match[1]),
);
check(messageKeys.size >= 10, 'API error message keys could not be read from apiError.ts');
for (const locale of ['fr', 'en', 'ko']) {
  const messages = JSON.parse(fs.readFileSync(`src/i18n/locales/${locale}.json`, 'utf8'));
  for (const key of messageKeys) {
    check(
      typeof messages.apiErrors?.[key] === 'string' && messages.apiErrors[key] !== '',
      `apiErrors.${key} is missing in ${locale}.json`,
    );
  }
}
for (const file of ['serverApi', 'browserApi']) {
  check(
    !/\bmsg\b/.test(fs.readFileSync(`src/service/${file}.ts`, 'utf8')),
    `${file} must not read request.msg`,
  );
}

if (errors.length) {
  console.error(errors.map((message) => `- ${message}`).join('\n'));
  process.exit(1);
}
console.log('api log checks passed');

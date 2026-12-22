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

const serverApi = fs.readFileSync('src/service/serverApi.ts', 'utf8');
check(
  /debugMessageOf\(envelope, process\.env\.NODE_ENV === 'development'\)/.test(serverApi),
  'serverApi does not gate the API message on NODE_ENV development',
);
check(
  (serverApi.match(/detail: detailOf\(/g) || []).length === 2,
  'serverApi must read the message for both http and envelope failures',
);
check(/message: failure\.detail/.test(serverApi), 'logFailure does not write the message field');

if (errors.length) {
  console.error(errors.map((message) => `- ${message}`).join('\n'));
  process.exit(1);
}
console.log('api log checks passed');

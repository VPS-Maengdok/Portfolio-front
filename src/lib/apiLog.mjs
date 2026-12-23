export const MAX_DEBUG_MESSAGE_LENGTH = 300;

export function debugMessageOf(envelope, isDevelopment) {
  if (!isDevelopment) return undefined;
  const msg = envelope?.request?.msg;
  if (typeof msg !== 'string' || msg === '') return undefined;
  return msg.slice(0, MAX_DEBUG_MESSAGE_LENGTH);
}

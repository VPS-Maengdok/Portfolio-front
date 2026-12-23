export const MAX_DEBUG_MESSAGE_LENGTH: number;
export function debugMessageOf(
  envelope: { request?: { msg?: unknown } } | null | undefined,
  isDevelopment: boolean,
): string | undefined;

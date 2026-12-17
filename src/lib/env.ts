export function getBackendUrl(): string {
  const raw =
    process.env.BACKEND_INTERNAL_URL || process.env.NEXT_PUBLIC_BACK_END_URL;

  if (!raw) {
    throw new Error(
      'Missing environment variable: set BACKEND_INTERNAL_URL (or NEXT_PUBLIC_BACK_END_URL as a fallback).',
    );
  }

  try {
    const url = new URL(raw);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      throw new Error('unsupported protocol');
    }
  } catch {
    throw new Error(
      `Invalid back-end URL "${raw}": expected an absolute http(s) URL.`,
    );
  }

  return raw;
}

export function isStyleguideEnabled(): boolean {
  return process.env.STYLEGUIDE_ENABLED === 'true';
}

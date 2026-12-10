// Runs once when the Next.js server starts: fail fast on a bad configuration.
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { getBackendUrl } = await import('./lib/env');
    getBackendUrl();
  }
}

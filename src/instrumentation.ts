export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { getBackendUrl } = await import('./lib/env');
    getBackendUrl();
  }
}

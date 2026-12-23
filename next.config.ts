import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';
import createNextIntlPlugin from 'next-intl/plugin';
import { securityHeaders } from './src/lib/security.mjs';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

export default function config(phase: string): NextConfig {
  const isProduction = phase !== PHASE_DEVELOPMENT_SERVER;

  return withNextIntl({
    output: 'standalone',
    poweredByHeader: false,
    async headers() {
      return [
        {
          source: '/:path*',
          headers: securityHeaders(isProduction),
        },
      ];
    },
  });
}

import { NextRequest } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import {
  backendOrigin,
  buildContentSecurityPolicy,
  parseOrigins,
} from './lib/security.mjs';

const intlMiddleware = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const nonce = btoa(crypto.randomUUID());
  const isProduction = process.env.NODE_ENV === 'production';
  const host = request.headers.get('host');
  const devSocketOrigins =
    !isProduction && host ? [`ws://${host}`, `wss://${host}`] : [];
  const policy = buildContentSecurityPolicy({
    nonce,
    isProduction,
    backend: backendOrigin(process.env.NEXT_PUBLIC_BACK_END_URL),
    extraImg: parseOrigins(process.env.CSP_IMG_ORIGINS),
    extraConnect: [
      ...parseOrigins(process.env.CSP_CONNECT_ORIGINS),
      ...parseOrigins(devSocketOrigins.join(',')),
    ],
  });

  const headers = new Headers(request.headers);
  headers.set('x-nonce', nonce);
  headers.set('Content-Security-Policy', policy);

  const response = intlMiddleware(new NextRequest(request, { headers }));
  response.headers.set('Content-Security-Policy', policy);
  return response;
}

export const config = {
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
};

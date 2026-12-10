import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// Next 16 name for the former "middleware": detects the language
// (cookie, then Accept-Language, then default) and redirects to /<locale>/...
export default createMiddleware(routing);

export const config = {
  // Everything except API, Next internals and files with an extension
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
};

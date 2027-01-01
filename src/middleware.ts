import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';
 
export default createMiddleware(routing);
 
export const config = {
  // Every page, with or without a locale, but not Next.js internals or files (which contain a dot)
  matcher: ['/((?!_next|_vercel|.*/opengraph-image|.*\\..*).*)'],
};

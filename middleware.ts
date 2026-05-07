import createMiddleware from 'next-intl/middleware';
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'hi'],
  defaultLocale: 'en'
});

export default createMiddleware(routing);

export const config = {
  // exclude _next assets, static files, admin routes, and api routes
  matcher: ['/((?!_next|.*\\...*|admin|api).*)']
};

import { defineMiddleware } from 'astro:middleware';
import { isTerminalClient, TUI } from './lib/tui';

// `curl shov.in` should return the portfolio, not a wall of HTML tags.
// Browsers are untouched and fall straight through to the normal render.
export const onRequest = defineMiddleware(async (context, next) => {
  if (context.url.pathname === '/') {
    const ua = context.request.headers.get('user-agent');
    if (isTerminalClient(ua)) {
      return new Response(TUI, {
        status: 200,
        headers: {
          'content-type': 'text/plain; charset=utf-8',
          // safe to cache hard: the content only changes when the site is rebuilt
          'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
        },
      });
    }
  }

  const response = await next();

  // public/_headers covers static files only; this covers the SSR routes.
  if (import.meta.env.PROD) {
    response.headers.set('strict-transport-security', 'max-age=31536000');
  }

  // With output:'server' every page is a function. These pages are static in
  // practice, so let the CDN serve them and keep the function for cache misses.
  //
  // must-revalidate matters: without it, `max-age=0` plus stale-while-revalidate
  // lets the BROWSER reuse a day-old page, so visitors keep seeing the previous
  // deploy. The shared cache still gets s-maxage and the stale window; only the
  // browser is required to check back. And never in dev, where a cached page
  // silently hides the edit you just made.
  if (
    import.meta.env.PROD &&
    context.request.method === 'GET' &&
    response.headers.get('content-type')?.includes('text/html')
  ) {
    response.headers.set(
      'cache-control',
      'public, max-age=0, must-revalidate, s-maxage=3600, stale-while-revalidate=86400',
    );
  }

  return response;
});

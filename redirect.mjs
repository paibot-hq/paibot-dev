import paths from './redirect-paths.json' with { type: 'json' };

const appOrigin = 'https://paibot.app';
const pages = new Set(paths);
const sections = new Set(['guides', 'saved', 'about']);
const categories = new Set(['frontend', 'backend', 'infra', 'practice', 'cs', 'ai']);

export function destination(pathname) {
  if (pathname === '/') return '/articles';
  if (pathname === '/sitemap-index.xml' || /^\/sitemap-\d+\.xml$/.test(pathname)) return '/sitemap.xml';
  if (['/robots.txt', '/ads.txt', '/icon.svg'].includes(pathname) || pages.has(pathname)) return pathname;
  const match = /^\/(ja|en)(?:\/(.*?))?\/?$/.exec(pathname);
  if (!match) return null;
  const [, locale, path = ''] = match;
  if (!path) return `/${locale}/articles/`;
  if (path === 'tools') return `/${locale}/tools`;
  if (path === 'search.json') return `/${locale}/articles/search.json`;
  if (sections.has(path) || (path.startsWith('category/') && categories.has(path.slice(9)))) {
    return `/${locale}/articles/${path}/`;
  }
  const canonical = `/${locale}/${path}/`;
  return pages.has(canonical) ? canonical : null;
}

export default {
  fetch(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    const { pathname, search } = new URL(request.url);
    const path = destination(pathname);
    return path
      ? Response.redirect(`${appOrigin}${path}${search}`, 301)
      : new Response(request.method === 'HEAD' ? null : 'Not found', { status: 404 });
  },
};

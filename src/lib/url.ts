/**
 * URL helpers that respect the `base` option, so the same code works on
 * https://frantiseklachman.com/ (base "/") and on the github.io preview
 * (base "/lachaman-morph-web").
 *
 * Pass paths without a leading slash: href('') -> home, href('en/') -> English home,
 * href('favicon.svg') -> a file in /public.
 */
export function href(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.replace(/^\/+/, '');
  return `${base}/${clean}`;
}

/** Full URL including the site origin, for canonical links, hreflang and the sitemap. */
export function absolute(path = ''): string {
  return new URL(href(path), import.meta.env.SITE).toString();
}

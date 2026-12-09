import type { APIRoute } from 'astro';
import { absolute } from '../lib/url';

export const GET: APIRoute = () => {
  const noindex = import.meta.env.PUBLIC_NOINDEX !== 'false';

  const body = noindex
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${absolute('sitemap.xml')}\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

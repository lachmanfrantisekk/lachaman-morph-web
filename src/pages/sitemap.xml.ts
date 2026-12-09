import type { APIRoute } from 'astro';
import { absolute } from '../lib/url';
import { homePath } from '../i18n/ui';
import { projects, projectPath } from '../data/projects';

export const GET: APIRoute = () => {
  // Each entry is one page with its Czech and English address.
  const pages = [
    { cs: homePath('cs'), en: homePath('en') },
    ...projects.map((project) => ({
      cs: projectPath('cs', project),
      en: projectPath('en', project),
    })),
  ];

  const urls = pages.flatMap((page) =>
    [page.cs, page.en].map(
      (path) =>
        `  <url>\n` +
        `    <loc>${absolute(path)}</loc>\n` +
        `    <xhtml:link rel="alternate" hreflang="cs" href="${absolute(page.cs)}" />\n` +
        `    <xhtml:link rel="alternate" hreflang="en" href="${absolute(page.en)}" />\n` +
        `  </url>`,
    ),
  );

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    `${urls.join('\n')}\n` +
    `</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

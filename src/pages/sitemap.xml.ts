// Builds /sitemap.xml so search engines find every page, and know which
// Icelandic and English pages belong together. Add new pages to the list.
import { SITE_URL } from '../lib/schema';

const pages = [
  { is: '/', en: '/en/', priority: '1.0' },
  { is: '/menu/', en: '/en/menu/', priority: '0.9' },
  { is: '/jol/', en: '/en/christmas/', priority: '0.8' },
  { is: '/brunch/', en: '/en/brunch/', priority: '0.7' },
  { is: '/hatidarsedill/', en: '/en/holidays/', priority: '0.8' },
];

export function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = pages
    .flatMap((p) =>
      (['is', 'en'] as const).map((lang) => `  <url>
    <loc>${SITE_URL}${p[lang]}</loc>
    <lastmod>${today}</lastmod>
    <priority>${lang === 'is' ? p.priority : (Number(p.priority) - 0.1).toFixed(1)}</priority>
    <xhtml:link rel="alternate" hreflang="is" href="${SITE_URL}${p.is}" />
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${p.en}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${p.is}" />
  </url>`),
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

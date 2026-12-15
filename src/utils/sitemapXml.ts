// Serialización XML de los sitemaps (Guía IT de sitemaps v1.1). Las URLs y
// fechas salen de @constants/sitemapRoutes.ts; aquí solo se arma el XML.
import type { APIRoute } from 'astro';
import { getSiteConfig } from '@/utils/config.jsx';
import { SITEMAPS, type SitemapEntry, type SitemapType } from '@/constants/sitemapRoutes.ts';

/** Escapa los 5 caracteres reservados de XML. */
export function escapeXml(value: string): string {
   return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]!);
}

function lastmodTag(lastmod?: string): string {
   return lastmod ? `\n    <lastmod>${escapeXml(lastmod)}</lastmod>` : '';
}

export function renderUrlset(base: string, entries: SitemapEntry[]): string {
   const urls = entries
      .map(({ path, lastmod }) => `\n  <url>\n    <loc>${escapeXml(base + path)}</loc>${lastmodTag(lastmod)}\n  </url>`)
      .join('');
   return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}\n</urlset>\n`;
}

export function renderIndex(items: Array<{ loc: string; lastmod?: string }>): string {
   const sitemaps = items
      .map(({ loc, lastmod }) => `\n  <sitemap>\n    <loc>${escapeXml(loc)}</loc>${lastmodTag(lastmod)}\n  </sitemap>`)
      .join('');
   return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitemaps}\n</sitemapindex>\n`;
}

export function xmlResponse(xml: string): Response {
   return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

/**
 * Handler GET de un sitemap secundario (/sitemap-<tipo>.xml). Cada archivo
 * src/pages/sitemap-<tipo>.xml.ts es una línea que llama a esto: Astro no
 * resuelve una ruta dinámica "sitemap-[type].xml", por eso son cuatro.
 * Solo <loc> y <lastmod> (sin priority ni changefreq). SSR: el dominio sale
 * del request, igual que el índice.
 */
export function sitemapHandler(type: SitemapType): APIRoute {
   return ({ request }) => {
      const base = getSiteConfig(request).siteUrl.replace(/\/$/, '');
      return xmlResponse(renderUrlset(base, SITEMAPS[type]));
   };
}

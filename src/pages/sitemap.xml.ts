import type { APIRoute } from 'astro';
import { getSiteConfig } from '@/utils/config.jsx';
import { SITEMAP_TYPES, sitemapLastmod } from '@/constants/sitemapRoutes.ts';
import { renderIndex, xmlResponse } from '@/utils/sitemapXml.ts';

// Índice principal (Guía IT de sitemaps v1.1): conserva la ruta /sitemap.xml
// (la que robots.txt y Search Console ya conocen) y solo referencia los
// cuatro sitemaps secundarios -- ninguna página HTML, ningún índice anidado.
// El lastmod de cada uno es el más reciente de sus URLs; se omite si
// ninguna tiene fecha fiable. SSR: el dominio sale del request (stage lista
// URLs de stage).
export const GET: APIRoute = ({ request }) => {
   const base = getSiteConfig(request).siteUrl.replace(/\/$/, '');
   return xmlResponse(renderIndex(SITEMAP_TYPES.map((type) => ({ loc: `${base}/sitemap-${type}.xml`, lastmod: sitemapLastmod(type) }))));
};

import { sitemapHandler } from '@/utils/sitemapXml.ts';

// Sitemap secundario "categories" (Guía IT de sitemaps v1.1). Las URLs salen de
// @constants/sitemapRoutes.ts; el XML, de @utils/sitemapXml.ts.
export const GET = sitemapHandler('categories');

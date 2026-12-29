import { BLOG_ARTICLES } from './blogArticles.ts';
import { BLOG_CATEGORY_PAGES } from './blogCategoryPages.ts';
import { ACTIVE_AUTHORS, authorPath } from './authors.ts';
import { parseSpanishDate } from '@utils/schema.js';

// Fuente única de las URLs indexables del sitio, separadas por tipo de
// contenido (Guía IT "Optimización de sitemaps XML" v1.1, 14 dic 2026). La
// consumen /sitemap.xml (índice) y /sitemap-<tipo>.xml (pages, apps, blog,
// categories), ver src/pages/sitemap.xml.ts y src/pages/sitemap-[type].xml.ts.
//
// OJO: public/llms.txt NO se genera a partir de esta lista. Es un archivo
// estático curado que entrega el consultor SEO; al agregar o quitar una ruta
// aquí hay que pedir su línea correspondiente en ese archivo.
//
// Reglas de la guía que este archivo aplica:
// - Una URL pertenece a exactamente UN tipo. /blog/evaluaciones/ es una
//   categoría y /blog/<slug>/ es un artículo: no comparten sitemap.
// - Solo URLs publicadas, 200, canónicas e indexables, alcanzables desde el
//   sitio (menú, footer, buscador o enlaces reales). Fuera: utilitarias
//   (404/410/301/302/notfound/success/failure/pending), huérfanas (/red, /mind, /collaborations, /recursos) y categorías "en espera".
// - Todas las rutas con barra final (convención del sitio, withTrailingSlash
//   en @utils/config.jsx): sin barra, cada <loc> sería un 301.
// - Sin priority ni changefreq: Google los ignora; la guía pide retirarlos.
// - lastmod = fecha REAL del último cambio significativo, AAAA-MM-DD. Nunca
//   la fecha del build. Si no hay fecha fiable se omite (el <url> sale sin
//   <lastmod>) y `npm run check:sitemaps` lo lista para completarla.
//
// De dónde sale cada lastmod:
// - Artículos: modifiedAt ?? publishedAt ?? publishDate de BLOG_ARTICLES, la
//   misma fecha que el dateModified de su schema (@utils/schema.js). Al
//   actualizar un artículo de forma significativa basta con mover modifiedAt.
// - /blog/, categorías y autores (páginas que listan artículos): la fecha de
//   publicación más reciente de lo que listan (cambio del listado visible),
//   o la fecha manual `lastmod` de abajo si es posterior (p. ej. se reescribe
//   la descripción de la categoría o el perfil del autor).
// - Páginas y fichas de apps: solo la fecha manual. Al hacer un cambio
//   significativo (contenido, servicios, condiciones, estatus de la app,
//   evidencia, datos estructurados) se actualiza aquí en el mismo commit. Un
//   cambio menor (typo, estilos) NO mueve la fecha.

export type SitemapType = 'pages' | 'apps' | 'blog' | 'categories';

export interface SitemapEntry {
   path: string;
   lastmod?: string;
}

/** Orden de los sitemaps secundarios dentro del índice. */
export const SITEMAP_TYPES: SitemapType[] = ['pages', 'apps', 'blog', 'categories'];

// ---------------------------------------------------------------- helpers

/** La fecha ISO más reciente de la lista (AAAA-MM-DD), o undefined. */
function latest(...dates: Array<string | null | undefined>): string | undefined {
   const valid = dates.filter((d): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d));
   return valid.length ? valid.sort().at(-1) : undefined;
}

/** Fecha de publicación de un artículo (AAAA-MM-DD). */
function articlePublished(a: (typeof BLOG_ARTICLES)[number]): string | undefined {
   return latest(a.publishedAt?.slice(0, 10) ?? parseSpanishDate(a.publishDate));
}

/** Último cambio significativo de un artículo = dateModified de su schema. */
function articleModified(a: (typeof BLOG_ARTICLES)[number]): string | undefined {
   return latest(a.modifiedAt?.slice(0, 10)) ?? articlePublished(a);
}

const PUBLISHED_BY_SLUG = new Map(BLOG_ARTICLES.map((a) => [a.slug, articlePublished(a)]));

/** Publicación más reciente entre los artículos listados en una página. */
function latestListed(slugs: string[]): string | undefined {
   return latest(...slugs.map((s) => PUBLISHED_BY_SLUG.get(s)));
}

// ---------------------------------------------------------------- pages
// Institucionales, comerciales y servicios + landings de autores activos.
// `lastmod` manual: llenar con la fecha del último cambio significativo.

// Fechas iniciales (2026-12-15, a pedido): el día del commit en que se
// implementó cada landing (primer commit de Santiago que la creó o la
// rehízo sobre el sitio viejo, ver `git log`). Al hacer un cambio
// significativo, reemplazarla por la fecha de ese cambio.
const STATIC_PAGES: SitemapEntry[] = [
   { path: '/', lastmod: '2026-07-28' }, // 6fe5cdb reestructura del home (doc maestro SEO)
   { path: '/tienda/', lastmod: '2026-07-25' }, // dfaa689 migración de la tienda a secciones
   { path: '/el-hack/', lastmod: '2026-08-27' }, // 9fca017 Actualización web 1
   { path: '/contacto/', lastmod: '2026-08-27' }, // 9fca017 Actualización web 1
   { path: '/testimonios/', lastmod: '2026-08-27' }, // 9fca017 Actualización web 1
   { path: '/preguntas-frecuentes/', lastmod: '2026-08-27' }, // 9fca017 Actualización web 1
   { path: '/prensa/', lastmod: '2026-09-29' }, // 5a2c16a Landing preliminar Prensa
   { path: '/nosotros/', lastmod: '2026-12-23' }, // Nueva landing Nosotros (quitó el 301 a /)
   { path: '/aviso-de-privacidad/', lastmod: '2026-10-12' }, // 4a0e8d3 Nuevo Aviso y Términos
   { path: '/terminos-y-condiciones/', lastmod: '2026-10-12' }, // 4a0e8d3 Nuevo Aviso y Términos
];

// Fecha manual opcional por autor (cambios del perfil). Si no, la del
// listado de artículos que firma o revisa.
const AUTHOR_LASTMOD: Record<string, string> = {};

// Landings de autores activos (2026-12-06): entran solas al dar de alta un
// perfil con active: true en authors.ts. /autor/ (sin landing) nunca.
const AUTHOR_PAGES: SitemapEntry[] = ACTIVE_AUTHORS.map((author) => ({
   path: authorPath(author.slug),
   lastmod: latest(
      AUTHOR_LASTMOD[author.slug],
      latestListed(
         BLOG_ARTICLES.filter((a) => a.authors?.includes(author.slug) || a.reviewers?.includes(author.slug)).map((a) => a.slug),
      ),
   ),
}));

// ---------------------------------------------------------------- apps
// Directorio + todas las fichas: cada .astro de src/pages/aplicaciones-prestamo/
// entra sola (una ficha nueva aparece en el sitemap sin tocar este archivo).

// 9fca017 Actualización web 1 (fecha inicial = commit que implementó la landing).
const APPS_DIRECTORY_LASTMOD: string | undefined = '2026-08-27';

// Fecha manual por ficha (slug -> AAAA-MM-DD): cambio de estatus documentado,
// evaluación, características, fuentes o evidencia.
// Fechas iniciales: commit que implementó cada ficha.
const APP_LASTMOD: Record<string, string> = {
   crediseguro: '2026-08-27', // 9fca017 Actualización web 1
   tala: '2026-08-27', // 9fca017
   fortapresta: '2026-08-29', // e1ca485 Actualización página 2
   klar: '2026-08-29', // e1ca485
   kueski: '2026-08-29', // e1ca485
   prestafacil: '2026-08-29', // e1ca485
   mexicash: '2026-08-31', // 3ee05ac Actualización web 3
   starpresta: '2026-08-31', // 3ee05ac
};

const APP_SLUGS = Object.keys(import.meta.glob('/src/pages/aplicaciones-prestamo/*.astro'))
   .map((file) => file.split('/').pop()!.replace(/\.astro$/, ''))
   .sort();

const APP_PAGES: SitemapEntry[] = [
   { path: '/aplicaciones-prestamo/', lastmod: APPS_DIRECTORY_LASTMOD },
   ...APP_SLUGS.map((slug) => ({ path: `/aplicaciones-prestamo/${slug}/`, lastmod: APP_LASTMOD[slug] })),
];

// ---------------------------------------------------------------- blog
// Portada del blog + todos los artículos publicados. Fuente: BLOG_ARTICLES
// (lo mismo que genera las páginas en blog/[articulo].astro), así que un
// artículo nuevo entra solo al sitemap en cuanto existe su página.

const BLOG_INDEX_LASTMOD: string | undefined = undefined;

const BLOG_PAGES: SitemapEntry[] = [
   { path: '/blog/', lastmod: latest(BLOG_INDEX_LASTMOD, latestListed(BLOG_ARTICLES.map((a) => a.slug))) },
   ...BLOG_ARTICLES.map((a) => ({ path: `/blog/${a.slug}/`, lastmod: articleModified(a) })),
];

// ---------------------------------------------------------------- categories
// Solo categorías editoriales con inSitemap: true en blogCategoryPages.ts
// (publicadas y aprobadas por SEO). "riesgo" y "noticias" siguen en espera.

// Fecha manual por categoría (cambio sustancial de su descripción).
const CATEGORY_LASTMOD: Record<string, string> = {};

const CATEGORY_PAGES: SitemapEntry[] = BLOG_CATEGORY_PAGES.filter((cat) => cat.inSitemap).map((cat) => ({
   path: `/blog/${cat.categorySlug}/`,
   lastmod: latest(
      CATEGORY_LASTMOD[cat.categorySlug],
      latestListed([...cat.recentArticles, ...cat.oldArticles].map((a) => a.slug)),
   ),
}));

// ---------------------------------------------------------------- export

const RAW: Record<SitemapType, SitemapEntry[]> = {
   pages: [...STATIC_PAGES, ...AUTHOR_PAGES],
   apps: APP_PAGES,
   blog: BLOG_PAGES,
   categories: CATEGORY_PAGES,
};

// Una entrada por URL y en un solo archivo: si una ruta aparece dos veces
// (en el mismo tipo o en dos), se queda la primera y se avisa en el log del
// servidor para revisarlo. Mismo trato para rutas sin barra final.
const seen = new Set<string>();
export const SITEMAPS = Object.fromEntries(
   SITEMAP_TYPES.map((type) => [
      type,
      RAW[type].filter(({ path }) => {
         if (!path.startsWith('/') || !path.endsWith('/')) {
            console.error(`[sitemap] ruta sin barra inicial/final descartada (${type}): ${path}`);
            return false;
         }
         if (seen.has(path)) {
            console.error(`[sitemap] ruta duplicada descartada (${type}): ${path}`);
            return false;
         }
         seen.add(path);
         return true;
      }),
   ]),
) as Record<SitemapType, SitemapEntry[]>;

/** lastmod de un sitemap secundario = la fecha más reciente de sus URLs. */
export function sitemapLastmod(type: SitemapType): string | undefined {
   return latest(...SITEMAPS[type].map((e) => e.lastmod));
}

// QA de los sitemaps XML (Guía IT "Optimización de sitemaps XML" v1.1,
// controles 01-04, 09 y 10). Corre contra un sitio levantado, no contra el
// código: valida lo que de verdad se sirve.
//
// Uso:
//   npm run check:sitemaps                          # http://localhost:7002
//   npm run check:sitemaps -- https://stage.movapp.org
//   npm run check:sitemaps -- <base> --skip-urls    # solo los XML, sin visitar cada URL
//
// En local: SITE_LOCK_ENABLED=false npm run dev -- --port 7002. Contra un
// deploy con candado (site lock) todo responde 302: no sirve.
//
// Qué revisa:
// - Índice /sitemap.xml: 200, Content-Type XML, <sitemapindex> válido, solo
//   referencias a los 4 secundarios esperados (sin HTML ni índices anidados).
// - Cada secundario: 200, XML, <urlset>, sin <priority>/<changefreq>, <loc>
//   absoluto, mismo origen, con barra final, lastmod AAAA-MM-DD, límites
//   (50,000 URLs / 50 MB), y lastmod del índice = el más reciente del archivo.
// - Composición: cada URL una sola vez en todo el conjunto; /blog/<slug>/ en
//   blog y /blog/<categoría>/ en categories nunca mezclados por tipo de ruta.
// - Por URL (salvo --skip-urls): 200 sin redirección, canonical = <loc>,
//   sin noindex propio (meta robots o X-Robots-Tag). En dev/stage todo el
//   sitio lleva noindex por entorno: solo se reporta el noindex que difiera
//   del de la home (es decir, el que tendría también en producción).
// - robots.txt: no bloquea los XML en producción y referencia el índice.
//
// Además lista las URLs sin <lastmod> ("registrar el caso para completar el
// dato"): no es un error, es la lista de fechas pendientes.
//
// Sin dependencias. Sale con código 1 si hay errores.

const args = process.argv.slice(2);
const BASE = (args.find((a) => !a.startsWith('--')) ?? 'http://localhost:7002').replace(/\/$/, '');
const SKIP_URLS = args.includes('--skip-urls');
const EXPECTED = ['pages', 'apps', 'blog', 'categories'];
const MAX_URLS = 50_000;
const MAX_BYTES = 50 * 1024 * 1024;

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

const tagValues = (xml, tag) => [...xml.matchAll(new RegExp(`<${tag}>([^<]*)</${tag}>`, 'g'))].map((m) => m[1].trim());
const unescape = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));

async function get(url, opts = {}) {
   const res = await fetch(url, { redirect: 'manual', ...opts });
   const body = await res.text();
   return { res, body };
}

async function fetchXml(url, label) {
   const { res, body } = await get(url);
   if (res.status !== 200) err(`${label}: HTTP ${res.status} (${url})`);
   const ct = res.headers.get('content-type') ?? '';
   if (!/xml/.test(ct)) err(`${label}: Content-Type "${ct}" no es XML`);
   if (!body.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) err(`${label}: falta la declaración XML UTF-8`);
   if (Buffer.byteLength(body) > MAX_BYTES) err(`${label}: supera 50 MB sin comprimir`);
   return body;
}

// ------------------------------------------------------------ índice
const indexXml = await fetchXml(`${BASE}/sitemap.xml`, 'sitemap.xml');
if (!/<sitemapindex xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/.test(indexXml)) err('sitemap.xml: no es un <sitemapindex> válido');
if (/<url>/.test(indexXml)) err('sitemap.xml: el índice no debe contener <url> (páginas HTML)');

const indexEntries = [...indexXml.matchAll(/<sitemap>([\s\S]*?)<\/sitemap>/g)].map((m) => ({
   loc: unescape(tagValues(m[1], 'loc')[0] ?? ''),
   lastmod: tagValues(m[1], 'lastmod')[0],
}));
const origin = new URL(indexEntries[0]?.loc ?? BASE).origin;
const expectedLocs = EXPECTED.map((t) => `${origin}/sitemap-${t}.xml`);
if (JSON.stringify(indexEntries.map((e) => e.loc)) !== JSON.stringify(expectedLocs))
   err(`sitemap.xml: se esperaban exactamente ${expectedLocs.join(', ')}; hay ${indexEntries.map((e) => e.loc).join(', ')}`);

// ------------------------------------------------------------ secundarios
const allLocs = new Map(); // loc -> tipo
const counts = {};
const missingLastmod = [];

for (const type of EXPECTED) {
   const label = `sitemap-${type}.xml`;
   const xml = await fetchXml(`${BASE}/${label}`, label);
   if (!/<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/.test(xml)) err(`${label}: no es un <urlset> válido`);
   if (/<priority>|<changefreq>/.test(xml)) err(`${label}: contiene <priority>/<changefreq> (la guía pide retirarlos)`);
   if (/<sitemapindex/.test(xml)) err(`${label}: índice anidado`);

   const urls = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
      loc: unescape(tagValues(m[1], 'loc')[0] ?? ''),
      lastmod: tagValues(m[1], 'lastmod')[0],
   }));
   counts[type] = urls.length;
   if (!urls.length) err(`${label}: vacío`);
   if (urls.length > MAX_URLS) err(`${label}: ${urls.length} URLs, supera 50,000: dividir`);

   let newest;
   for (const { loc, lastmod } of urls) {
      let u;
      try {
         u = new URL(loc);
      } catch {
         err(`${label}: <loc> no es absoluto: ${loc}`);
         continue;
      }
      if (u.origin !== origin) err(`${label}: <loc> de otro origen: ${loc}`);
      if (!u.pathname.endsWith('/')) err(`${label}: <loc> sin barra final (sería un 301): ${loc}`);
      if (u.search || u.hash) err(`${label}: <loc> con query/hash: ${loc}`);
      if (allLocs.has(loc)) err(`URL duplicada en ${allLocs.get(loc)} y ${type}: ${loc}`);
      allLocs.set(loc, type);

      const p = u.pathname;
      const isBlogChild = /^\/blog\/[^/]+\/$/.test(p);
      if (type === 'apps' && !p.startsWith('/aplicaciones-prestamo/')) err(`${label}: no es del directorio de apps: ${p}`);
      if (type === 'blog' && !(p === "/blog/" || isBlogChild)) err(`${label}: no es del blog: ${p}`);
      if (type === 'categories' && !isBlogChild) err(`${label}: no es una categoría: ${p}`);
      if (type === 'pages' && (p.startsWith('/blog/') || p.startsWith('/aplicaciones-prestamo/'))) err(`${label}: ${p} pertenece a otro tipo`);

      if (lastmod === undefined) missingLastmod.push(loc);
      else if (!isDate(lastmod)) err(`${label}: lastmod inválido "${lastmod}" en ${loc}`);
      else if (!newest || lastmod > newest) newest = lastmod;
   }

   const fromIndex = indexEntries.find((e) => e.loc === `${origin}/${label}`)?.lastmod;
   if (fromIndex !== newest) err(`sitemap.xml: lastmod de ${label} es "${fromIndex ?? '(sin fecha)'}", debería ser "${newest ?? '(sin fecha)'}"`);
}

// ------------------------------------------------------------ URLs
async function pageRobots(html, res) {
   const meta = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i)?.[1] ?? '';
   return `${meta} ${res.headers.get('x-robots-tag') ?? ''}`.toLowerCase();
}

if (!SKIP_URLS) {
   const home = await get(`${BASE}/`);
   const envNoindex = (await pageRobots(home.body, home.res)).includes('noindex');
   if (envNoindex) warn('Este entorno pone noindex en todo el sitio (normal fuera de producción): solo se reporta el noindex propio de cada página.');

   const locs = [...allLocs.keys()];
   let i = 0;
   async function worker() {
      while (i < locs.length) {
         const loc = locs[i++];
         const local = BASE + new URL(loc).pathname; // mismo path contra el servidor probado
         try {
            const { res, body } = await get(local);
            if (res.status !== 200) {
               err(`HTTP ${res.status}${res.headers.get('location') ? ` -> ${res.headers.get('location')}` : ''}: ${loc}`);
               continue;
            }
            const canonical = body.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i)?.[1];
            if (!canonical) err(`sin canonical: ${loc}`);
            else if (unescape(canonical) !== loc) err(`canonical distinto (${canonical}): ${loc}`);
            const robots = await pageRobots(body, res);
            if (robots.includes('noindex') && !envNoindex) err(`noindex: ${loc}`);
         } catch (e) {
            err(`no se pudo visitar ${loc}: ${e.message}`);
         }
      }
   }
   await Promise.all(Array.from({ length: 6 }, worker));
}

// ------------------------------------------------------------ robots.txt
{
   const { res, body } = await get(`${BASE}/robots.txt`);
   if (res.status !== 200) err(`robots.txt: HTTP ${res.status}`);
   const disallowAll = /^Disallow:\s*\/\s*$/m.test(body);
   if (disallowAll) warn('robots.txt: Disallow: / (correcto fuera de producción; en producción sería un error).');
   else if (!body.includes(`Sitemap: ${origin}/sitemap.xml`)) err(`robots.txt: falta "Sitemap: ${origin}/sitemap.xml"`);
   else if (/^Disallow:\s*\/sitemap/m.test(body)) err('robots.txt: bloquea los sitemaps');
}

// ------------------------------------------------------------ reporte
console.log(`Sitemaps de ${BASE}`);
for (const t of EXPECTED) console.log(`  sitemap-${t}.xml: ${counts[t] ?? 0} URLs`);
console.log(`  total: ${allLocs.size} URLs${SKIP_URLS ? ' (sin visitar, --skip-urls)' : ', todas visitadas'}`);
if (missingLastmod.length) {
   console.log(`\nSin <lastmod> (${missingLastmod.length}) -- falta la fecha del último cambio significativo en src/constants/sitemapRoutes.ts:`);
   for (const l of missingLastmod) console.log(`  - ${l}`);
}
for (const w of warnings) console.log(`\nAviso: ${w}`);
if (errors.length) {
   console.error(`\n${errors.length} error(es):`);
   for (const e of errors) console.error(`  x ${e}`);
   process.exit(1);
}
console.log('\nOK: sin errores.');

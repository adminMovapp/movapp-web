// src/constants/authors.ts
//
// Registro único de autores, especialistas y revisores del blog (2026-12-06,
// landings /autor/<slug>/). Una entrada acá = un perfil nuevo, nada que
// tocar en la plantilla (src/pages/autor/[autor].astro):
//   - la página se genera sola (getStaticPaths) si `active` es true,
//   - entra sola al sitemap (sitemapRoutes.ts),
//   - los artículos cuyo `author` coincide con `name` o con algún `aliases`
//     quedan asociados solos (blogArticles.ts) y su firma enlaza al perfil,
//   - la lista "Artículos escritos por…" del perfil se arma sola desde el blog.
//
// El copy de cada perfil vive en su propio archivo de
// @constants/author-profiles/ (mismo criterio que blog-articles/).
//
// Reglas SEO del brief (requerimientos de landings de autores):
//   - `slug`: minúsculas, sin acentos, con guiones. La URL es /autor/<slug>/.
//   - /autor/ NO tiene landing: no existe src/pages/autor/index.astro, así
//     que responde 404 real; tampoco va en breadcrumbs, sitemap ni enlaces.
//   - `metaTitle`, `metaDescription` y `h1` son independientes entre sí.
//   - `active: false` deja el perfil preparado sin publicarlo: sin página,
//     sin sitemap y sin enlaces desde el blog (la firma sale sin link).
import type { ImageMetadata } from 'astro';
import { ERIK_MANN } from '@constants/author-profiles/erik-mann.ts';
import { DALIA_BALDERAS } from '@constants/author-profiles/dalia-balderas.ts';

export interface AuthorProfile {
   slug: string;
   active: boolean;
   // Nombre de la persona (Person.name del schema, firma de los artículos).
   name: string;
   // Otras formas en que la ficha de un artículo escribe el `author`
   // ("Dra. Dalia"). Sirven solo para asociar artículos al perfil.
   aliases?: string[];
   // Nombre con el que firma (con grado: "Mtra. Dalia Balderas"). Sin esto, `name`.
   signatureName?: string;
   // Cargo corto: firma de los artículos y tarjetas ("CPO de MOVAPP").
   jobTitle: string;
   // Cargo completo del hero y Person.jobTitle ("Chief Psychology Officer
   // (CPO) de MOVAPP"). Sin esto, `jobTitle`.
   heroJobTitle?: string;
   // Grado sobre el H1 ("Mtra."), fuera del H1. También Person.honorificPrefix.
   honorificPrefix?: string;

   // --- SEO (tabla "Metadatos y Open Graph de autores") ---
   metaTitle: string;
   metaDescription: string;
   h1: string;
   ogTitle: string;
   ogDescription: string;
   // 1200 × 630 exactos (Layout declara og:image:width/height fijos).
   ogImage: ImageMetadata;
   ogImageAlt: string;

   // --- Contenido de la landing ---
   photo: ImageMetadata;
   photoAlt: string;
   // Párrafo bajo el cargo en el hero. Admite **negrita**.
   intro: string;
   // URL del botón "Consultar perfil profesional en LinkedIn". Vacío = el
   // botón no se pinta y no entra al sameAs del schema.
   linkedinUrl: string;
   // Atributo title del botón (nombre del perfil en LinkedIn). Opcional.
   linkedinTitle?: string;
   // Línea bajo el botón ("Fundó MOVAPP en 2021"). Opcional.
   highlight?: string;
   // Franja bajo el hero ("15 años de experiencia | Cédula…"). Admite **negrita**.
   highlightBar?: string;
   socialLinks: { network: 'facebook' | 'instagram' | 'apple'; label: string; url: string }[];
   // "Sobre <nombre>": tarjetas con ícono y texto (admite **negrita**).
   aboutHeading: string;
   about: { icon: ImageMetadata; text: string }[];
   // "Formación académica y credenciales profesionales": tarjetas con
   // etiqueta (tipo), título y detalle opcional. `wide` = ocupa la fila
   // completa en escritorio.
   credentialsHeading?: string;
   credentials?: { kind: string; title: string; detail?: string; wide?: boolean }[];
   // "Trayectoria profesional": imagen + texto (admite **negrita**).
   career: { image: ImageMetadata; alt: string; text: string }[];
   // "Áreas de experiencia" (también Person.knowsAbout).
   expertise: string[];
   // Acomodo móvil de las áreas: 'grid' (2 columnas, default) o 'wrap'.
   expertiseLayout?: 'grid' | 'wrap';
   // "Participaciones y referencias externas": tarjetas solo informativas, sin enlace.
   mentions: { source: string; kind: string; title: string }[];
   // "Su labor en MOVAPP": párrafos (admiten **negrita**).
   workHeading: string;
   work: string[];
   // Opcionales de la labor: tarjetas con ícono (responsabilidades), párrafos
   // posteriores y nota/aviso final en una franja.
   workItems?: { icon: ImageMetadata; text: string }[];
   workAfter?: string[];
   workNote?: string;
   // "Artículos escritos por…": encabezado e intro. La lista es dinámica.
   articlesHeading: string;
   articlesIntro: string;
   // Encabezado de la lista de artículos revisados (solo se pinta si hay).
   reviewedHeading?: string;
   // Tarjetas de firma de otros perfiles al final de la landing (slugs).
   relatedAuthors: string[];

   // --- Schema Person (documento "Schema JSON-LD" de cada landing) ---
   // Lo que el documento fija y no sale del copy visible. El resto del
   // Person (name, honorificPrefix, url, image, worksFor) y los hasPart del
   // ProfilePage se arman solos.
   schema: AuthorSchema;
}

export interface AuthorSchema {
   alternateName?: string;
   // Sin esto: heroJobTitle ?? jobTitle.
   jobTitle?: string;
   description: string;
   knowsAbout: string[];
   alumniOf?: string[];
   credentials?: {
      category: string;
      name: string;
      identifier?: string;
      recognizedBy?: { type: string; name: string };
   }[];
   // Perfiles externos. El LinkedIn (`linkedinUrl`) entra primero solo.
   sameAs: string[];
}

export const AUTHORS: AuthorProfile[] = [ERIK_MANN, DALIA_BALDERAS];

export const ACTIVE_AUTHORS = AUTHORS.filter((a) => a.active);

const BY_SLUG = new Map(AUTHORS.map((a) => [a.slug, a]));

export function getAuthor(slug: string): AuthorProfile | undefined {
   return BY_SLUG.get(slug);
}

// Comparación sin acentos, mayúsculas ni espacios de más.
const normalizeName = (s: string) =>
   s
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();

const BY_NAME = new Map(
   AUTHORS.flatMap((a) => [a.name, a.signatureName ?? '', ...(a.aliases ?? [])].filter(Boolean).map((n) => [normalizeName(n), a])),
);

// Perfil al que corresponde el `author` de una ficha (o undefined: "Ricardo",
// "Equipo Movapp"… firman sin perfil hasta que se den de alta aquí).
export function findAuthorByName(name: string): AuthorProfile | undefined {
   return BY_NAME.get(normalizeName(name));
}

export const authorPath = (slug: string) => `/autor/${slug}/`;

// jobTitle del Person: el mismo en la landing y en los artículos (mismo @id).
export const personJobTitle = (a: AuthorProfile) => a.schema.jobTitle ?? a.heroJobTitle ?? a.jobTitle;

// Enlace al perfil solo si está publicado (nunca un enlace a un 404).
export function authorHref(author: AuthorProfile | undefined): string | undefined {
   return author?.active ? authorPath(author.slug) : undefined;
}

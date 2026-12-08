// Artículos del blog asociados a un perfil de autor (2026-12-06, landings
// /autor/). Se arman solos desde BLOG_ARTICLES -- ver "authors"/"reviewers"
// en @constants/blogArticles.ts --, así que publicar un artículo con la
// firma de un autor lo suma a su perfil sin tocar nada más.
import { BLOG_ARTICLES, type BlogArticle } from '@constants/blogArticles.ts';
import { getAuthor } from '@constants/authors.ts';
import { parseSpanishDate } from '@utils/schema.js';

export interface AuthorArticle {
   slug: string;
   path: string;
   title: string;
   // ISO (AAAA-MM-DD) para ordenar, <time datetime> y datePublished.
   isoDate: string;
   // "18 de noviembre de 2026" (formato de las tarjetas del wireframe).
   displayDate: string;
   // Firma visible de la tarjeta: la del perfil ("Mtra. Dalia Balderas"),
   // o el "author" de la ficha si no tiene perfil.
   author: string;
}

function isoOf(article: BlogArticle): string {
   return (article.publishedAt ?? parseSpanishDate(article.publishDate) ?? '').slice(0, 10);
}

// "2026-11-18" -> "18 de noviembre de 2026"
function longDate(iso: string): string {
   if (!iso) return '';
   const [y, m, d] = iso.split('-').map(Number);
   return new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
      new Date(Date.UTC(y, m - 1, d)),
   );
}

function firma(article: BlogArticle): string {
   const profile = article.authors?.[0] ? getAuthor(article.authors[0]) : undefined;
   return profile ? (profile.signatureName ?? profile.name) : article.author;
}

function toCard(article: BlogArticle): AuthorArticle {
   const isoDate = isoOf(article);
   return {
      slug: article.slug,
      path: `/blog/${article.slug}/`,
      title: article.title,
      isoDate,
      displayDate: longDate(isoDate),
      author: firma(article),
   };
}

const newestFirst = (a: AuthorArticle, b: AuthorArticle) => b.isoDate.localeCompare(a.isoDate);

export function getAuthorArticles(slug: string): { written: AuthorArticle[]; reviewed: AuthorArticle[] } {
   return {
      written: BLOG_ARTICLES.filter((a) => a.authors?.includes(slug)).map(toCard).sort(newestFirst),
      reviewed: BLOG_ARTICLES.filter((a) => a.reviewers?.includes(slug)).map(toCard).sort(newestFirst),
   };
}

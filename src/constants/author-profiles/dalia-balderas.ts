// Perfil de la Mtra. Dalia Balderas -- /autor/dalia-balderas/ (2026-12-06).
// Metadatos: tabla "MOVAPP · Metadatos y Open Graph de autores" (PDF).
// Firma ("Mtra. Dalia Balderas · CPO de MOVAPP"): tarjeta del wireframe de
// Erik Mann.
//
// ⚠ active: false hasta recibir el copy de su landing: sin página, sin
// sitemap y sin enlaces. Ya sirve para asociarle sus artículos (las fichas
// la firman "Dra. Dalia") y para su firma en el blog. Al cargar el copy,
// completar los campos vacíos y pasar active a true.
import type { AuthorProfile } from '@constants/authors.ts';
import Photo from '@assets/dalia/Foto_Perfil_Dalia.png';
import OgImage from '@assets/dalia/OG_Dalia_Balderas.jpg';

export const DALIA_BALDERAS: AuthorProfile = {
   slug: 'dalia-balderas',
   active: false,
   name: 'Dalia Guadalupe Balderas López',
   aliases: ['Dra. Dalia', 'Dalia Balderas'],
   signatureName: 'Mtra. Dalia Balderas',
   jobTitle: 'CPO de MOVAPP',

   metaTitle: 'Dalia Balderas, psicóloga clínica y CPO de MOVAPP',
   metaDescription:
      'Mtra. Dalia Balderas, psicóloga clínica con 15 años de experiencia, dirige la atención psicológica a víctimas de violencia digital en MOVAPP.',
   h1: 'Dalia Guadalupe Balderas López',
   ogTitle: 'Dalia Balderas, psicóloga clínica y CPO de MOVAPP',
   ogDescription:
      'Psicóloga clínica y maestra en Psicología Clínica y de la Salud. Dirige la atención psicológica a víctimas de doxing, amenazas y extorsión digital.',
   ogImage: OgImage,
   ogImageAlt: 'Mtra. Dalia Guadalupe Balderas López, psicóloga clínica de MOVAPP',

   photo: Photo,
   photoAlt: 'Mtra. Dalia Guadalupe Balderas López, psicóloga clínica de MOVAPP',

   // --- Pendiente: copy de la landing ---
   intro: '',
   linkedinUrl: '',
   socialLinks: [],
   aboutHeading: '',
   about: [],
   career: [],
   expertise: [],
   mentions: [],
   workHeading: '',
   work: [],
   articlesHeading: 'Artículos escritos por Dalia Balderas',
   articlesIntro: '',
   relatedAuthors: [],
};

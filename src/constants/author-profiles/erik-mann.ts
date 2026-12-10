// Perfil de Erik Mann -- /autor/erik-mann/ (2026-12-06).
// Metadatos: tabla "MOVAPP · Metadatos y Open Graph de autores" (PDF).
// Copy de la landing: wireframes de escritorio y móvil (verbatim).
// Áreas de experiencia: el wireframe de móvil repetía "Prevención de riesgos
// de apps montadeudas" y omitía "Fraudes mediante aplicaciones de préstamos";
// se usan las 5 del de escritorio.
// Redes: las personales de Erik, las mismas del sameAs del documento
// "Schema JSON-LD · /autor/erik-mann/" (2026-12-07). "Participaciones":
// tarjetas solo informativas, sin enlace (2026-12-08).
import type { AuthorProfile } from '@constants/authors.ts';
import Photo from '@assets/erik/Foto_Perfil_Erik_Mann.png';
import OgImage from '@assets/erik/OG_Erik_Mann.jpg';
import IconMovapp from '@assets/erik/Icono_Movapp.png';
import IconElHack from '@assets/erik/Icono_El_Hack.png';
import IconPodcast from '@assets/erik/Icono_Podcast.png';
import Career01 from '@assets/erik/Trayectoria_Erik_01.png';
import Career02 from '@assets/erik/Trayectoria_Erik_02.png';
import Career03 from '@assets/erik/Trayectoria_Erik_03.png';

const REDES = {
   facebook: 'https://www.facebook.com/erikmanndp/',
   instagram: 'https://www.instagram.com/erikmanndp/',
   podcast: 'https://podcasts.apple.com/us/podcast/erik-mann/id1579874997',
};

export const ERIK_MANN: AuthorProfile = {
   slug: 'erik-mann',
   active: true,
   name: 'Erik Mann',
   jobTitle: 'Fundador de MOVAPP',

   metaTitle: 'Erik Mann, fundador de MOVAPP',
   metaDescription:
      'Erik Mann, fundador de MOVAPP y creador de El Hack, explica cómo prevenir montadeudas, extorsión digital y el mal uso de tus datos personales.',
   h1: 'Erik Mann',
   ogTitle: 'Erik Mann, fundador de MOVAPP',
   ogDescription:
      'Fundador de MOVAPP y creador de El Hack. Divulgador sobre montadeudas, extorsión digital y prevención de fraudes.',
   ogImage: OgImage,
   ogImageAlt: 'Erik Mann, fundador de MOVAPP',

   photo: Photo,
   photoAlt: 'Erik Mann, fundador de MOVAPP',
   intro: 'Creador de El Hack. Divulgador sobre montadeudas, extorsión digital y prevención de fraudes.',
   linkedinUrl: 'https://www.linkedin.com/in/erikmann-movapp/',
   // Comentario del wireframe en el botón: "a rel=me · sameAs" + "Erik Mann - Movapp | LinkedIn".
   linkedinTitle: 'Erik Mann - Movapp | LinkedIn',
   highlight: 'Fundó MOVAPP en 2021',
   socialLinks: [
      { network: 'facebook', label: 'Facebook de Erik Mann', url: REDES.facebook },
      { network: 'instagram', label: 'Instagram de Erik Mann', url: REDES.instagram },
      { network: 'apple', label: 'Podcast de Erik Mann en Apple Podcasts', url: REDES.podcast },
   ],

   aboutHeading: 'Sobre Erik Mann',
   about: [
      {
         icon: IconMovapp,
         text: 'Erik Mann es fundador de **MOVAPP**, la organización que acompaña a víctimas de **aplicaciones de préstamos montadeudas** en México con asesoría personalizada, apoyo psicológico y El Hack.',
      },
      {
         icon: IconElHack,
         text: 'Él mismo fue víctima de una de estas aplicaciones. Esa experiencia lo llevó a desarrollar El Hack y a formar MOVAPP en **2021**, junto con personas que habían pasado por lo mismo.',
      },
      {
         icon: IconPodcast,
         text: 'Desde entonces explica en medios de comunicación, en su podcast y en redes sociales cómo operan estas aplicaciones y qué hacer si ya descargaste una.',
      },
   ],

   career: [
      {
         image: Career01,
         alt: 'Erik Mann muestra El Hack de MOVAPP en un celular',
         text: 'Después de vivir el acoso y la extorsión de una app montadeudas, Erik desarrolló **El Hack**, un método para frenar el acoso hacia la víctima y sus contactos, y empezó a difundirlo en su podcast.',
      },
      {
         image: Career02,
         alt: 'Erik Mann revisa un caso de montadeudas con el equipo de MOVAPP',
         text: 'Cuando más personas comenzaron a pedirle ayuda, él y su equipo empezaron a revisar casos sin costo y a ofrecer apoyo psicológico. Así se formó MOVAPP.',
      },
      {
         image: Career03,
         alt: 'Erik Mann frente a la sede de Europol en La Haya, donde se realizó el EC3 Cyber Innovation Forum 2026',
         text: 'En 2026 representó a MOVAPP en dos foros internacionales sobre ciberdelincuencia: la **Octopus Conference**, en el Palais de l’Europe de Estrasburgo (14 al 16 de octubre), y el **EC3 Cyber Innovation Forum**, en la sede de Europol en La Haya (28 y 29 de octubre).',
      },
   ],

   expertise: [
      'Prevención de riesgos de apps montadeudas',
      'Fraudes mediante aplicaciones de préstamos',
      'Extorsión, amenazas y acoso digital',
      'Privacidad y protección de datos personales',
      'Orientación a personas afectadas',
   ],

   mentions: [
      {
         source: 'Vanguardia',
         kind: 'Entrevistado',
         title: 'Así es como los ‘montadeudas’ acceden a teléfonos celulares para luego extorsionarte',
      },
      { source: 'Crónica Puebla', kind: 'Entrevistado', title: 'Abusan montadeudas desde crisis por COVID-19' },
      {
         source: 'Sala de prensa de MOVAPP',
         kind: 'Televisión y radio',
         title: 'Entrevistas con Denise Maerker, un noticiero de Chile y Radio IMPO',
      },
      {
         source: 'Apple Podcasts',
         kind: 'Podcast propio',
         title: 'Erik Mann, podcast sobre montadeudas y delitos digitales',
      },
   ],

   workHeading: 'Su labor en MOVAPP',
   work: [
      'Desde MOVAPP, Erik impulsa iniciativas para brindar **información accesible**, generar conciencia sobre los riesgos digitales y ofrecer herramientas para que las personas tomen decisiones informadas y recuperen su tranquilidad.',
      'En el blog de MOVAPP escribe sobre prevención de fraudes y sobre lo que la organización aprende en foros internacionales de ciberdelincuencia.',
   ],

   articlesHeading: 'Artículos escritos por Erik Mann',
   articlesIntro:
      'Consulta sus artículos sobre montadeudas, extorsión digital, prevención de fraudes y protección de datos personales.',
   reviewedHeading: 'Artículos revisados por Erik Mann',

   relatedAuthors: ['dalia-balderas'],

   // Documento "Schema JSON-LD · /autor/erik-mann/" (2026-12-07).
   schema: {
      description: 'Fundador de MOVAPP y creador de El Hack. Divulgador sobre montadeudas, extorsión digital y prevención de fraudes.',
      knowsAbout: [
         'Aplicaciones montadeudas',
         'Fraudes con aplicaciones de préstamos',
         'Extorsión digital',
         'Acoso digital',
         'Protección de datos personales',
      ],
      // Orden del documento (el LinkedIn entra primero solo).
      sameAs: [REDES.instagram, REDES.facebook, REDES.podcast],
   },
};

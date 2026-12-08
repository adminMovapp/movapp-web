// Perfil de la Mtra. Dalia Balderas -- /autor/dalia-balderas/ (2026-12-07).
// Metadatos: tabla "MOVAPP · Metadatos y Open Graph de autores" (PDF).
// Copy de la landing: wireframes de escritorio y móvil (verbatim).
// Firma corta ("Mtra. Dalia Balderas · CPO de MOVAPP"): tarjeta del
// wireframe de Erik Mann; el hero usa el cargo completo.
// Sus artículos del blog llevan la firma "Dra. Dalia" en la ficha: se
// asocian por `aliases`.
import type { AuthorProfile } from '@constants/authors.ts';
import Photo from '@assets/dalia/Foto_Perfil_Dalia.png';
import OgImage from '@assets/dalia/OG_Dalia_Balderas.jpg';
import IconPsicologia from '@assets/dalia/Icono_Psicologia.png';
import IconMaestra from '@assets/dalia/Icono_Mstra.png';
import IconEtica from '@assets/dalia/Icono_Etica.png';
import IconSupervisar from '@assets/dalia/Supervisar_Icono.png';
import IconProtocolos from '@assets/dalia/Protocolos_Icono.png';
import IconEstrategias from '@assets/dalia/Estrategias_Icono.png';
import IconEvaluar from '@assets/dalia/Evaluar_Icono.png';
import IconCapacitar from '@assets/dalia/Capacitar_Icono.png';
import IconInstituciones from '@assets/dalia/Instituciones_Icono.png';
import Career01 from '@assets/dalia/Trayectoria_Dalia_01.png';
import Career02 from '@assets/dalia/Trayectoria_Dalia_02.png';

const UJS = 'Universidad Justo Sierra';
const DGP_SEP = { type: 'GovernmentOrganization', name: 'Dirección General de Profesiones, SEP' };

export const DALIA_BALDERAS: AuthorProfile = {
   slug: 'dalia-balderas',
   active: true,
   name: 'Dalia Guadalupe Balderas López',
   aliases: ['Dra. Dalia', 'Dalia Balderas'],
   signatureName: 'Mtra. Dalia Balderas',
   honorificPrefix: 'Mtra.',
   jobTitle: 'CPO de MOVAPP',
   heroJobTitle: 'Chief Psychology Officer (CPO) de MOVAPP',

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
   intro:
      'Psicóloga clínica y maestra en Psicología Clínica y de la Salud. Dirige la atención psicológica a víctimas de doxing, amenazas, extorsión digital y apps montadeudas.',
   linkedinUrl: 'https://www.linkedin.com/in/dalia-balderas-50462b441',
   highlightBar: '15 años de experiencia | Cédula profesional 5767885 | También en **Doctoralia** y **El Doctor**',
   socialLinks: [],

   aboutHeading: 'Sobre Dalia Guadalupe Balderas López',
   about: [
      {
         icon: IconPsicologia,
         text: 'Dalia Guadalupe Balderas López es **Chief Psychology Officer de MOVAPP**. Desde ahí dirige el Área de Psicología y las estrategias de atención a personas víctimas de doxing, amenazas, extorsión digital y aplicaciones montadeudas.',
      },
      {
         icon: IconMaestra,
         text: 'Es **maestra en Psicología Clínica y de la Salud** y licenciada en Psicología por la Universidad Justo Sierra. Suma **15 años de experiencia** en práctica clínica privada, docencia, conferencias y talleres de desarrollo humano.',
      },
      {
         icon: IconEtica,
         text: 'Trabaja desde un enfoque humanista, clínico y ético. Su objetivo es que las víctimas de delitos digitales reciban una atención que considere el problema tecnológico y también su impacto emocional, familiar y social.',
      },
   ],

   credentialsHeading: 'Formación académica y credenciales profesionales',
   credentials: [
      { kind: 'Licenciatura', title: 'Psicología', detail: UJS },
      { kind: 'Cédula profesional · Licenciatura', title: '5767885' },
      { kind: 'Maestría', title: 'Psicología Clínica y de la Salud', detail: UJS },
      { kind: 'Cédula profesional · Maestría', title: '15704944' },
      {
         kind: 'Formación complementaria',
         title: 'Trainer for Trainer’s en Diseño Humano Neurolingüístico',
         detail: 'Con reconocimiento de la Universidad de California',
         wide: true,
      },
      {
         kind: 'Certificación',
         title: 'Detección de mentiras a través del lenguaje corporal',
         detail: 'Certificación ante la Secretaría del Trabajo y Previsión Social (STPS)',
         wide: true,
      },
   ],

   career: [
      {
         image: Career01,
         alt: 'Mtra. Dalia Balderas, psicóloga clínica de MOVAPP, durante una llamada telefónica',
         text: 'Su experiencia incluye la **práctica privada en psicología clínica**, la docencia y el diseño de talleres para padres de familia y equipos de trabajo sobre fortalecimiento emocional, relaciones interpersonales y habilidades para la vida.',
      },
      {
         image: Career02,
         alt: 'Logotipo de la Fundación Carlos Slim, donde Dalia Balderas participó en Aldea Digital',
         text: 'En la **Fundación Carlos Slim** participó en los proyectos Estimulación Temprana y Aldea Digital. En Aldea Digital impartió conferencias sobre emprendimiento, desarrollo humano, bienestar emocional y Escuela para Padres.',
      },
   ],

   expertise: [
      'Psicología clínica y de la salud',
      'Atención a víctimas de delitos digitales',
      'Impacto psicológico del doxing, las amenazas y la extorsión',
      'Intervención en crisis y contención emocional',
      'Manejo de ansiedad, miedo y estrés',
      'Recuperación de la autoestima y la seguridad emocional',
      'Prevención de la revictimización',
      'Protocolos de atención centrados en las víctimas',
      'Capacitación de equipos de atención a víctimas',
   ],

   expertiseLayout: 'wrap',

   mentions: [
      {
         source: 'Fundación Carlos Slim',
         kind: 'Ponente',
         title: 'Conferencia “Técnicas orientales para el cuidado de la salud física y mental: Tai-Chi”, Aldea Digital Iztapalapa',
      },
      {
         source: 'El Planteo',
         kind: 'Verificó la información como psicóloga',
         title: '¿El cannabis puede unir más a las parejas?',
      },
   ],

   workHeading: 'Su labor en MOVAPP',
   work: [
      'Como **directora del Área de Psicología**, Dalia dirige y supervisa las estrategias de atención psicológica de MOVAPP. Sus principales responsabilidades son:',
   ],
   workItems: [
      { icon: IconSupervisar, text: 'Dirigir y supervisar al equipo de psicología.' },
      { icon: IconProtocolos, text: 'Desarrollar los protocolos de atención psicológica e intervención en crisis.' },
      { icon: IconEstrategias, text: 'Diseñar estrategias de contención emocional, orientación y canalización de víctimas.' },
      { icon: IconEvaluar, text: 'Dar seguimiento y evaluar los procesos de atención.' },
      { icon: IconCapacitar, text: 'Capacitar al personal de MOVAPP en atención digna, empática y centrada en las víctimas.' },
      {
         icon: IconInstituciones,
         text: 'Vincularse con instituciones dedicadas a la atención a víctimas, la salud mental y la prevención de la violencia digital.',
      },
   ],
   workAfter: [
      'También revisa los contenidos de MOVAPP que tratan el impacto emocional de la violencia digital, dentro de su ámbito profesional.',
   ],
   workNote: 'El contenido informativo no sustituye una evaluación o atención psicológica individual.',

   articlesHeading: 'Artículos escritos por Dalia Balderas',
   articlesIntro:
      'Consulta sus contenidos sobre bienestar emocional, salud mental y las consecuencias psicológicas de la violencia digital.',
   relatedAuthors: ['erik-mann'],

   // Documento "Schema JSON-LD · /autor/dalia-balderas/" (2026-12-07).
   schema: {
      alternateName: 'Dalia Balderas',
      jobTitle: 'Chief Psychology Officer (CPO)',
      description:
         'Psicóloga clínica y maestra en Psicología Clínica y de la Salud. Dirige la atención psicológica a víctimas de violencia digital en MOVAPP.',
      knowsAbout: [
         'Psicología clínica y de la salud',
         'Atención a víctimas de delitos digitales',
         'Doxing',
         'Extorsión digital',
         'Intervención en crisis',
         'Contención emocional',
         'Ansiedad',
         'Prevención de la revictimización',
      ],
      // Sin "Universidad IEXPRO" del documento: no aparece en la página (2026-12-08).
      alumniOf: [UJS],
      credentials: [
         {
            category: 'Cédula profesional',
            name: 'Licenciatura en Psicología',
            identifier: '5767885',
            recognizedBy: DGP_SEP,
         },
         {
            category: 'Cédula profesional',
            name: 'Maestría en Psicología Clínica y de la Salud',
            identifier: '15704944',
            recognizedBy: DGP_SEP,
         },
      ],
      sameAs: [
         'https://www.doctoralia.com.mx/perfil/dalia-guadalupe-balderas-lopez',
         'https://www.eldoctor.com.mx/doctor/dalia-guadalupe-balderas-lopez-psicologo',
      ],
   },
};

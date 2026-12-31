// src/constants/nosotros.ts
//
// Copy de /nosotros/ (wireframe "Nosotros", dic. 2026). Texto verbatim del
// wireframe: no parafrasear. Las listas viven aquí (no inline en las
// secciones) porque el equipo también alimenta el schema de la página
// (PAGE_SCHEMA['/nosotros'] en @utils/schema.js): Organization.employee y
// los Person salen de TEAM, así lo visible y el JSON-LD no divergen.
import { ERIK_MANN } from '@constants/author-profiles/erik-mann.ts';
import { DALIA_BALDERAS } from '@constants/author-profiles/dalia-balderas.ts';
import { authorPath, personJobTitle, type AuthorProfile } from '@constants/authors.ts';
import FotoErik from '@assets/Foto_Erik_Nosotros.jpeg';
import FotoDalia from '@assets/Foto_Dalia_Nosotros.jpg';

/** "MOVAPP en breve" (hero). Etiqueta + valor en negritas. */
export const NOSOTROS_BREVE = [
   { label: 'Desde', value: '2021' },
   { label: 'Revisión de tu caso', value: 'Gratuita' },
   { label: 'Apoyo psicológico', value: 'Gratuito' },
   { label: 'Contacto', value: 'WhatsApp' },
];

export const NOSOTROS_MISION =
   'Nuestra misión es brindar protección, bienestar y acompañamiento a personas afectadas por apps de préstamo no reguladas (montadeudas) y por el doxing que usan para presionarlas, es decir, la difusión de sus datos y contactos, mediante servicios especializados, soluciones digitales y orientación humana que les ayuden a recuperar su tranquilidad, seguridad y control.';

// Mensaje precargado del botón de cierre y del número en "Cómo saber que hablas
// con MOVAPP": ambos deben abrir exactamente la misma URL de WhatsApp.
export const NOSOTROS_WHATSAPP_MENSAJE =
   '¡Hola! Una app de préstamos me está acosando y quiero que revisen mi caso.';

export const NOSOTROS_VISION = [
   'Ser una organización líder en el desarrollo de soluciones tecnológicas con sentido humano, para la protección, orientación y acompañamiento de personas afectadas por doxing.',
   'Aspiramos a construir un ecosistema digital más seguro, donde la tecnología ayude a las personas a recuperar su tranquilidad, proteger su información, conocer sus derechos y enfrentar los riesgos digitales con claridad, respaldo y confianza.',
];

export const NOSOTROS_VALORES = [
   {
      title: 'Confianza',
      icon: 'escudo',
      color: '#34d399',
      text: 'Construimos relaciones basadas en seguridad, respeto y responsabilidad. Queremos que cada persona sepa que está en un lugar donde será escuchada, orientada y acompañada con seriedad.',
   },
   {
      title: 'Transparencia',
      icon: 'ojo',
      color: '#38bdf8',
      text: 'Hablamos claro, sin falsas promesas ni procesos confusos. Explicamos cada paso con honestidad para que las personas puedan tomar decisiones informadas y seguras.',
   },
   {
      title: 'Empatía',
      icon: 'corazon',
      color: '#fb7185',
      text: 'Entendemos que detrás de cada caso hay miedo, presión y preocupación real. Escuchamos sin juzgar y acompañamos con humanidad a quienes buscan recuperar su tranquilidad.',
   },
   {
      title: 'Innovación',
      icon: 'chispa',
      color: '#fbbf24',
      text: 'Usamos la tecnología, las soluciones digitales y la mejora constante para responder a los nuevos riesgos del entorno digital y ofrecer servicios cada vez más efectivos.',
   },
   {
      title: 'Compromiso social',
      icon: 'personas',
      color: '#c084fc',
      text: 'Trabajamos para generar conciencia sobre los montadeudas, prevenir el doxing y ayudar a que más personas conozcan sus derechos. MOVAPP no solo atiende casos: busca crear un impacto positivo en la sociedad.',
   },
] as const;

export const NOSOTROS_QUE_HACEMOS = [
   {
      title: 'Asesoría personalizada',
      text: 'Un asesor revisa tu caso sin costo y te explica qué opciones tienes.',
   },
   {
      title: 'Apoyo psicológico gratuito',
      text: 'El acoso de una app afecta más que tus finanzas. También te acompañamos en eso.',
   },
   {
      title: 'El Hack',
      text: 'Nuestro servicio de pago para frenar llamadas y mensajes de acoso a ti y a tus contactos. El asesor te dice si aplica a tu caso y confirma alcance y precio antes de cualquier pago.',
   },
];

// ul > li (anotación del wireframe: "lista; cada punto es un li, no es tabla").
// `text` es el copy verbatim; `icon` (clave de QNE_ICONS en la sección) y
// `color` son solo de diseño (animación de NosotrosQueNoEs.astro).
export const NOSOTROS_QUE_NO_ES = [
   { text: 'No otorgamos préstamos.', icon: 'billete', color: '#34d399' },
   { text: 'No somos un despacho de abogados.', icon: 'balanza', color: '#fbbf24' },
   { text: 'No somos una reparadora de crédito.', icon: 'tarjeta', color: '#38bdf8' },
   { text: 'No eliminamos deudas ni cambiamos tu historial crediticio.', icon: 'historial', color: '#fb7185' },
   { text: 'No cobramos deudas a nombre de nadie.', icon: 'telefono', color: '#c084fc' },
] as const;

// ol > li (anotación del wireframe).
export const NOSOTROS_PASOS = [
   { title: 'Nos escribes por WhatsApp', text: 'Cuéntale a un asesor qué app te contacta y qué está pasando.' },
   {
      title: 'Revisamos tu caso gratis',
      text: 'Te orientamos para conservar evidencia y denunciar, y te decimos qué opciones aplican.',
   },
   {
      title: 'Tú decides',
      text: 'Si un servicio de pago aplica, te confirmamos alcance y precio antes. No guardamos ni vendemos tus contactos.',
   },
];

/** Integrante del equipo: tarjeta visible + Person del schema. */
export interface NosotrosMiembro {
   author: AuthorProfile;
   /** Nombre visible en la tarjeta (con grado). */
   displayName: string;
   /** Cargo visible = Person.jobTitle. */
   jobTitle: string;
   photo: ImageMetadata;
   photoAlt: string;
   profilePath: string;
}

// Al sumar a alguien: una entrada aquí (y, si tiene landing de autor, su
// perfil en authors.ts). Entra sola a la tarjeta y al Organization.employee.
export const NOSOTROS_EQUIPO: NosotrosMiembro[] = [
   {
      author: ERIK_MANN,
      displayName: ERIK_MANN.name,
      jobTitle: personJobTitle(ERIK_MANN),
      photo: FotoErik,
      photoAlt: 'Erik Mann, fundador de MOVAPP, organización que ayuda a víctimas de apps montadeudas',
      profilePath: authorPath(ERIK_MANN.slug),
   },
   {
      author: DALIA_BALDERAS,
      displayName: DALIA_BALDERAS.signatureName ?? DALIA_BALDERAS.name,
      jobTitle: personJobTitle(DALIA_BALDERAS),
      photo: FotoDalia,
      photoAlt:
         'Mtra. Dalia Balderas, Chief Psychology Officer de MOVAPP, a cargo del apoyo psicológico a víctimas de montadeudas',
      profilePath: authorPath(DALIA_BALDERAS.slug),
   },
];

// "Para saber más": enlaces internos, misma pestaña.
export const NOSOTROS_SABER_MAS = [
   {
      title: '¿MOVAPP es confiable?',
      text: 'Cómo verificar quiénes somos',
      href: '/blog/movapp-es-confiable/',
      cta: 'nosotros_movapp_confiable',
   },
   {
      title: 'Preguntas frecuentes',
      text: 'Dudas sobre la asesoría y El Hack',
      href: '/preguntas-frecuentes/',
      cta: 'nosotros_preguntas_frecuentes',
   },
   {
      title: 'Testimonios',
      text: 'Historias de personas que acompañamos',
      href: '/testimonios/',
      cta: 'nosotros_testimonios',
   },
   { title: 'Prensa', text: 'MOVAPP en medios', href: '/prensa/', cta: 'nosotros_prensa' },
];

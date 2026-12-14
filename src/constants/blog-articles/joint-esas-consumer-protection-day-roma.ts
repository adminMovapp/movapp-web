// "Joint ESAs Consumer Protection Day 2026: MOVAPP asistió en Roma al foro de
// las autoridades financieras europeas" (2026-12-11). Fuente: "MOVAPP Joint
// ESAs Consumer Protection Day 2026_1.pdf" (ficha SEO, schema, texto
// íntegro con comentarios [SEO1]-[SEO52] y ALT de las fotos). Copy
// verbatim: H1, H2/H3 de [SEO1], entradilla, negritas, listas, cita, bloque
// de perfil y enlaces tal cual los marcan los comentarios (las URLs que el
// PDF parte en dos líneas se reconstruyeron y se comprobaron).
//
// Decisiones:
// - Slug: el "Slug sugerido" de la ficha (joint-esas-consumer-protection-
//   day-roma), bajo /blog/ como el resto. El mainEntityOfPage del schema de
//   la ficha trae otra variante (...-day-2026-roma): netlify.toml redirige
//   las dos en la raíz hacia esta URL.
// - Fecha: la que fija la ficha (2 de diciembre de 2026, datePublished =
//   dateModified = 2026-12-02); a diferencia de las fichas de Perú, esta no
//   pide cambiarla por la fecha real de publicación.
// - Schema: Article con el evento en "about" y Hielkema/Comporti en
//   "mentions", como el de la ficha. headline = title SEO (como en la
//   ficha); el breadcrumb sigue siendo el H1, porque la ficha no trae
//   BreadcrumbList. Sin VideoObject: la entrevista se enlaza, no se incrusta.
// - Portada (tarjeta, hero y og:image): la pieza diseñada "MOVAPP presente
//   en ESMA". La foto que la ficha llama "Portada" (Erik frente al Teatro
//   Quirino) va como primera imagen del cuerpo con su pie, en el mismo lugar
//   que en el PDF.
// - Fotos: la de "Notas" que se entregó muestra a Erik con el celular, no
//   con una libreta; se usa en ese lugar con el pie de la ficha y un ALT
//   que describe la foto real.
// - Enlaces internos: la ficha da URLs viejas de WordPress (hoy 301 en
//   netlify.toml); se enlaza directo a su destino final, como en EC3.
// - "[ENLACE AL VIDEO]": se enlaza la frase "canal de YouTube de MOVAPP" a
//   la entrevista, sin el parámetro de rastreo ?si= del enlace compartido.
import type { SeoArticleInput } from '@constants/blogArticles.ts';
import ImgEsasTeatroQuirino from '@assets/movapp-esas-2026-teatro-quirino.webp';
import ImgEsasPanel from '@assets/movapp-esas-2026-panel.webp';
import ImgEsasSesion from '@assets/movapp-esas-2026-sesion.webp';
import ImgEsasEntrevista from '@assets/movapp-esas-2026-entrevista-hielkema.webp';
import ImgEsasReceso from '@assets/movapp-esas-2026-receso.webp';

const YOUTUBE_ENTREVISTA = 'https://youtu.be/dpV75d11ul0';

export const JOINT_ESAS_ARTICLE: SeoArticleInput = {
   slug: 'joint-esas-consumer-protection-day-roma',
   title: 'Joint ESAs Consumer Protection Day 2026: MOVAPP asistió en Roma al foro de las autoridades financieras europeas',
   // Entradilla [SEO3]: párrafo destacado bajo el H1, no encabezado.
   subtitle:
      'En el Teatro Quirino, ESMA, EBA y EIOPA reunieron a supervisores, organizaciones de consumidores y entidades financieras para debatir el acceso justo al dinero, la reparación del daño a los usuarios y el uso de la inteligencia artificial para pedir consejo financiero.',
   metaTitle: 'MOVAPP en el Joint ESAs Consumer Protection Day 2026',
   metaDescription:
      'MOVAPP asistió en Roma al foro anual de ESMA, EBA y EIOPA sobre fraude, reparación del daño e IA, y conversó con Petra Hielkema. Esto aprendimos.',
   author: 'Erik Mann',
   // Fecha de la ficha ([SEO4] y schema: 2026-12-02).
   publishDate: 'Diciembre 2, 2026',
   modifiedAt: '2026-12-02',
   heroAlt: 'MOVAPP presente en ESMA, Día de la Protección del Consumidor: portada de la nota sobre el Joint ESAs Consumer Protection Day 2026 en Roma',
   schemaType: 'Article',
   schemaAbout: {
      '@type': 'Event',
      name: '13th Joint ESAs Consumer Protection Day',
      startDate: '2026-11-04T09:00:00+01:00',
      endDate: '2026-11-04T15:30:00+01:00',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: {
         '@type': 'Place',
         name: 'Teatro Quirino',
         address: {
            '@type': 'PostalAddress',
            streetAddress: 'Via delle Vergini, 7',
            addressLocality: 'Roma',
            addressCountry: 'IT',
         },
      },
      organizer: [
         { '@type': 'Organization', name: 'ESMA' },
         { '@type': 'Organization', name: 'EBA' },
         { '@type': 'Organization', name: 'EIOPA' },
      ],
   },
   schemaMentions: [
      { '@type': 'Person', name: 'Petra Hielkema', jobTitle: 'Presidenta de EIOPA' },
      { '@type': 'Person', name: 'Carlo Comporti', jobTitle: 'Presidente de ESMA' },
   ],
   sections: [
      {
         blocks: [
            {
               // [SEO5]
               type: 'image',
               src: ImgEsasTeatroQuirino,
               alt: 'Erik Mann, de MOVAPP, de pie frente a la fachada del Teatro Quirino, en el centro histórico de Roma.',
               caption: 'Foto: MOVAPP. Erik Mann frente al Teatro Quirino, en el centro histórico de Roma.',
            },
            {
               type: 'paragraph',
               text: 'El 4 de noviembre de 2026, MOVAPP asistió en Roma al [13.º Joint ESAs Consumer Protection Day](https://www.esma.europa.eu/13th-joint-esas-consumer-protection-day), la jornada anual que organizan juntas las tres Autoridades Europeas de Supervisión: ESMA, que vigila los mercados de valores; EBA, encargada de los bancos y los pagos, y EIOPA, responsable de los seguros y las pensiones. El Banco de Italia fue el anfitrión de esta edición.',
            },
            {
               type: 'paragraph',
               text: 'MOVAPP fue a aprender: conocer de primera mano cómo las autoridades europeas protegen a quienes usan servicios financieros, cómo enfrentan el fraude y cómo se preparan para la inteligencia artificial, y traer ese conocimiento a su trabajo con víctimas de extorsión digital en México. Durante la jornada, MOVAPP también conversó con Petra Hielkema, presidenta de EIOPA.',
            },
            {
               type: 'paragraph',
               text: 'El lema de esta edición fue “garantizar un acceso justo, mejores resultados para los consumidores e innovación responsable en un panorama financiero cambiante” (traducción de MOVAPP). La jornada fue presencial, en inglés y sin transmisión en línea.',
            },
         ],
      },
      {
         heading: 'Un día, tres preguntas',
         blocks: [
            {
               type: 'paragraph',
               text: 'El discurso de apertura, a cargo de la presidencia del Comité Conjunto de las tres autoridades, planteó tres preguntas para el día: cómo abordar el avance de la inteligencia artificial, cómo mejorar un marco regulatorio europeo todavía fragmentado y si algunos productos financieros son demasiado complejos o no sirven a quien los compra.',
            },
            {
               type: 'paragraph',
               text: 'Así se desarrolló la jornada, según la [agenda oficial](https://www.esma.europa.eu/sites/default/files/2026-09/Consumer_protection_day_2026_-_agenda.pdf):',
            },
            {
               // [SEO10]: 8 elementos, etiqueta inicial en negrita.
               type: 'unorderedList',
               items: [
                  '**Apertura.** François-Louis Michaud, presidente de la EBA, y Sergio Nicoletti Altimari, del Banco de Italia, dieron la bienvenida.',
                  '**Mensaje en video.** Maria Luís Albuquerque, comisaria europea de Servicios Financieros y de la Unión de Ahorros e Inversiones.',
                  '**Panel 1.** Acceso seguro y justo a los servicios financieros.',
                  '**Conferencia magistral.** Carlo Comporti, en su primer discurso público como presidente de ESMA.',
                  '**Panel 2.** Diseño de productos y reparación del daño después de la venta.',
                  '**Conferencia magistral.** Eero Heinäluoma, eurodiputado.',
                  '**Panel 3.** Uso de la inteligencia artificial para obtener consejo financiero.',
                  '**Cierre.** Petra Hielkema, presidenta de EIOPA, con los aspectos destacados y las conclusiones.',
               ],
            },
            {
               // [SEO18]
               type: 'image',
               src: ImgEsasPanel,
               alt: 'Panelistas sentados en el escenario del Teatro Quirino durante el Joint ESAs Consumer Protection Day 2026, vistos desde el patio de butacas.',
               caption: 'Foto: MOVAPP. Uno de los paneles de la jornada, visto desde el patio de butacas del Teatro Quirino.',
            },
         ],
      },
      {
         heading: 'Lo que se debatió: fraude, reparación del daño e inteligencia artificial',
         blocks: [
            {
               type: 'paragraph',
               text: 'El resumen de los tres paneles se basa en la [crónica de CPA Kudos](https://www.cpakudos.gr/en/cpa-kudos-greece-attends-european-conference-on-consumer-protection-and-artificial-intelligence-in-rome/), una firma griega que asistió a la jornada.',
            },
            { type: 'subheading', text: 'Acceso seguro y justo' },
            {
               type: 'paragraph',
               text: 'El primer panel discutió cómo lograr que todas las personas usen servicios financieros sin quedar expuestas al fraude ni a productos que no les convienen. Isabelle Buscke (Finance Watch) pidió productos simples y asequibles, y advirtió sobre las prácticas digitales engañosas y la promoción de inversiones en redes sociales. Pedro Duarte Neves, exvicegobernador del Banco de Portugal, habló de educación financiera y de mejorar el reporte de fraudes, y Nina Schindler (Asociación Europea de Bancos Cooperativos), de la cooperación entre bancos y supervisores. El mensaje que resumió el panel: la innovación no elimina los riesgos, así que hay que detectarlos a tiempo.',
            },
            { type: 'subheading', text: 'Reparar el daño' },
            {
               type: 'paragraph',
               text: 'El segundo panel trató el diseño de productos y qué pasa cuando algo sale mal después de la venta. Liam Sloyan, Defensor de Servicios Financieros y Pensiones de Irlanda, insistió en atender las quejas a tiempo y en que la gente entienda lo que firma. Agustín Reyna, de BEUC (la organización europea de consumidores), pidió productos más simples y comparables, y que las empresas reparen por iniciativa propia cuando detectan prácticas que perjudican a sus clientes. Laura van Geest, de la AFM (el supervisor de mercados de Países Bajos), habló de detectar los problemas pronto. También participó Pauline Leclerc-Glorieux (BNP Paribas Cardif).',
            },
            { type: 'subheading', text: 'La IA como asesor financiero' },
            {
               type: 'paragraph',
               text: 'Cada vez más personas piden consejo financiero a herramientas de inteligencia artificial. Magda Bianco (Banco de Italia) pidió educación financiera y reglas claras sobre quién responde por ese consejo. Aleksandra Mączyńska (Better Finance) y Mark Nugent (Future Plan Ireland / BIPAR) expresaron dudas sobre la fiabilidad de esas respuestas, y Nugent sumó el riesgo para los datos personales. Sergio Tringali (Revolut) describió cómo están cambiando los hábitos financieros de las generaciones más jóvenes.',
            },
         ],
      },
      {
         heading: 'Comporti y Albuquerque: entender, no solo recibir documentos',
         blocks: [
            {
               type: 'paragraph',
               text: 'En su conferencia magistral, la primera como presidente de ESMA (asumió el cargo esa misma semana), Carlo Comporti sostuvo que la protección se mide por si las personas entienden la información y pueden decidir con ella, no solo por si recibieron los documentos. También pidió que simplificar los trámites no signifique quitar protecciones. Sobre los datos de los consumidores, advirtió:',
            },
            {
               // [SEO25]
               type: 'quote',
               text: '“Los datos de los consumidores deben protegerse frente a las ciberamenazas, los riesgos emergentes relacionados con la computación cuántica y el uso indebido o la falla de la IA.”',
               cite: 'Carlo Comporti, presidente de ESMA, en su conferencia magistral (traducción de MOVAPP)',
            },
            {
               type: 'paragraph',
               text: 'En su mensaje en video, la comisaria Maria Luís Albuquerque recordó un dato del Eurobarómetro de 2023: **el 45 % de los europeos no confiaba en que el consejo de inversión que recibía fuera en su mejor interés.**',
            },
            {
               // [SEO27]: la foto entregada muestra a Erik con el celular,
               // no con una libreta; el ALT describe la foto real.
               type: 'image',
               src: ImgEsasSesion,
               alt: 'Erik Mann, de MOVAPP, con su celular durante una de las sesiones en el patio de butacas del Teatro Quirino.',
               caption: 'Foto: MOVAPP. Erik Mann toma notas durante una de las sesiones.',
            },
         ],
      },
      {
         heading: 'Petra Hielkema, la voz que cerró la jornada',
         blocks: [
            {
               type: 'paragraph',
               text: 'Las conclusiones del día estuvieron a cargo de Petra Hielkema, presidenta de EIOPA. Durante el evento, MOVAPP conversó con ella sobre la protección de los usuarios de servicios financieros.',
            },
            {
               // [SEO29]: bloque de perfil, fuente debajo en texto pequeño.
               type: 'table',
               label: 'Perfil',
               rows: [
                  [
                     'Cargo',
                     'Presidenta de la Autoridad Europea de Seguros y Pensiones de Jubilación (EIOPA) desde septiembre de 2021; es la primera mujer en el puesto.',
                  ],
                  ['Mandato', 'En abril de 2026, el Consejo de la UE lo renovó por cinco años más, del 1 de septiembre de 2026 a agosto de 2031.'],
                  ['Trayectoria', 'Dirigió la supervisión de seguros en De Nederlandsche Bank, el banco central de los Países Bajos.'],
                  [
                     'Otros cargos',
                     'Vicepresidenta del Comité Ejecutivo de la Asociación Internacional de Supervisores de Seguros (IAIS) desde diciembre de 2024.',
                  ],
               ],
               note: 'Fuente: [EIOPA](https://www.eiopa.europa.eu/petra-hielkema_en).',
            },
            {
               // [SEO31]
               type: 'image',
               src: ImgEsasEntrevista,
               alt: 'Erik Mann, de MOVAPP, entrevista a Petra Hielkema, presidenta de EIOPA, entre las butacas del Teatro Quirino.',
               caption: 'Foto: MOVAPP. Erik Mann conversa con Petra Hielkema, presidenta de EIOPA, en el Teatro Quirino.',
            },
            {
               type: 'paragraph',
               text: `**Mira la entrevista completa.** La conversación con Petra Hielkema está disponible en el [canal de YouTube de MOVAPP](${YOUTUBE_ENTREVISTA}).`,
            },
         ],
      },
      {
         heading: 'Qué tiene que ver Roma con las montadeudas',
         blocks: [
            {
               type: 'paragraph',
               text: 'Las apps montadeudas son, en el fondo, un problema de protección al consumidor financiero. Ofrecen préstamos rápidos con pocos requisitos y, cuando llega el cobro, recurren a amenazas y a exhibir a la persona ante sus contactos. Muchas no aparecen en el [Sistema de Registro de Prestadores de Servicios Financieros (SIPRES)](https://webapps.condusef.gob.mx/SIPRES/jsp/pub/index.jsp) de la Condusef, donde puedes comprobar si quien te ofrece un préstamo está registrado.',
            },
            {
               type: 'paragraph',
               text: 'Las cifras dan una idea del tamaño del problema. Entre el 1 de enero y el 19 de febrero de 2026, la Policía Cibernética de la Ciudad de México recibió **5,861 reportes relacionados con apps montadeudas**, de un total de 14,145 reportes por ciberdelitos, según la Secretaría de Seguridad Ciudadana (SSC) capitalina. Son datos de la CDMX, no nacionales. El Consejo Ciudadano para la Seguridad y Justicia de la CDMX, por su parte, registró [1,046 apps reportadas](https://consejociudadanomx.org/media/pdf/11/19082024_Lista%20apps%202024.pdf) por presuntas prácticas de cobranza abusiva entre 2021 y 2024; estar en esa lista significa que hubo reportes, no que exista una condena.',
            },
            {
               type: 'paragraph',
               text: 'Detrás también hay un problema de acceso. Según la Encuesta Nacional de Inclusión Financiera (ENIF) 2024 del INEGI y la CNBV, **alrededor del 37 % de las personas de 18 a 70 años tenía al menos un crédito formal**. En la experiencia de MOVAPP, muchas personas recurren a estas apps porque no consiguen un crédito formal, y cuando llegan las amenazas no saben a qué autoridad acudir ni cómo reparar el daño. Acceso justo, fraude, datos personales e IA: los temas que se discutieron en Roma son los mismos que enfrentan las víctimas en México.',
            },
            {
               // [SEO38]
               type: 'image',
               src: ImgEsasReceso,
               alt: 'Interior del Teatro Quirino de Roma durante un receso de la jornada, con el escenario y las butacas rojas.',
               caption: 'Foto: MOVAPP. En el Teatro Quirino, durante un receso.',
            },
         ],
      },
      {
         heading: 'Cuatro ideas que MOVAPP se trae de Roma',
         blocks: [
            {
               type: 'paragraph',
               text: 'Estas son conclusiones de MOVAPP a partir de lo que escuchó en la jornada, no conclusiones oficiales del evento:',
            },
            {
               // [SEO41]: 4 elementos, frase inicial en negrita.
               type: 'orderedList',
               items: [
                  '**El acceso justo también es prevención.** En la experiencia de MOVAPP, cuando el crédito formal no llega a todos, los prestamistas ilegales ocupan ese espacio.',
                  '**Proteger es medir resultados.** No basta con entregar documentos: la persona tiene que entender lo que contrata.',
                  '**Reparar el daño es parte de la protección.** Atender las quejas a tiempo y corregir por iniciativa propia genera confianza.',
                  '**La IA necesita reglas claras.** Puede servir para informarse, pero exige proteger los datos y definir quién responde por un mal consejo.',
               ],
            },
         ],
      },
      {
         heading: 'Si una app de préstamos te está amenazando',
         blocks: [
            {
               type: 'paragraph',
               text: 'Guarda capturas de los mensajes, las llamadas y los números que te contactan antes de desinstalar la app. Con esa evidencia, **denuncia ante la Policía Cibernética**: la de la Guardia Nacional atiende en el 088, y muchas entidades tienen la suya. En la Ciudad de México, el Consejo Ciudadano da orientación jurídica y apoyo psicológico gratuitos las 24 horas en el 55 5533 5533. **Si estás en peligro inmediato, llama al 911.**',
            },
            {
               type: 'paragraph',
               text: 'Para ver los pasos con más detalle, revisa [qué hacer frente a una app montadeudas](/blog/que-hacer-con-apps-montadeudas/) y [cómo denunciar una app de préstamos fraudulenta](/blog/como-denunciar-montadeudas/).',
            },
            {
               type: 'paragraph',
               text: '**Nota relacionada:** [Octopus Conference 2026: inteligencia artificial, evidencia digital y extorsión en la agenda global](/blog/octopus-conference-2026-ciberdelincuencia-ia-extorsion/)',
            },
         ],
      },
      {
         // [SEO1] permite H2 "Fuentes"; mismo criterio que EC3.
         heading: 'Fuentes',
         blocks: [
            {
               type: 'orderedList',
               items: [
                  'ESMA. [Página del 13th Joint ESAs Consumer Protection Day](https://www.esma.europa.eu/13th-joint-esas-consumer-protection-day).',
                  'ESMA. [Agenda oficial del evento](https://www.esma.europa.eu/sites/default/files/2026-09/Consumer_protection_day_2026_-_agenda.pdf).',
                  'EBA. [Discurso de apertura](https://www.eba.europa.eu/sites/default/files/2026-11/fffd2a96-0786-45c2-a081-958158640a5b/Opening%20remarks%20Joint%20ESAs%20Consumer%20Protection%20Day%202026.pdf) (4/11/2026).',
                  'ESMA. [Conferencia magistral de Carlo Comporti](https://www.esma.europa.eu/sites/default/files/2026-11/ESMA30-1837799092-658_Carlo_Comporti_s_keynote_speech_at_the_13th_Joint_ESAs_Consumer_Protection_Day.pdf) (4/11/2026).',
                  'Comisión Europea. Comunicado sobre el mensaje en video de la comisaria Albuquerque (4/11/2026). Dato original: Flash Eurobarómetro 525 sobre alfabetización financiera (julio de 2023).',
                  'CPA Kudos. [Crónica de la jornada](https://www.cpakudos.gr/en/cpa-kudos-greece-attends-european-conference-on-consumer-protection-and-artificial-intelligence-in-rome/).',
                  'EIOPA. [Perfil de Petra Hielkema](https://www.eiopa.europa.eu/petra-hielkema_en).',
                  'EIOPA. [Prórroga del mandato de Petra Hielkema](https://www.eiopa.europa.eu/council-eu-extends-term-office-eiopa-chairperson-petra-hielkema-2026-04-10_en) (10/04/2026).',
                  'SSC CDMX. [Reportes de la Policía Cibernética, 1 de enero–19 de febrero de 2026](https://www.unotv.com/estados/ciudad-de-mexico/montadeudas-encabezan-ciberdelitos-en-cdmx-en-arranque-de-2026-mas-de-5-mil-denuncias/) (difundido por Uno TV).',
                  'Consejo Ciudadano para la Seguridad y Justicia de la CDMX. [Lista de apps reportadas 2021–2024](https://consejociudadanomx.org/media/pdf/11/19082024_Lista%20apps%202024.pdf).',
                  'INEGI. [Comunicado de prensa ENIF 2024](https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2025/enif/ENIF2024_CP.pdf) (13/03/2025).',
                  'Condusef. [SIPRES](https://webapps.condusef.gob.mx/SIPRES/jsp/pub/index.jsp).',
               ],
            },
            { type: 'paragraph', text: 'Fotos: MOVAPP.' },
         ],
      },
   ],
   // La ficha no define relacionados: la nota relacionada que pide (Octopus),
   // la otra nota de evento (EC3) y los dos artículos que enlaza el cierre.
   related: [
      'octopus-conference-2026-ciberdelincuencia-ia-extorsion',
      'ec3-cyber-innovation-forum-2026-europol',
      'que-hacer-con-apps-montadeudas',
      'como-denunciar-montadeudas',
   ],
};

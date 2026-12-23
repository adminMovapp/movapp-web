// "La SSC advierte sobre el robo de identidad en apps de préstamos"
// (2026-12-21). Fuente: "2026-12-21_robo-identidad_IT" (ficha SEO + texto
// editorial íntegro + comentarios [SEO1]-[SEO32] + schema). Copy verbatim:
// H1/H2/H3, <strong>, listas UL/OL y los enlaces tal cual los marcan los
// comentarios (las 7 URLs externas, reconstruidas donde el PDF las parte en
// dos líneas, se comprobaron: todas responden 200).
//
// - Noticia: @type "NewsArticle", como pide el schema de la ficha. Headline y
//   breadcrumb = H1 (default de seoArticle); el title SEO es distinto.
// - "keywords" del schema de la ficha: generateBlogPostingSchema no emite
//   esa propiedad para ningún artículo (Google no la usa).
// - La caja "Sobre el autor" ([SEO32]) es la firma que el sitio ya pinta al
//   final (AuthorSignature: nombre · cargo); authorBio lleva solo el resto
//   del texto de la ficha para no repetir nombre y cargo.
// - El párrafo final ("Si hoy tienes abierta una app…") va DESPUÉS de las
//   preguntas frecuentes en la ficha: por eso vive en closingSections, sin H2.
// - ALT de portada: la ficha trae el nombre del archivo ("… 1200x630"); se
//   usa sin las medidas.
import type { SeoArticleInput } from '@constants/blogArticles.ts';

export const ROBO_IDENTIDAD_ARTICLE: SeoArticleInput = {
   slug: 'robo-identidad',
   title: 'La SSC advierte sobre el robo de identidad en apps de préstamos',
   metaTitle: 'Así ocurre el robo de identidad en apps de préstamos',
   metaDescription:
      'La SSC CDMX alertó el 28 de noviembre de 2026 sobre préstamos que piden tus datos y acceso al celular. Riesgo de robo de identidad y dónde reportar.',
   author: 'Erik Mann',
   publishDate: 'Diciembre 21, 2026',
   modifiedAt: '2026-12-21',
   heroAlt: 'Robo de identidad en apps de préstamos',
   schemaType: 'NewsArticle',
   sections: [
      {
         blocks: [
            {
               type: 'paragraph',
               text: 'Una app de préstamos puede pedirte tu INE, una selfie y permiso para ver tus contactos. Con eso, alguien podría sacar créditos a tu nombre o presionarte a ti y a tu familia. Ese riesgo de robo de identidad está en la alerta que la Secretaría de Seguridad Ciudadana de la Ciudad de México (SSC) publicó el 28 de noviembre de 2026 y que los medios volvieron a difundir el 14 de diciembre de 2026. Aquí te contamos qué dijo, qué dicen las cifras y dónde puedes reportar.',
            },
         ],
      },
      {
         heading: 'Qué alertó la SSC sobre los préstamos y tus datos personales',
         blocks: [
            {
               type: 'paragraph',
               text: 'En una [tarjeta informativa del 28 de noviembre de 2026](https://ssc.cdmx.gob.mx/comunicacion/nota/TI322-28-11-2026), la SSC alertó sobre préstamos exprés que terminan en extorsión, en la modalidad que llaman "gota a gota". Te prometen intereses bajos, pero con cualquier retraso la deuda crece tanto que ya no se puede pagar. Después llegan las amenazas, las visitas para intimidar y el acoso por teléfono.',
            },
            {
               type: 'paragraph',
               text: 'Una de sus recomendaciones tiene que ver directamente con tu identidad: **no entregues fotos de tu identificación oficial, de tu comprobante de domicilio ni del interior de tu casa o negocio** a cobradores informales.',
            },
            {
               type: 'paragraph',
               text: 'El 14 de diciembre de 2026, [Publimetro informó](https://www.publimetro.com.mx/noticias/2026/12/14/dinero-facil-que-termina-en-extorsion-ssc-alerta-por-prestamos-gota-a-gota-en-cdmx/) que la SSC amplió la alerta a los préstamos que se ofrecen por volantes, redes sociales y aplicaciones no reguladas. Entre las señales que mencionó están las apps que piden acceso a tus contactos, fotos y archivos. La alerta es de la Ciudad de México, pero el mismo mecanismo funciona en cualquier estado donde haya un celular con internet.',
            },
         ],
      },
      {
         heading: 'Cómo un préstamo por celular termina en robo de identidad',
         blocks: [
            {
               type: 'paragraph',
               text: 'El 24 de julio de 2026, la Policía Cibernética de la SSC describió dos formas comunes de robo de identidad ligadas a préstamos digitales. En la primera, alguien usa fotos o copias de una credencial para votar para pedir créditos sin permiso de su dueño. En la segunda, crean apps o páginas falsas que imitan a financieras reales. Ahí te piden documentos, datos y una foto de tu cara "para validar tu identidad", y luego usan todo eso para contratar créditos o abrir cuentas.',
            },
            {
               type: 'paragraph',
               text: 'Las empresas también pueden ser suplantadas. Según un comunicado de la Condusef del 10 de noviembre de 2026, **15 instituciones registradas en el SIPRES avisaron en octubre de 2026 que alguien estaba usando su nombre o su logo** para engañar a personas que buscaban un crédito. Por eso un logo conocido no te asegura que estás tratando con la empresa real.',
            },
         ],
      },
      {
         heading: 'Lo que muestran las cifras sobre robo de datos y extorsión',
         blocks: [
            {
               type: 'paragraph',
               text: 'Los números vienen de fuentes distintas y miden cosas distintas: reportes, apps identificadas y personas no son lo mismo.',
            },
            {
               type: 'unorderedList',
               items: [
                  '**Ciudad de México, reportes a la policía:** del 1 de enero al 19 de febrero de 2026, la Policía Cibernética de la SSC recibió 14,145 reportes. De ellos, 41.4% tenía que ver con montadeudas, según [Reforma](https://www.reforma.com/lideran-montadeudas-alertas-de-ciberdelitos/ar3158565).',
                  '**Reportes a un organismo ciudadano:** desde 2020, el Consejo Ciudadano para la Seguridad y Justicia de la CDMX ha recibido 51,325 reportes de personas que pidieron préstamos en estas apps, según [Infobae](https://www.infobae.com/mexico/2026/08/20/alertan-por-montadeudas-en-el-regreso-a-clases-de-cdmx-62-de-los-casos-reporto-amenazas/) (20 de agosto de 2026). En 62% de los casos hubo amenazas o insultos, en 15% los amenazaron con exhibir su información privada y en 6% les cobraron a sus contactos.',
                  '**Apps identificadas:** con corte al 25 de agosto de 2026, la [lista del Consejo Ciudadano](https://www.consejociudadanomx.org/contenido/lista-de-apps-de-montadeudas-2026) suma 399 apps con 10 o más reportes desde 2021.',
               ],
            },
            {
               type: 'paragraph',
               text: 'Los porcentajes del Consejo Ciudadano muestran el camino: primero la app junta tus datos y después los usa para presionarte. Si te pasó, no eres el único. Hay miles de reportes.',
            },
         ],
      },
      {
         heading: 'Señales de alerta en las apps montadeudas antes de aceptar un préstamo',
         blocks: [
            {
               type: 'paragraph',
               text: 'Con base en las alertas de la SSC y la Condusef, revisa esto antes de dar cualquier dato:',
            },
            {
               type: 'unorderedList',
               items: [
                  'La app pide acceso a tus contactos, tu galería o tus archivos, aunque no los necesite para prestarte.',
                  'Te pide tu INE y una selfie por WhatsApp o desde un enlace que te llegó por mensaje.',
                  'Te ofrece dinero en minutos, sin revisar tu historial de crédito y sin contrato.',
                  'Te cobra un pago por adelantado para "liberar" o "activar" el préstamo, o te pide depositar en una cuenta personal.',
                  'Sus datos no coinciden con los del [SIPRES de la Condusef](https://webapps.condusef.gob.mx/SIPRES/jsp/pub/index.jsp), el registro donde puedes buscar a las financieras.',
               ],
            },
            {
               type: 'paragraph',
               text: 'No aparecer en el SIPRES no prueba que haya un delito. Estar registrada tampoco garantiza que la empresa cobre de buena forma. En esta guía puedes ver más señales para [identificar apps montadeudas antes de descargarlas](/blog/como-identificar-apps-montadeudas/).',
            },
         ],
      },
      {
         heading: 'Qué hacer si sospechas robo de identidad o extorsión',
         blocks: [
            { type: 'paragraph', text: 'Lo básico, en este orden:' },
            {
               type: 'orderedList',
               items: [
                  '**Guarda evidencias:** capturas de pantalla, audios, números de teléfono y comprobantes de pago. La SSC lo recomienda para cualquier denuncia.',
                  '**Si hay peligro inmediato, llama al 911.** Para reportar extorsión o fraude digital, marca al **088** (Policía Cibernética de la Guardia Nacional). Si vives en la CDMX, también puedes acudir a la Policía Cibernética de la SSC: 55 5242 5100, extensión 5086, o policia.cibernetica@ssc.cdmx.gob.mx. El Consejo Ciudadano atiende en el 55 5533 5533; es un organismo ciudadano, no una autoridad.',
                  '**Si alguien usó tu identidad para sacar un crédito,** avisa a la financiera y presenta una denuncia, como recomienda la Policía Cibernética de la SSC. Si la financiera no te resuelve, puedes presentar una reclamación ante la Condusef.',
                  '**Revisa los permisos de la app en tu celular,** cambia tus contraseñas y activa la verificación en dos pasos.',
                  'Avisa a tus contactos para que no contesten amenazas ni hagan depósitos.',
               ],
            },
            {
               type: 'paragraph',
               text: 'Hay leyes que te protegen. La Ley General contra la Extorsión se publicó en el DOF el 28 de noviembre de 2025. El artículo 284 Bis del Código Penal Federal castiga la cobranza extrajudicial ilegal. La Ley Federal de Protección de Datos Personales en Posesión de los Particulares (DOF 20 de marzo de 2025) te da derechos sobre tus datos, y hoy la autoridad encargada es la Secretaría Anticorrupción y Buen Gobierno. Una autoridad o un abogado puede decirte qué aplica en tu caso.',
            },
            {
               type: 'paragraph',
               text: 'Aquí tienes los pasos completos para [denunciar a una app montadeudas](/blog/como-denunciar-montadeudas/) y lo que conviene hacer [si ya descargaste una app montadeudas](/blog/que-hacer-si-descargaste-app-montadeudas/).',
            },
         ],
      },
   ],
   // [SEO28]-[SEO30]: H2 + una H3 por pregunta; alimentan también el FAQPage.
   faqHeading: 'Preguntas frecuentes',
   faqs: [
      {
         q: '¿Puedo denunciar ante la policía cibernética si me extorsionan con mis datos?',
         a: 'Sí. Puedes reportar al 088 o, en la CDMX, a la Policía Cibernética de la SSC. En muchos estados hay una unidad parecida dentro de la secretaría de seguridad. Lleva tus evidencias ordenadas por fecha. Reportar no garantiza un resultado concreto, pero deja registro de lo que pasó.',
      },
      {
         q: 'Ya mandé mi INE y una selfie, ¿qué hago?',
         a: 'Revisa con frecuencia tus cuentas y tu historial de crédito para detectar créditos que no pediste. Si encuentras alguno, avisa a la institución y denuncia. En esta guía explicamos [cómo acudir a la Condusef por casos de montadeudas](/blog/condusef-montadeudas/). Si no sabes por dónde empezar, MOVAPP es una de varias opciones de orientación gratuita sobre estos casos.',
      },
   ],
   closingSections: [
      {
         blocks: [
            {
               type: 'paragraph',
               text: 'Si hoy tienes abierta una app de préstamos, entra a la configuración de tu celular y quítale el acceso a tus contactos y a tu galería. Después guarda capturas de todo lo que te hayan enviado.',
            },
         ],
      },
   ],
   // La ficha no define relacionados: los 4 artículos que enlaza el cuerpo.
   related: [
      'como-identificar-apps-montadeudas',
      'como-denunciar-montadeudas',
      'que-hacer-si-descargaste-app-montadeudas',
      'condusef-montadeudas',
   ],
};

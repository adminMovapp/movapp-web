// "Lo que advierten la Policía Cibernética y Condusef sobre las montadeudas"
// (2026-12-23). Fuente: "2026-12-23_montadeudas_IT" (ficha SEO + texto
// editorial íntegro + comentarios [SEO1]-[SEO27] + schema). Copy verbatim:
// H1/H2, <strong>, la lista OL y los enlaces tal cual los marcan los
// comentarios (las 7 URLs externas, reconstruidas donde el PDF las parte en
// dos líneas, se comprobaron: todas responden 200).
//
// - Noticia: @type "NewsArticle", como pide el schema de la ficha. Headline y
//   breadcrumb = H1 (default de seoArticle); el title SEO es distinto.
// - Sin preguntas frecuentes (el esquema de la ficha no trae H3).
// - "keywords" del schema de la ficha: generateBlogPostingSchema no emite
//   esa propiedad para ningún artículo (Google no la usa).
// - La caja "Sobre el autor" ([SEO27]) es la firma que el sitio ya pinta al
//   final (AuthorSignature: nombre · cargo); authorBio lleva solo el resto
//   del texto de la ficha para no repetir nombre y cargo.
// - ALT de portada: la ficha trae el nombre del archivo ("Montadeudas_ las
//   alertas más recientes 1200x630"); se usa sin las medidas y con los dos
//   puntos que el "_" reemplazó en el nombre del archivo.
import type { SeoArticleInput } from '@constants/blogArticles.ts';

export const MONTADEUDAS_ALERTAS_ARTICLE: SeoArticleInput = {
   slug: 'montadeudas',
   title: 'Lo que advierten la Policía Cibernética y Condusef sobre las montadeudas',
   metaTitle: 'Las alertas más recientes sobre montadeudas en México',
   metaDescription:
      'Policía Cibernética de la SSC y Condusef alertaron en nov. y dic. de 2026 sobre préstamos fraudulentos. Qué dijeron y cómo reportar a los montadeudas.',
   author: 'Erik Mann',
   publishDate: 'Diciembre 23, 2026',
   modifiedAt: '2026-12-23',
   heroAlt: 'Montadeudas: las alertas más recientes',
   schemaType: 'NewsArticle',
   sections: [
      {
         blocks: [
            {
               type: 'paragraph',
               text: 'Si te llegó un aviso sobre montadeudas, fíjate primero en la fecha. La alerta de la Policía Cibernética de la SSC de la Ciudad de México que más se comparte salió el **6 de octubre de 2025**, hace más de un año. Las más recientes son de finales de 2026: las recomendaciones de la Policía Cibernética de la SSC del 3 de diciembre para la temporada de aguinaldos y el comunicado 147 de Condusef, del 9 de diciembre. Las dos piden lo mismo: no depositar dinero por adelantado para recibir un préstamo y revisar en el registro oficial a quién le estás pidiendo el crédito.',
            },
         ],
      },
      {
         heading: 'Qué advirtieron la Policía Cibernética y Condusef a finales de 2026',
         blocks: [
            {
               type: 'paragraph',
               text: 'El 3 de diciembre de 2026, la Unidad de Policía Cibernética de la SSC publicó [recomendaciones para proteger el aguinaldo y las cuentas bancarias](https://ssc.cdmx.gob.mx/comunicacion/nota/COM3150-03-12-2026). Recomienda usar solo apps bancarias oficiales, no dar contraseñas, NIP ni códigos de verificación por llamada o mensaje y revisar seguido tus movimientos. También pide que **no hagas depósitos anticipados para recibir supuestos préstamos o beneficios económicos**.',
            },
            {
               type: 'paragraph',
               text: 'El 28 de noviembre, la SSC sacó una [tarjeta informativa sobre préstamos exprés y la extorsión "gota a gota"](https://ssc.cdmx.gob.mx/comunicacion/nota/TI322-28-11-2026). Ese aviso trata de los préstamos que se ofrecen con volantes, tarjetas en locales o redes sociales y que prometen dinero en minutos, sin revisar el buró de crédito, sin aval y sin contrato. No es lo mismo que una app, pero el gancho se parece: dinero fácil hoy, presión después.',
            },
            {
               type: 'paragraph',
               text: 'Condusef, por su parte, informó en su [comunicado 147 del 9 de diciembre de 2026](https://www.condusef.gob.mx/documentos/prensa/Comunicado%20147.pdf) que, solo en noviembre de 2026, **12 instituciones financieras registradas** le avisaron que alguien estaba usando su nombre o su logo para engañar a personas que buscaban crédito. Recomienda revisar que la institución exista y que sus datos coincidan, no depositar a cuentas personales y desconfiar de cualquier cobro para "liberar" o "activar" un préstamo.',
            },
         ],
      },
      {
         heading: 'De cuándo es la alerta sobre apps montadeudas que circula',
         blocks: [
            {
               type: 'paragraph',
               text: 'El aviso que muchas personas reenvían es el [comunicado 2881 de la SSC](https://www.ssc.cdmx.gob.mx/comunicacion/nota/COM2881-06-10-25), del 6 de octubre de 2025. Ahí la Policía Cibernética explicó cómo funcionan estas apps. Ofrecen crédito inmediato, sin buró y con pocos requisitos. Ya instaladas en el celular, piden acceso a contactos, cámara, galería y ubicación.',
            },
            {
               type: 'paragraph',
               text: 'Según ese comunicado, luego depositan menos de lo prometido, cobran intereses excesivos y dan plazos muy cortos. Si la persona no alcanza a pagar, empieza el acoso digital: difamación, fotos manipuladas y amenazas, contra quien pidió el préstamo y también contra sus contactos.',
            },
            {
               type: 'paragraph',
               text: 'En 2026 el problema seguía. La SSC informó el [24 de febrero de 2026](https://www.ssc.cdmx.gob.mx/comunicacion/nota/COM546-24-02-2026) que, **del 1 de enero al 19 de febrero de 2026, recibió 5,861 reportes por montadeudas** en la Ciudad de México. Según El Universal, fueron el tipo de ciberdelito más reportado en ese periodo, de un total de 14,145 reportes. Ojo con lo que mide esa cifra: son reportes en la capital, no personas afectadas ni casos de todo el país.',
            },
         ],
      },
      {
         heading: 'Por qué preocupan los permisos que piden las apps montadeudas',
         blocks: [
            {
               type: 'paragraph',
               text: 'Cuando aceptas los permisos de una app de préstamo, a veces le estás dando mucho más que tus datos de contacto. La revista de Condusef explicó en julio de 2026, en su nota "[Créditos desde el celular](https://revista.condusef.gob.mx/destacados-del-mes/2026/07/creditos-desde-el-celular/)", que al aceptar esos permisos muchas veces también se autoriza el acceso a contactos, fotos, ubicación y otra información del teléfono.',
            },
            {
               type: 'paragraph',
               text: 'En la práctica, por eso tu jefa, tu hermano o un compañero de la escuela de tus hijos pueden recibir un mensaje con tu nombre y una foto alterada. La app nunca tuvo que pedirles nada a ellos: sus números ya estaban en tu agenda. Si quieres revisar las señales antes de instalar una app, hay una guía sobre [cómo identificar apps montadeudas por sus permisos y su forma de cobrar](/blog/como-identificar-apps-montadeudas/).',
            },
            {
               type: 'paragraph',
               text: 'Hay leyes que tocan estas conductas. El artículo 284 Bis del Código Penal Federal sanciona la cobranza extrajudicial ilegal. La Ley General contra la Extorsión se publicó en el DOF el 28 de noviembre de 2025. Y la Ley Federal de Protección de Datos Personales en Posesión de los Particulares, reformada en marzo de 2025, ahora la aplica la Secretaría Anticorrupción y Buen Gobierno y ya no el INAI. Si alguna aplica a tu caso, lo determina la autoridad que investigue.',
            },
         ],
      },
      {
         heading: 'Qué hace la Policía Cibernética y cómo hacer tu reporte',
         blocks: [
            {
               type: 'paragraph',
               text: 'En su aviso de 2025, la SSC mencionó por separado varias vías: Condusef, Profeco, la Policía Cibernética y el Ministerio Público. Reportar ante la Policía Cibernética no es lo mismo que presentar una denuncia penal. La denuncia formal, la que abre una investigación, se presenta ante el Ministerio Público o la fiscalía de tu estado. En sus balances, la SSC cuenta estos casos como "reportes atendidos", pero no explica públicamente qué pasa después con cada uno. Cuando reportes, guarda el folio o comprobante que te den y pregunta cómo darle seguimiento.',
            },
            { type: 'paragraph', text: 'Estos son los pasos básicos:' },
            {
               type: 'orderedList',
               items: [
                  '**Guarda evidencia antes de borrar nada**: capturas de los mensajes con número, fecha y hora, y lo que hayan recibido tus contactos.',
                  '**Haz tu reporte**: en la CDMX, a la Policía Cibernética de la SSC al 55 5242 5100 ext. 5086 o en policia.cibernetica@ssc.cdmx.gob.mx. Fuera de la capital, al 088 de la Policía Cibernética de la Guardia Nacional.',
                  'Si quieres que se investigue, presenta la denuncia ante el Ministerio Público o la fiscalía de tu estado.',
                  'Si la empresa aparece en el [SIPRES de Condusef](https://webapps.condusef.gob.mx/SIPRES/jsp/pub/index.jsp), también puedes acudir a Condusef. Estar registrada no garantiza buenas prácticas, y no aparecer no prueba por sí solo un delito.',
                  '**Si hay peligro inmediato, llama al 911.** El Consejo Ciudadano (55 5533 5533) también orienta; es un organismo ciudadano, no una autoridad.',
               ],
            },
            {
               type: 'paragraph',
               text: 'La guía sobre [cómo denunciar a los montadeudas, paso a paso y por estado](/blog/como-denunciar-montadeudas/) explica cada vía con más detalle. Si tu duda es qué puede hacer Condusef, revisa [qué puede y qué no puede hacer Condusef con estas apps](/blog/condusef-montadeudas/).',
            },
         ],
      },
      {
         heading: 'Si ya descargaste una app montadeudas',
         blocks: [
            {
               type: 'paragraph',
               text: 'En su aviso de octubre de 2025, la SSC recomendó a quien ya es víctima desinstalar la app, cambiar sus contraseñas, documentar las pruebas y presentar la denuncia. En el mismo texto dijo que ceder ante las amenazas o hacer pagos indebidos no detiene el acoso. Qué hacer con el préstamo es otra decisión, y depende de tu caso.',
            },
            {
               type: 'paragraph',
               text: 'Haber pedido un préstamo no te convierte en culpable de lo que te hagan después. Mucha gente llega a estas apps por una urgencia real, un fin de mes o una medicina. Si tus contactos empiezan a recibir mensajes, avisarles antes que la app les ayuda a no responder ni dar datos. MOVAPP reúne en una sola página [qué hacer si ya descargaste una app montadeudas](/blog/que-hacer-si-descargaste-app-montadeudas/), con los pasos en orden.',
            },
            {
               type: 'paragraph',
               text: 'Si hoy solo puedes hacer una cosa, toma capturas de todos los mensajes y llamadas, con fecha y hora, y guárdalas fuera del celular. Con eso puedes hacer tu reporte al 088 o, si vives en la CDMX, a la Policía Cibernética de la SSC.',
            },
         ],
      },
   ],
   // La ficha no define relacionados: los 4 artículos que enlaza el cuerpo.
   related: [
      'como-identificar-apps-montadeudas',
      'como-denunciar-montadeudas',
      'condusef-montadeudas',
      'que-hacer-si-descargaste-app-montadeudas',
   ],
};

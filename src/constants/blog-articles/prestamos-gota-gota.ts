// "La SSC de CDMX alerta sobre la extorsión con préstamos gota a gota"
// (2026-12-30). Fuente: "2026-12-30_prestamos-gota-gota_IT" (ficha SEO +
// texto editorial íntegro + comentarios [SEO1]-[SEO32] + schema). Copy
// verbatim: H1/H2/H3, <strong>, listas UL/OL y los enlaces tal cual los
// marcan los comentarios (URLs externas reconstruidas donde el PDF las parte
// en dos líneas).
//
// - Noticia: @type "NewsArticle", como pide el schema de la ficha. Headline y
//   breadcrumb = H1 (default de seoArticle); el title SEO es distinto.
// - "keywords" del schema de la ficha: generateBlogPostingSchema no emite
//   esa propiedad para ningún artículo (Google no la usa).
// - La caja "Sobre el autor" ([SEO32]) es la firma que el sitio ya pinta al
//   final (AuthorSignature); ver authorBio en blogArticles.ts.
// - El párrafo final ("Si te ofrecieron uno de estos préstamos…") va DESPUÉS
//   de las preguntas frecuentes en la ficha: por eso vive en
//   closingSections, sin H2.
import type { SeoArticleInput } from '@constants/blogArticles.ts';

export const PRESTAMOS_GOTA_GOTA_ARTICLE: SeoArticleInput = {
   slug: 'prestamos-gota-gota',
   title: 'La SSC de CDMX alerta sobre la extorsión con préstamos gota a gota',
   metaTitle: 'Qué alertó la SSC de CDMX sobre los préstamos gota a gota',
   metaDescription:
      'La SSC de CDMX alertó el 28 de noviembre de 2026 sobre préstamos gota a gota que terminan en extorsión. Cómo operan, señales y a dónde pedir ayuda.',
   author: 'Erik Mann',
   publishDate: 'Diciembre 30, 2026',
   modifiedAt: '2026-12-30',
   heroAlt: 'Préstamos gota a gota: qué alertó la SSC de CDMX sobre esta extorsión',
   schemaType: 'NewsArticle',
   sections: [
      {
         blocks: [
            {
               type: 'paragraph',
               text: 'Los préstamos gota a gota son créditos informales. Te dan el dinero en minutos, sin contrato y sin revisar tu buró, y luego te lo cobran en cuotas diarias o semanales. El 28 de noviembre de 2026, la Secretaría de Seguridad Ciudadana (SSC) de la Ciudad de México advirtió que este esquema puede terminar en extorsión: con cualquier retraso, la deuda crece hasta que ya no se puede pagar, y empiezan las amenazas en persona y por teléfono. Aquí encuentras qué dijo la autoridad, cómo reconocer a estos prestamistas y a qué números llamar si ya te están presionando.',
            },
         ],
      },
      {
         heading: 'Qué alertó la SSC sobre los préstamos gota a gota',
         blocks: [
            {
               type: 'paragraph',
               text: 'El aviso salió como [tarjeta informativa de la SSC del 28 de noviembre de 2026](https://ssc.cdmx.gob.mx/comunicacion/nota/TI322-28-11-2026). Según la dependencia, hay personas y "presuntas organizaciones crediticias" que prestan dinero en efectivo o por transferencia con condiciones engañosas. Te dicen que los intereses serán bajos, pero si te atrasas, el saldo se infla. Eso golpea la economía de las familias y hasta el patrimonio de los negocios.',
            },
            {
               type: 'paragraph',
               text: 'El 14 de diciembre de 2026 la SSC volvió a hablar del tema, según [UnoTV](https://www.unotv.com/estados/ciudad-de-mexico/alertan-en-cdmx-por-prestamos-ofrecidos-en-volantes/) y [Publimetro](https://www.publimetro.com.mx/noticias/2026/12/14/dinero-facil-que-termina-en-extorsion-ssc-alerta-por-prestamos-gota-a-gota-en-cdmx/). Esta vez incluyó los préstamos que se ofrecen por volantes, visitas a negocios, llamadas, mensajes, redes sociales y aplicaciones. También pidió no dar anticipos y no instalar apps desconocidas que piden acceso a tus contactos, fotos y archivos.',
            },
         ],
      },
      {
         heading: 'Cómo opera el esquema gota a gota',
         blocks: [
            {
               type: 'paragraph',
               text: 'Un ejemplo: alguien deja una tarjeta en la tiendita o en el puesto de comida y ofrece 5,000 pesos "hoy mismo", sin aval y sin papeles. La cuota diaria se ve pequeña, como si fuera fácil de pagar con lo que entra en el día. Según la SSC, esos cobros diarios o semanales con tasas que parecen bajas **en realidad esconden intereses usureros**.',
            },
            {
               type: 'paragraph',
               text: 'Antes de darte el dinero, el prestamista suele pedirte fotos de tu identificación, un comprobante de domicilio y fotos del interior de tu casa o tu local. La SSC recomienda no entregarle nada de eso a cobradores informales. Con esa información saben dónde encontrarte y a quién presionar.',
            },
            {
               type: 'paragraph',
               text: 'Si te atrasas o reclamas el monto, empieza la presión. La alerta menciona amenazas, intimidación en persona y acoso por teléfono. Si ya te pasó que llegaron a tu puerta, en esta nota explicamos [qué hacer si los cobradores van a tu casa](/blog/montadeudas-van-a-tu-casa/).',
            },
         ],
      },
      {
         heading: 'Qué tienen que ver la usura y la extorsión con las montadeudas',
         blocks: [
            {
               type: 'paragraph',
               text: 'Se le llama usura a cobrar intereses muy por encima de lo razonable, aprovechándose de que la otra persona necesita el dinero. La extorsión empieza cuando alguien usa amenazas o intimidación para sacarte dinero. En México existe la Ley General contra la Extorsión (DOF, 28 de noviembre de 2025), y el artículo 284 Bis del Código Penal Federal castiga la cobranza extrajudicial ilegal. Qué delito encaja en tu caso lo decide el Ministerio Público con las pruebas que presentes.',
            },
            {
               type: 'paragraph',
               text: 'El gota a gota de calle y las apps montadeudas funcionan con la misma lógica: dinero rápido, condiciones poco claras y cobranza con miedo. El Consejo Ciudadano para la Seguridad y Justicia de la CDMX [informó el 19 de agosto de 2026](https://consejociudadanomx.org/contenido/advierte-consejo-ciudadano-por-riesgo-de-montadeudas-en-temporada-de-regreso-a-clases) que desde 2020 había recibido **51,325 reportes relacionados con montadeudas**. En el 62% de ellos, la gente denunció amenazas o insultos al cobrar. Son reportes, no personas distintas, y corresponden sobre todo a préstamos por aplicación. Para distinguirlas, revisa [cómo identificar una app montadeudas](/blog/como-identificar-apps-montadeudas/).',
            },
            {
               type: 'paragraph',
               text: 'A nivel nacional, la extorsión en general va en aumento. Según el análisis de [Coparmex con datos del SESNSP](https://coparmex.org.mx/la-extorsion-crece-en-18-entidades-y-se-consolida-como-el-delito-que-mas-aumenta-en-el-pais/), entre enero y octubre de 2026 hubo **11,058 víctimas de extorsión en México**, 15.7% más que en el mismo periodo de 2025. Esa cifra suma extorsiones consumadas e intentos de todo tipo, no solo las ligadas a préstamos. Coparmex también cita al INEGI: la cifra negra de este delito llega a 97.5%, o sea que casi ningún caso se denuncia.',
            },
         ],
      },
      {
         heading: 'Señales de riesgo antes de aceptar dinero de prestamistas',
         blocks: [
            {
               type: 'paragraph',
               text: 'Estas son señales para frenarte y revisar antes de aceptar, basadas en las recomendaciones de la SSC:',
            },
            {
               type: 'unorderedList',
               items: [
                  'Te ofrecen dinero en minutos, sin contrato, sin aval y sin consultar tu buró, por volante, tarjeta, mensaje o redes sociales.',
                  'Te cobran a diario o cada semana con una tasa "baja", pero nadie te da por escrito cuánto vas a pagar en total.',
                  'Te piden fotos de tu INE, de tu domicilio o del interior de tu casa o negocio.',
                  'Te piden un depósito por adelantado para "liberar" el préstamo.',
                  'La app pide permiso para ver tus contactos, tus fotos o tus archivos.',
                  'No te pueden dar el nombre legal de la empresa ni un domicilio.',
               ],
            },
            {
               type: 'paragraph',
               text: 'Antes de contratar, la SSC sugiere buscar a la empresa en el [SIPRES de la Condusef](https://webapps.condusef.gob.mx/SIPRES/jsp/pub/index.jsp) y en el [Buró de Entidades Financieras](https://www.buro.gob.mx/), donde aparecen las quejas y sanciones de cada entidad. Que no aparezca no prueba que cometa un delito, y que esté registrada no garantiza que cobre bien. Si quieres saber qué puede hacer esta autoridad, revisa [qué hace la Condusef ante las montadeudas](/blog/condusef-montadeudas/).',
            },
         ],
      },
      {
         heading: 'A dónde acudir si ya te amenazan',
         blocks: [
            {
               type: 'paragraph',
               text: 'La SSC pide algo concreto: **no enfrentes a los cobradores**, aunque lleguen a tu casa o a tu negocio. No respondas a provocaciones y no compartas datos personales, bancarios ni contraseñas.',
            },
            {
               type: 'orderedList',
               items: [
                  '**Si hay peligro inmediato, llama al 911** o pide ayuda al policía más cercano.',
                  '**Guarda pruebas:** mensajes, audios, números de teléfono y comprobantes de pago, como sugiere la SSC.',
                  'En CDMX, la SSC dio la línea **55 5242 5034**. Es de la [Dirección General de Atención a Casos de Secuestro y Extorsión](https://www.ssc.cdmx.gob.mx/organizacion-policial/subsecretaria-de-inteligencia-e-investigacion-policial/direccion-general-de-atencion-casos-de-secuestro-y-extorsion) y atiende las 24 horas.',
                  'Para denunciar sin dar tu nombre en CDMX está el [089 del C5](https://c5.cdmx.gob.mx/canales-de-atencion-emergencias/089-denuncia-anonima). En otros estados puedes llamar al 088 de la Guardia Nacional.',
                  'Si el acoso llega por apps o redes, en CDMX puedes contactar a la Policía Cibernética de la SSC: 55 5242 5100 ext. 5086 o policia.cibernetica@ssc.cdmx.gob.mx. El Consejo Ciudadano (55 5533 5533) es un organismo ciudadano, no una autoridad, y también da orientación.',
               ],
            },
            {
               type: 'paragraph',
               text: 'La denuncia formal se presenta ante el Ministerio Público o la fiscalía de tu estado. En esta guía explicamos [cómo denunciar paso a paso](/blog/como-denunciar-montadeudas/).',
            },
         ],
      },
   ],
   // [SEO29]-[SEO31]: H2 + una H3 por pregunta; alimentan también el FAQPage.
   faqHeading: 'Preguntas frecuentes',
   faqs: [
      {
         q: '¿En qué se diferencia un préstamo gota a gota de un crédito formal?',
         a: 'Un crédito formal te da un contrato con la tasa, las comisiones y el costo total. Además, la empresa tiene una razón social que puedes buscar ante la Condusef. En el gota a gota, por lo general, no hay papeles, los cobros son diarios o semanales y el saldo cambia según lo decida el prestamista.',
      },
      {
         q: '¿Un prestamista gota a gota puede presentarse en mi domicilio?',
         a: 'La SSC reporta casos de intimidación en persona en casas y negocios. Si pasa, no abras ni discutas, toma nota de la hora, las placas o cualquier detalle, y llama al 911 si te sientes en peligro.',
      },
   ],
   closingSections: [
      {
         blocks: [
            {
               type: 'paragraph',
               text: 'Si te ofrecieron uno de estos préstamos o ya te están cobrando con amenazas, guarda hoy mismo cada mensaje y número, y llama a la línea de la SSC o al 089 para que te orienten sobre la denuncia. Si la deuda viene de una aplicación, MOVAPP es una de las opciones de orientación gratuitas, junto con las autoridades de esta lista.',
            },
         ],
      },
   ],
   // La ficha no define relacionados: los 4 artículos que enlaza el cuerpo.
   related: [
      'montadeudas-van-a-tu-casa',
      'como-identificar-apps-montadeudas',
      'condusef-montadeudas',
      'como-denunciar-montadeudas',
   ],
};

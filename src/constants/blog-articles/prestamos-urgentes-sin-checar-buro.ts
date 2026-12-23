// "Qué revisar antes de pedir préstamos urgentes sin checar buró en Navidad"
// (2026-12-22). Fuente: "2026-12-22_prestamos-urgentes-sin-checar-buro_IT"
// (ficha SEO + texto editorial íntegro + comentarios [SEO1]-[SEO29] +
// schema). Copy verbatim: H1/H2/H3, <strong>, listas UL/OL y los enlaces tal
// cual los marcan los comentarios (las 6 URLs externas, reconstruidas donde
// el PDF las parte en dos líneas, se comprobaron: todas responden 200).
//
// - Temporada: @type "BlogPosting" (default), como pide el schema de la
//   ficha. Headline y breadcrumb = H1; el title SEO es distinto.
// - Autora: "Mtra. Dalia Balderas" es el signatureName del perfil
//   dalia-balderas, así que firma y Person (nombre completo y "Chief
//   Psychology Officer (CPO)", como en la ficha) salen solos de authors.ts.
// - "keywords" del schema de la ficha: generateBlogPostingSchema no emite
//   esa propiedad para ningún artículo (Google no la usa).
// - La caja "Sobre la autora" ([SEO29]) es la firma que el sitio ya pinta
//   al final (AuthorSignature: nombre · cargo); authorBio lleva solo el resto
//   del texto de la ficha para no repetir el nombre.
// - El párrafo final ("Antes de aceptar cualquier préstamo urgente…") va
//   DESPUÉS de las preguntas frecuentes en la ficha: por eso vive en
//   closingSections, sin H2.
// - ALT de portada: la ficha trae el nombre del archivo ("… 1200x630"); se
//   usa sin las medidas.
import type { SeoArticleInput } from '@constants/blogArticles.ts';

export const PRESTAMOS_URGENTES_ARTICLE: SeoArticleInput = {
   slug: 'prestamos-urgentes-sin-checar-buro',
   title: 'Qué revisar antes de pedir préstamos urgentes sin checar buró en Navidad',
   metaTitle: '¿Préstamos urgentes sin checar buró? Cuidado en Navidad',
   metaDescription:
      '¿Buscas préstamos urgentes sin checar buró en Navidad? Conoce las señales de alerta de SSC y Condusef y dónde verificar antes de aceptar un crédito.',
   author: 'Mtra. Dalia Balderas',
   publishDate: 'Diciembre 22, 2026',
   modifiedAt: '2026-12-22',
   heroAlt: 'Préstamos urgentes sin checar buró en Navidad',
   sections: [
      {
         blocks: [
            {
               type: 'paragraph',
               text: 'Si buscas préstamos urgentes sin checar buró para salir con los gastos de diciembre, revisa una cosa antes de descargar cualquier app. Esa promesa es una de las señales que la Secretaría de Seguridad Ciudadana (SSC) de la Ciudad de México pidió tomar con cautela en su alerta del 28 de noviembre de 2026. Una oferta rápida no siempre termina mal. Aun así, hay formas sencillas de saber con quién estás tratando antes de darle tus datos o tu teléfono.',
            },
         ],
      },
      {
         heading: 'Qué advirtió la SSC sobre los préstamos urgentes sin checar buró',
         blocks: [
            {
               type: 'paragraph',
               text: 'El 28 de noviembre de 2026, la SSC publicó una [tarjeta informativa sobre préstamos exprés y extorsión "gota a gota"](https://ssc.cdmx.gob.mx/comunicacion/nota/TI322-28-11-2026). Describe ofertas de dinero inmediato, en efectivo o por transferencia, con intereses que al principio parecen bajos. Con cualquier retraso, la deuda crece hasta que ya no se puede pagar, y llegan las amenazas, las visitas para intimidar y el acoso por teléfono.',
            },
            {
               type: 'paragraph',
               text: 'Entre sus recomendaciones, la SSC pide evitar los préstamos anunciados en volantes, tarjetas o redes sociales que prometen **dinero en minutos sin revisar buró, sin aval y sin contrato formal**. También recomienda no entregar fotos de tu identificación, de tu comprobante de domicilio ni del interior de tu casa o negocio. El 14 de diciembre de 2026, [Publimetro retomó la alerta de la SSC](https://www.publimetro.com.mx/noticias/2026/12/14/dinero-facil-que-termina-en-extorsion-ssc-alerta-por-prestamos-gota-a-gota-en-cdmx/) y sumó dos puntos: desconfiar de las aplicaciones no reguladas que piden acceso a contactos, fotos y archivos, y no hacer depósitos por adelantado para recibir un préstamo.',
            },
         ],
      },
      {
         heading: 'Por qué diciembre aprieta el bolsillo y la prisa',
         blocks: [
            {
               type: 'paragraph',
               text: 'En diciembre se juntan las posadas, los regalos, la cena y los viajes, y a quienes les toca, el aguinaldo. Con tanto dinero en movimiento también se mueven los engaños. El 15 de diciembre de 2026, el Consejo Ciudadano para la Seguridad y Justicia de la CDMX lanzó una alerta preventiva por fraudes en esta temporada, según [Excélsior](https://www.excelsior.com.mx/ciudad-de-mexico/alertan-incremento-fraudes-temporada-decembrina). El organismo contó **66,585 reportes de fraude entre 2019 y 2026**, y el 53% se cometió por teléfono. Son fraudes de todo tipo, no solo de préstamos.',
            },
            {
               type: 'paragraph',
               text: 'Hay quien no recibe aguinaldo y hay a quien no le alcanza. Para esa persona, un anuncio que dice "depósito hoy, sin revisar tu historial" suena a alivio. Las ofertas abusivas se aprovechan justo de esa prisa: un monto "preaprobado" que vence en minutos o una promoción que dura "solo hoy".',
            },
         ],
      },
      {
         heading: 'Qué significa "sin checar buró" y por qué conviene leerlo como señal',
         blocks: [
            {
               type: 'paragraph',
               text: 'Checar buró es revisar tu historial crediticio, o sea, cómo has pagado otros créditos. Las financieras formales suelen hacerlo para calcular cuánto puedes pagar sin ahogarte. En su artículo de septiembre de 2026, la [Revista Proteja su Dinero de la Condusef](https://revista.condusef.gob.mx/credito/2026/09/que-el-credito-facil-no-te-saque-un-grito/) advierte que te autoricen un crédito no quiere decir que puedas pagarlo con comodidad. También señala que los trámites rápidos, junto con cierta publicidad, pueden llevar a endeudarse de más.',
            },
            {
               type: 'paragraph',
               text: 'No revisar el buró tampoco convierte a nadie en delincuente. Hay instituciones formales con productos para personas sin historial. Pero si lo que más te venden es "sin buró, sin requisitos, en minutos", pregúntate cómo van a saber si podrás pagar y qué te piden a cambio. En los casos de montadeudas, muchas veces la garantía acaba siendo tu teléfono: tus contactos, tu galería y tus fotos.',
            },
            {
               type: 'paragraph',
               text: 'Los montos suelen ser pequeños. El 19 de agosto de 2026, el [Consejo Ciudadano informó](https://consejociudadanomx.org/contenido/advierte-consejo-ciudadano-por-riesgo-de-montadeudas-en-temporada-de-regreso-a-clases) que desde 2020 había recibido **51,325 reportes relacionados con montadeudas**. En el 62% se mencionaron amenazas o insultos durante la cobranza, y el 30% de los préstamos fue de hasta mil pesos. Son reportes recibidos por ese organismo, no el total de personas afectadas en el país.',
            },
         ],
      },
      {
         heading: 'Señales de alerta antes de descargar o aceptar',
         blocks: [
            { type: 'paragraph', text: 'Si ves una o varias de estas señales, detente antes de aceptar:' },
            {
               type: 'unorderedList',
               items: [
                  'Te prometen el depósito en minutos sin revisar nada y sin un contrato que puedas leer.',
                  'Te piden pagar algo por adelantado (una "comisión", un "seguro" o la "apertura") antes de darte el dinero.',
                  'La app pide permiso para ver tus contactos, tus fotos o tus archivos.',
                  'Te ofrecen pagos diarios o semanales con una tasa que parece bajísima.',
                  'Te piden fotos de tu INE, de tu casa o de tu negocio por mensaje.',
                  'No te dicen cuánto pagarás en total, ni el plazo, ni el CAT (Costo Anual Total).',
                  'El nombre o el logo se parecen mucho a los de una financiera conocida, pero no son iguales.',
               ],
            },
            {
               type: 'paragraph',
               text: 'La última señal es más común de lo que parece. En su [comunicado 138 del 10 de noviembre de 2026](https://www.condusef.gob.mx/documentos/prensa/Comunicado%20138.pdf), la Condusef informó que **15 instituciones registradas reportaron en octubre de 2026 que alguien usó su nombre sin permiso** para atraer a personas que buscaban crédito. Uno de los casos fue una app con logotipos y colores casi idénticos a los de una financiera real. En esta guía hay más pistas para [identificar una app montadeudas antes de instalarla](/blog/como-identificar-apps-montadeudas/).',
            },
         ],
      },
      {
         heading: 'Antes de decidir, qué revisar y dónde informarte con calma',
         blocks: [
            { type: 'paragraph', text: 'Diez minutos de revisión pueden ahorrarte meses de problemas:' },
            {
               type: 'orderedList',
               items: [
                  '**Busca el nombre exacto de la institución en el SIPRES de la Condusef** y su historial en el Buró de Entidades Financieras, como recomienda la SSC. Compara la razón social, no solo el logo.',
                  'Haz cuentas con calma: cuánto recibes, cuánto pagas al final, en qué plazo, con qué comisiones y con qué CAT.',
                  'Revisa los permisos que pide la app antes de instalarla, no después.',
                  'Si la oferta te llegó por mensaje o por redes, búscala tú por tu cuenta en lugar de usar el enlace que te mandaron.',
               ],
            },
            {
               type: 'paragraph',
               text: 'Estar en el registro no garantiza buenas prácticas, y no estar no prueba un delito. Aun así, es un buen motivo para frenar y seguir investigando. Para comparar con más calma, MOVAPP tiene una guía sobre [cómo reconocer apps de préstamos confiables](/blog/apps-prestamos-confiables/) y un [directorio de aplicaciones de préstamo con su información](/aplicaciones-prestamo/).',
            },
            {
               type: 'paragraph',
               text: 'Si ya descargaste una app y te preocupa lo que pueda hacer con tus datos, aquí puedes ver [qué hacer si ya instalaste una app montadeudas](/blog/que-hacer-si-descargaste-app-montadeudas/). Ante amenazas o acoso puedes llamar al 088 de la Guardia Nacional. En la CDMX también está la Policía Cibernética de la SSC: 55 5242 5100 ext. 5086 o policia.cibernetica@ssc.cdmx.gob.mx. **Si hay peligro inmediato, marca al 911.** El Consejo Ciudadano (55 5533 5533) es un organismo ciudadano, no una autoridad, y también da orientación.',
            },
         ],
      },
   ],
   // [SEO25]-[SEO27]: H2 + una H3 por pregunta; alimentan también el FAQPage.
   faqHeading: 'Preguntas frecuentes',
   faqs: [
      {
         q: '¿Las apps de préstamos sin checar buró se anuncian más en diciembre?',
         a: 'No encontramos una cifra pública que mida la publicidad de estas apps en diciembre. Lo que sí hay es la lista de apps de montadeudas que el Consejo Ciudadano publicó el 25 de agosto de 2026. Ahí reporta 399 apps con 10 o más reportes desde 2021, y el 19% se anunciaba en redes sociales o por correo. Mientras tanto, las autoridades de la CDMX publicaron alertas sobre préstamos y fraudes de temporada el 28 de noviembre y el 15 de diciembre de 2026.',
      },
      {
         q: '¿Qué pasa si ya pedí un préstamo así y no puedo pagar a tiempo?',
         a: 'Depende de con quién lo contrataste y de cómo te están cobrando. La cobranza extrajudicial ilegal está tipificada en el artículo 284 Bis del Código Penal Federal, y la Ley General contra la Extorsión (DOF 28 de noviembre de 2025) se aplica cuando hay amenazas. En esta guía se explica [qué puede pasar si no pagas a una app montadeudas](/blog/que-pasa-si-no-pagas-montadeudas/) y qué opciones de orientación tienes, entre ellas MOVAPP.',
      },
   ],
   closingSections: [
      {
         blocks: [
            {
               type: 'paragraph',
               text: 'Antes de aceptar cualquier préstamo urgente estas fiestas, copia el nombre completo de la empresa que aparece en el contrato o en la app y búscalo en el SIPRES de la Condusef. Si no hay contrato o no te dan ese nombre, eso ya es una respuesta.',
            },
         ],
      },
   ],
   // La ficha no define relacionados: los 4 artículos que enlaza el cuerpo.
   related: [
      'como-identificar-apps-montadeudas',
      'apps-prestamos-confiables',
      'que-hacer-si-descargaste-app-montadeudas',
      'que-pasa-si-no-pagas-montadeudas',
   ],
};

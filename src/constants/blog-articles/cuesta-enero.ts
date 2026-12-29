// "Por qué en la cuesta de enero aumenta el riesgo de caer en préstamos
// abusivos" (2026-12-29). Fuente: "2026-12-29_cuesta-enero_IT" (ficha SEO +
// texto editorial íntegro + comentarios [SEO1]-[SEO35] + schema). Copy
// verbatim: H1/H2, <strong>, listas UL/OL y los enlaces tal cual los marcan
// los comentarios (URLs externas reconstruidas donde el PDF las parte en dos
// líneas).
//
// - Temporada: @type "BlogPosting" (default), como pide el schema de la
//   ficha. Headline y breadcrumb = H1; el title SEO es distinto.
// - Autora: "Mtra. Dalia Balderas" es el signatureName del perfil
//   dalia-balderas; firma y Person salen solos de authors.ts.
// - Sin preguntas frecuentes (el esquema de la ficha no trae H3).
// - "keywords" del schema de la ficha: generateBlogPostingSchema no emite
//   esa propiedad para ningún artículo (Google no la usa).
// - La caja "Sobre la autora" ([SEO35]) es la firma que el sitio ya pinta
//   al final (AuthorSignature); ver authorBio en blogArticles.ts.
import type { SeoArticleInput } from '@constants/blogArticles.ts';

export const CUESTA_ENERO_ARTICLE: SeoArticleInput = {
   slug: 'cuesta-enero',
   title: 'Por qué en la cuesta de enero aumenta el riesgo de caer en préstamos abusivos',
   metaTitle: 'Cómo evitar préstamos abusivos en la cuesta de enero',
   metaDescription:
      'En la cuesta de enero sube la urgencia por dinero. Conoce las señales de un préstamo abusivo y qué revisar antes de pedir un crédito o descargar una app.',
   author: 'Mtra. Dalia Balderas',
   publishDate: 'Diciembre 29, 2026',
   modifiedAt: '2026-12-29',
   heroAlt: 'Cuesta de enero: por qué aumenta el riesgo de caer en préstamos abusivos',
   sections: [
      {
         blocks: [
            {
               type: 'paragraph',
               text: 'En la cuesta de enero se juntan los gastos de diciembre, los precios nuevos y una quincena que tarda en llegar. Con esa presión, una oferta de "dinero en minutos" puede parecer la salida, y esas ofertas son justo las que usan los préstamos abusivos: cobros diarios, intereses que se disparan y, en algunos casos, amenazas. Si piensas pedir dinero en las próximas semanas, aquí están las señales que conviene revisar antes de entregar tus datos.',
            },
         ],
      },
      {
         heading: '¿Qué es la cuesta de enero y por qué pega tanto?',
         blocks: [
            {
               type: 'paragraph',
               text: 'La revista de Condusef la describe como un fenómeno que se repite cada año en el primer mes. Uno de sus factores es el ajuste de precios en productos y servicios. A eso se suma lo que dejó diciembre: regalos, cenas, viajes y un aguinaldo que muchas veces ya se gastó.',
            },
            {
               type: 'paragraph',
               text: 'Además, enero trae pagos que no esperan. Renta, inscripciones, útiles, predial, la tarjeta que se usó en las fiestas. El resultado es muy concreto: faltan unos cientos o unos miles de pesos para llegar a la quincena.',
            },
            {
               type: 'paragraph',
               text: 'Con prisa, cuesta más trabajo revisar las cosas. Quién presta, cuánto vas a pagar al final y qué datos estás entregando son preguntas que se brincan con facilidad cuando el súper o la renta están encima.',
            },
         ],
      },
      {
         heading: 'Por qué en enero crece el riesgo de préstamos abusivos',
         blocks: [
            {
               type: 'paragraph',
               text: 'Las autoridades ya lanzaron alertas para esta temporada. El **28 de noviembre de 2026**, la [Secretaría de Seguridad Ciudadana de la CDMX alertó sobre préstamos exprés y la extorsión "gota a gota"](https://ssc.cdmx.gob.mx/comunicacion/nota/TI322-28-11-2026). Según la SSC, se ofrecen en efectivo o por transferencia con la promesa de intereses muy bajos. Después la deuda crece hasta volverse impagable ante cualquier retraso, y llegan las amenazas, la intimidación en persona y el acoso.',
            },
            {
               type: 'paragraph',
               text: 'El 9 de diciembre de 2026, Condusef informó en su [comunicado 147](https://www.condusef.gob.mx/documentos/prensa/Comunicado%20147.pdf) que durante noviembre **12 instituciones financieras** inscritas en su registro le avisaron que alguien usaba su nombre, logo o razón social para engañar a quienes buscaban un crédito. O sea, que una oferta traiga el nombre de una financiera real no prueba que venga de ella.',
            },
            {
               type: 'paragraph',
               text: 'Con las apps pasa algo parecido. La Policía Cibernética de la SSC ya había descrito, en un [boletín del 6 de octubre de 2025](https://www.ssc.cdmx.gob.mx/comunicacion/nota/COM2881-06-10-25), cómo operan las apps conocidas como montadeudas. Prometen créditos inmediatos sin revisar buró y, ya instaladas, piden acceso a contactos, cámara, galería y ubicación. También depositan menos de lo ofrecido y dan plazos muy cortos. Muchas de estas ofertas llegan por anuncios, como se explica en [cómo operan los montadeudas en redes sociales](/blog/montadeudas-redes-sociales/), y el patrón se repite en otras temporadas de gasto, como en [el Buen Fin y las apps montadeudas](/blog/buen-fin-apps-montadeudas/).',
            },
         ],
      },
      {
         heading: 'Señales de alerta antes de pedir un préstamo urgente',
         blocks: [
            {
               type: 'paragraph',
               text: 'Con base en lo que piden revisar la SSC y Condusef, cualquiera de estas señales es motivo para detenerte:',
            },
            {
               type: 'unorderedList',
               items: [
                  '**Te piden un pago antes de darte el dinero**, ya sea por comisión, seguro o "apertura". Condusef pide no hacer ningún pago antes de que te otorguen el crédito.',
                  'Te prometen dinero en minutos, sin revisar buró, sin aval y sin contrato.',
                  'La oferta llega por WhatsApp, Facebook u otra red social. Condusef advierte que las instituciones financieras no contactan a sus clientes por redes sociales.',
                  'Te cobran a diario o cada semana con una tasa que suena baja. La SSC señala que esos esquemas en realidad esconden intereses usureros.',
                  'La app pide permisos que no necesita para prestarte, como tus contactos, tu galería o tu cámara.',
                  'Te piden fotos de tu INE, de tu comprobante de domicilio o del interior de tu casa o negocio.',
                  'Te depositan sin que lo hayas pedido, o menos de lo acordado.',
                  'No hay contrato que puedas leer antes de aceptar ni datos de contacto oficiales.',
               ],
            },
            {
               type: 'paragraph',
               text: 'Si ya tienes una app en mente, en [cómo identificar apps montadeudas](/blog/como-identificar-apps-montadeudas/) encontrarás qué revisar en la tienda de aplicaciones y en los permisos.',
            },
         ],
      },
      {
         heading: 'Lo que muestran los reportes de montadeudas',
         blocks: [
            {
               type: 'paragraph',
               text: 'El [Consejo Ciudadano para la Seguridad y Justicia de la CDMX](https://consejociudadanomx.org/contenido/advierte-consejo-ciudadano-por-riesgo-de-montadeudas-en-temporada-de-regreso-a-clases), un organismo ciudadano y no una autoridad, informó el 19 de agosto de 2026 que de 2020 a esa fecha había recibido **51,325 reportes** sobre montadeudas. En el 62% de los casos el principal problema fueron cobros con amenazas o insultos. Otro 15% recibió amenazas de que se difundiría su información.',
            },
            {
               type: 'paragraph',
               text: 'Los montos llaman la atención. Según el mismo balance, el 30% de los préstamos reportados fue de hasta mil pesos y otro 15% quedó entre mil y 2,500 pesos. Son cantidades del tamaño de un hueco de quincena, como el que suele dejar enero.',
            },
            {
               type: 'paragraph',
               text: 'Estas cifras son reportes que recibió ese organismo, no el total de personas afectadas en México. No encontramos una cifra nacional reciente que cuente solo las quejas por apps de préstamo.',
            },
         ],
      },
      {
         heading: 'Cómo protegerte en la cuesta de enero antes de pedir dinero',
         blocks: [
            {
               type: 'orderedList',
               items: [
                  '**Calcula cuánto te falta de verdad.** La revista de Condusef propone un ["conteo vital"](https://revista.condusef.gob.mx/usuario-inteligente/tu-bolsillo/2026/01/tu-suero-financiero/): anotar lo que debes cubrir del 1 al 15 (renta, servicios, transporte, comida y pagos mínimos) y nada más. Con esa cifra a la vista es más difícil pedir de más.',
                  '**Hazte tres preguntas.** Condusef sugiere revisar [antes de contratar otro crédito](https://revista.condusef.gob.mx/presupuesto/2026/11/antes-de-que-la-deuda-apriete/) cuánto de tu ingreso ya se va en deudas, si podrías seguir pagando ante un imprevisto y si la nueva mensualidad te obligaría a recortar gastos necesarios. En otra edición, la revista propone que el pago de deudas no pase del 30% de tus ingresos netos.',
                  '**Revisa el registro.** Busca a la entidad en el [SIPRES de Condusef](https://webapps.condusef.gob.mx/SIPRES/jsp/pub/index.jsp) y compara que el nombre, el domicilio y los datos de contacto coincidan con los de quien te ofrece el crédito. Estar registrada no garantiza buen trato, y no aparecer no prueba un delito, pero sí es razón para no seguir sin más información.',
                  '**Busca tú la oferta.** Entra a la página oficial de la institución o ve a una sucursal en lugar de responder a un mensaje o a un volante.',
                  '**Pide el costo total por escrito.** Cuánto recibes, cuánto pagas en total y en qué fechas. Condusef recuerda en su [aviso sobre la cuesta de enero](https://www.condusef.gob.mx/index.php?idc=2154&idcat=3&p=contenido) que conviene desconfiar de créditos preautorizados sin revisar buró y con tasas muy bajas.',
                  'Antes de instalar cualquier app, niega los permisos a contactos y galería. Si una app no funciona sin ellos, eso ya te dice algo.',
               ],
            },
         ],
      },
      {
         heading: 'Si ya pediste el préstamo o empezaron las amenazas',
         blocks: [
            {
               type: 'paragraph',
               text: 'Pedir dinero para salir de un mes difícil no es un delito, y nadie tiene derecho a amenazarte por eso. Si empiezan los mensajes, **guarda capturas, números y fechas** antes de bloquear. El Código Penal Federal sanciona la cobranza extrajudicial ilegal en su artículo 284 Bis, y desde noviembre de 2025 está vigente la Ley General contra la Extorsión.',
            },
            {
               type: 'paragraph',
               text: 'Puedes reportar al **088** de la Guardia Nacional, o al **911** si hay peligro inmediato. En la CDMX, la Policía Cibernética de la SSC atiende en el 55 5242 5100, ext. 5086, y en policia.cibernetica@ssc.cdmx.gob.mx. El Consejo Ciudadano orienta en el 55 5533 5533, y MOVAPP es otra opción para recibir orientación.',
            },
            {
               type: 'paragraph',
               text: 'Si ya instalaste una app y no sabes qué sigue, revisa [qué hacer si descargaste una app montadeudas](/blog/que-hacer-si-descargaste-app-montadeudas/) y las [preguntas frecuentes sobre apps de préstamo y cobranza](/preguntas-frecuentes/). Y si todavía no pides nada, antes de aceptar cualquier préstamo este enero busca a la entidad en el SIPRES y repasa la lista de señales.',
            },
         ],
      },
   ],
   // La ficha no define relacionados: los 4 artículos que enlaza el cuerpo.
   related: [
      'montadeudas-redes-sociales',
      'buen-fin-apps-montadeudas',
      'como-identificar-apps-montadeudas',
      'que-hacer-si-descargaste-app-montadeudas',
   ],
};

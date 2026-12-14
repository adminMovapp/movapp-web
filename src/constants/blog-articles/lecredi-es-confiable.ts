// "¿LeCredi es confiable? Lo que sabemos de esta app en Perú" (2026-12-11,
// publicación fijada para el 14 de diciembre de 2026).
// Fuente: "LeCredi es confiable - Peru - MOVAPP.pdf" (texto editorial íntegro
// + comentarios de implementación [EM1]-[EM57] + schema). Copy verbatim:
// H1/H2/H3, <strong>, listas UL/OL, la tabla ([EM17]) y los enlaces tal cual
// los marcan los comentarios del PDF (las 10 URLs externas, reconstruidas
// donde el PDF las parte en dos líneas, se comprobaron: todas responden 200).
//
// Mismo patrón que Mastersol (segundo artículo de Perú):
// - inLanguage "es-PE" y @type "Article", como pide el schema de la ficha.
// - Aquí H1 = meta title, así que headline y breadcrumb salen del H1 sin
//   override.
// - Fechas: la ficha trae 2026-12-05 (schema) y "diciembre 8, 2026" (línea
//   de autor) y pide la fecha real de publicación: 14 de diciembre de 2026,
//   a pedido. Si se publica otro día, cambiar publishDate y modifiedAt.
//   Al actualizar el artículo, cambiar modifiedAt (mueve también la línea
//   "Información verificada el…" bajo el H1).
// - "Si ya te están presionando" va DESPUÉS de las preguntas frecuentes en
//   el PDF: por eso vive en closingSections.
// - Redirección 301 de /lecredi-es-confiable/ hacia esta URL ([EM3]; antes
//   iba a /blog/lista-montadeudas/): en netlify.toml.
import type { SeoArticleInput } from '@constants/blogArticles.ts';

export const LECREDI_ARTICLE: SeoArticleInput = {
   slug: 'lecredi-es-confiable',
   title: '¿LeCredi es confiable? Lo que sabemos de esta app en Perú',
   metaTitle: '¿LeCredi es confiable? Lo que sabemos de esta app en Perú',
   metaDescription:
      'LeCredi está inscrita en la SBS, pero hay usuarios que denuncian amenazas. Qué significa ese registro, qué pasa si no pagas y dónde denunciar en Perú.',
   author: 'Erik Mann',
   publishDate: 'Diciembre 14, 2026',
   modifiedAt: '2026-12-14',
   // "Información verificada el 14 de diciembre de 2026" bajo el H1 (sale de
   // modifiedAt). Al actualizar el artículo, cambiar solo modifiedAt.
   showVerifiedDate: true,
   heroAlt: 'Hombre preocupado al ver que la app de préstamos LeCredi pide acceso a sus fotos y contactos',
   schemaType: 'Article',
   inLanguage: 'es-PE',
   sections: [
      {
         blocks: [
            {
               type: 'paragraph',
               text: 'LeCredi es una app de préstamos que opera en Perú. La empresa que la administra, Vortex Technologies S.A.C., está inscrita en el registro de empresas de préstamos de la SBS y no aparece en las alertas de la SBS sobre aplicativos informales. Ese registro la identifica, pero no significa que la SBS revise sus tasas ni su forma de cobrar. Además, LeCredi publica costos distintos en su web y en las tiendas de apps, y en la App Store hay reseñas recientes de usuarios que denuncian amenazas, insultos y llamadas a sus contactos.',
            },
            {
               type: 'paragraph',
               text: 'Abajo te explicamos qué revisamos, qué significa ese registro, qué pasa si no pagas y qué hacer si ya te están presionando.',
            },
         ],
      },
      {
         heading: 'Qué es LeCredi y quién está detrás',
         blocks: [
            {
               type: 'paragraph',
               text: 'LeCredi ofrece préstamos de S/ 50 a S/ 9,000 con plazos de 91 a 180 días, según su ficha de Google Play y su sitio web. En Google Play supera las 500,000 descargas. En la App Store de Perú el vendedor es VORTEX TECHNOLOGIES S.A.C., sociedad constituida en Perú.',
            },
            {
               type: 'paragraph',
               text: 'Los datos de contacto no coinciden entre sí. En el registro de la SBS, la empresa declara su dirección en Miraflores, Lima. En Google Play aparecen otras dos direcciones, en Santiago de Surco y en Jesús María, y los correos de contacto son cuentas de Gmail. Esto no prueba nada irregular, pero conviene saberlo si algún día necesitas presentar un reclamo.',
            },
         ],
      },
      {
         heading: '¿LeCredi está en la SBS?',
         blocks: [
            {
               type: 'paragraph',
               text: 'Sí. Al consultar el [registro de empresas de préstamos y/o empeño de la SBS](https://www.sbs.gob.pe/supervisados-y-registros/registros/otros-registros/casas-de-cambio-prestamos-y-empenos/empresas-de-prestamos-y-o-empeno), aparece Vortex Technologies S.A.C., RUC 20613469851, modalidad virtual, con la plataforma web de LeCredi.',
            },
            { type: 'subheading', text: 'Qué significa estar en ese registro' },
            {
               type: 'paragraph',
               text: 'En Perú, toda empresa que presta dinero con fondos propios está obligada a inscribirse en este registro. Según la propia SBS, las empresas inscritas quedan bajo su supervisión, a través de la Unidad de Inteligencia Financiera, **solo en materia de prevención del lavado de activos y del financiamiento del terrorismo** ([boletín SBS](https://www.sbs.gob.pe/boletin/detalleboletin/idbulletin/2312)).',
            },
            { type: 'paragraph', text: 'En la práctica:' },
            {
               type: 'unorderedList',
               items: [
                  'Estar inscrita indica que la empresa existe y se identificó ante el Estado.',
                  'No es una autorización para operar como banco o financiera.',
                  'No significa que la SBS revise sus tasas, sus contratos ni su forma de cobrar.',
               ],
            },
            {
               type: 'paragraph',
               text: 'Por eso, la frase "autorizada en Perú" que usa la descripción de la App Store puede dar una idea equivocada.',
            },
            { type: 'subheading', text: 'Lo que no encontramos' },
            {
               type: 'paragraph',
               text: 'LeCredi no aparece en la lista de [entidades informales identificadas](https://www.sbs.gob.pe/usuarios/entidades-informales-identificadas) de la SBS. Tampoco en el [comunicado de la SBS del 21 de julio de 2026](https://www.sbs.gob.pe/noticia/detallenoticia/idnoticia/3960) ni en el de marzo de ese año, que nombran aplicativos de préstamos no inscritos con cobranza extorsiva.',
            },
            { type: 'subheading', text: 'Cómo verificarlo tú' },
            {
               type: 'orderedList',
               items: [
                  'Entra al registro de empresas de préstamos y/o empeño de la SBS.',
                  'Busca por razón social ("Vortex") o por RUC (20613469851).',
                  'Revisa que la plataforma registrada coincida con la app que descargaste.',
                  'Repite la consulta antes de pedir otro préstamo: los registros cambian.',
               ],
            },
         ],
      },
      {
         heading: 'Dos versiones distintas del costo',
         blocks: [
            {
               type: 'paragraph',
               text: 'LeCredi no publica las mismas condiciones en todos sus canales. Esto es lo que muestran:',
            },
            {
               // [EM17]: 3 filas de datos y 4 columnas; la primera es <th>.
               type: 'table',
               head: ['Canal', 'Tasa que informa', 'Comisión', 'Ejemplo que publica'],
               rows: [
                  [
                     'Sitio web',
                     'TEA máxima referencial de 109%; TCEA referencial de hasta 95% anual',
                     'Comisión de servicio más IGV',
                     'S/ 4,000 a 90 días: costo total del crédito de S/ 1,141.60',
                  ],
                  ['Google Play', 'Tasa máxima anual de 18%', '0%', 'S/ 1,000 a 180 días al 12%: pagas S/ 1,059'],
                  ['App Store Perú', 'Tasa máxima anual de 12%', '0%', 'El mismo de Google Play'],
               ],
            },
            {
               type: 'paragraph',
               text: 'Con el ejemplo de la web pagarías S/ 1,141.60 de costo sobre S/ 4,000 en tres meses. Con el de las tiendas pagarías S/ 59 sobre S/ 1,000 en seis meses. Son costos muy distintos, así que no puedes saber cuánto te costará el préstamo hasta ver la oferta dentro de la app.',
            },
            {
               type: 'paragraph',
               text: 'La TEA máxima que muestra la web (109%) está por debajo del tope que fija el Banco Central de Reserva para préstamos de empresas que no forman parte del sistema financiero: **114.68% anual en soles desde noviembre de 2026** ([BCRP](https://estadisticas.bcrp.gob.pe/estadisticas/series/diarias/tasas-de-interes-compensatorio-d)). Ese tope limita la tasa de interés; la TCEA, que suma comisiones e impuestos, puede verse distinta.',
            },
            {
               type: 'paragraph',
               text: '**Antes de aceptar,** toma captura de la pantalla que muestra el monto, la fecha de pago y el total a devolver. Si algo no coincide con lo que te ofrecieron, no aceptes.',
            },
         ],
      },
      {
         heading: 'Qué reportan los usuarios',
         blocks: [
            {
               type: 'paragraph',
               text: 'Revisamos las reseñas visibles de LeCredi en la App Store de Perú. De 11 reseñas, 7 describen amenazas o extorsión. Los usuarios mencionan amenazas de muerte, insultos, llamadas a sus contactos, amenazas a su familia y montajes con sus fotos. Una persona dice que ya presentó la denuncia.',
            },
            {
               type: 'paragraph',
               text: 'En Google Play el panorama se ve distinto: la app tiene una calificación de 4.2 con cerca de 12,700 reseñas, y las reseñas destacadas son positivas.',
            },
            {
               type: 'paragraph',
               text: 'Estos son testimonios que no hemos verificado y no equivalen a una sanción. Aun así, el patrón que describen coincide con lo que la SBS advierte sobre los aplicativos que, tras el préstamo, usan la información del celular para presionar a los usuarios.',
            },
            { type: 'subheading', text: 'Qué datos dice recopilar la app' },
            {
               type: 'paragraph',
               text: 'En la sección de seguridad de los datos de su ficha de Google Play, el desarrollador declara que la app puede recopilar fotos, SMS o MMS, apps instaladas, ubicación aproximada, datos financieros y datos personales. La política de préstamos personales de Google Play prohíbe a estas apps acceder a datos sensibles como fotos y contactos.',
            },
            {
               type: 'paragraph',
               text: 'La política de privacidad que enlaza su ficha detalla los permisos que pide la app: cámara (para la foto del DNI y la verificación facial), ubicación aproximada, datos del dispositivo, lista de apps instaladas, calendario, las fotos que tú elijas enviar y los SMS relacionados con transacciones financieras. La política no menciona acceso a tus contactos.',
            },
            {
               type: 'paragraph',
               text: 'Antes de instalarla, pregúntate si estás dispuesto a compartir tu calendario, tus apps y tus SMS. Si ya la tienes, revisa los permisos en la configuración de tu teléfono y niega los que no tengan que ver con el préstamo.',
            },
         ],
      },
      {
         heading: '¿LeCredi es legal o es una app montadeudas?',
         blocks: [
            {
               type: 'paragraph',
               text: 'Son dos preguntas distintas. LeCredi pertenece a una empresa inscrita en la SBS, así que no es una app anónima ni una de las que la SBS señala como informales. "Montadeudas" no es una categoría legal: es el nombre que se da a las apps que cobran con amenazas, exhiben a la persona ante sus contactos o inflan la deuda. Una empresa inscrita también puede cobrar así.',
            },
            {
               type: 'paragraph',
               text: 'Lo que sabemos es que hay usuarios que denuncian esas prácticas. No encontramos alertas de la SBS contra LeCredi ni denuncias o sanciones contra Vortex Technologies en [Mira a quién le compras](https://enlinea.indecopi.gob.pe/miraaquienlecompras/), el buscador de denuncias y sanciones del Indecopi. Determinar si se cometió una infracción o un delito le corresponde a las autoridades.',
            },
            { type: 'paragraph', text: 'Lo que sí establece la ley peruana, aunque tengas una deuda:' },
            {
               type: 'unorderedList',
               items: [
                  '**Ninguna empresa puede contarle tu deuda a terceros.** El artículo 62 del Código de Protección y Defensa del Consumidor lo considera un método abusivo de cobranza, igual que llamarte o visitarte entre las 8 p. m. y las 7 a. m., o en sábados, domingos y feriados. La norma aplica a cualquier proveedor, no solo a bancos ([Código del Consumidor actualizado](https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=17)). El Indecopi ya ha sancionado a bancos por informar deudas a terceros.',
                  '**El préstamo extorsivo es delito.** La [Ley 32183](https://busquedas.elperuano.pe/dispositivo/NL/2352315-4), publicada el 11 de diciembre de 2024, lo incorporó al delito de extorsión y a la Ley de Delitos Informáticos (artículo 8-A). Castiga con 10 a 15 años de prisión a quien, por plataformas digitales, obliga a aceptar dinero con amenazas, intimidación o engaño para obtener una ventaja indebida. La pena sube a entre 15 y 25 años si hay violencia, si se comete desde una empresa o si la víctima es vulnerable.',
               ],
            },
            {
               type: 'paragraph',
               text: 'Si quieres conocer las señales comunes de estas apps, revisa [cómo identificar una app montadeudas](/blog/como-identificar-apps-montadeudas/).',
            },
         ],
      },
      {
         heading: '¿Qué pasa si no le pago a LeCredi?',
         blocks: [
            {
               type: 'paragraph',
               text: 'La deuda que aceptaste sigue existiendo aunque te sientas presionado. Lo que puede pasar depende de tu contrato: cargos por atraso, gestiones de cobranza y, si la empresa lo decide, una demanda civil. Ni la web ni la política de privacidad de LeCredi mencionan reportes a centrales de riesgo; si te preocupa, revisa tu contrato dentro de la app o pregunta por escrito a su correo de atención.',
            },
            { type: 'paragraph', text: 'Lo que no puede pasar:' },
            {
               type: 'unorderedList',
               items: [
                  '**No vas a ir a la cárcel por deber.** La Constitución del Perú dice que no hay prisión por deudas (artículo 2, inciso 24, literal c).',
                  '**Nadie puede amenazarte, insultarte ni avisar a tus contactos** para cobrarte. Eso es cobranza abusiva y, según el caso, puede ser extorsión.',
                  '**No pueden llamarte de noche ni en fin de semana para cobrarte.** El Código del Consumidor prohíbe las llamadas y visitas de cobranza entre las 8 p. m. y las 7 a. m., y en sábados, domingos y feriados.',
               ],
            },
            { type: 'paragraph', text: 'Si decides pagar:' },
            {
               type: 'unorderedList',
               items: [
                  'Paga solo lo que aceptaste, por los medios de pago que aparecen dentro de la app.',
                  'Guarda cada comprobante.',
                  'Desconfía de cobros que llegan por chat con cuentas personales o montos nuevos que nunca aceptaste.',
                  'No pidas otro préstamo para pagar este.',
               ],
            },
            {
               type: 'paragraph',
               text: 'Si te exigen pagar bajo amenaza, no negocies en ese momento: guarda la evidencia y denuncia. Aquí explicamos más sobre [qué pasa si no le pagas a una app montadeudas](/blog/que-pasa-si-no-pagas-montadeudas/).',
            },
         ],
      },
      {
         heading: 'Qué hacer si LeCredi te amenaza o contacta a tus contactos en Perú',
         blocks: [
            {
               type: 'orderedList',
               items: [
                  '**Guarda evidencia antes de borrar nada.** Capturas de mensajes y llamadas con fecha y número, comprobantes de depósito y de pago, y capturas de la oferta y del contrato en la app.',
                  '**Avisa a tus contactos.** Diles que pueden recibir mensajes falsos sobre ti y que no paguen nada a tu nombre.',
                  '**Revisa los permisos de la app** en la configuración de tu teléfono y retira los que no necesite. Hazlo después de guardar la evidencia.',
                  '**Denuncia las amenazas.** Puedes llamar a la Línea 1818 de la Policía, acudir a la comisaría o a la División de Alta Tecnología (DIVINDAT), o denunciar ante el Ministerio Público.',
                  '**Presenta un reclamo ante el Indecopi** por cobranza abusiva: correo sacreclamo@indecopi.gob.pe o Reclama Virtual ([gob.pe](https://www.gob.pe/532-presentar-reclamos-en-indecopi)).',
                  '**Informa a la SBS** al 0-800-10840 (gratuito) o a informalidad@sbs.gob.pe.',
                  '**Denuncia el mal uso de tus datos** ante la Autoridad Nacional de Protección de Datos Personales del Ministerio de Justicia ([gob.pe](https://www.gob.pe/institucion/anpd/noticias)).',
               ],
            },
            {
               type: 'paragraph',
               text: 'Si estás en peligro inmediato, llama al **105** de la Policía Nacional. Si el acoso te está afectando emocionalmente, no lo cargues solo: la Línea 113, opción 5, del Minsa da orientación en salud mental gratis las 24 horas.',
            },
            {
               type: 'paragraph',
               text: 'También puedes revisar [qué hacer si descargaste una app montadeudas](/blog/que-hacer-si-descargaste-app-montadeudas/).',
            },
         ],
      },
   ],
   // [EM47]: las preguntas (H3) y respuestas son las mismas del FAQPage.
   faqHeading: 'Preguntas frecuentes',
   faqs: [
      {
         q: '¿LeCredi es confiable?',
         a: 'LeCredi pertenece a Vortex Technologies S.A.C., una empresa inscrita en el registro de empresas de préstamos de la SBS. Aun así, publica costos distintos en su web y en las tiendas, y en la App Store hay reseñas de usuarios que denuncian amenazas. Antes de usarla, compara el costo total y revisa los permisos.',
      },
      {
         q: '¿LeCredi está autorizada por la SBS?',
         a: 'LeCredi está inscrita, no autorizada como entidad financiera. Ese registro es obligatorio para empresas de préstamos y la SBS las supervisa solo en prevención del lavado de activos. La inscripción no implica que la SBS revise sus tasas ni su cobranza.',
      },
      {
         q: '¿LeCredi es una app montadeudas?',
         a: 'Ninguna autoridad ha sancionado públicamente a LeCredi, según lo que revisamos para este artículo. Sin embargo, varios usuarios denuncian amenazas, insultos y llamadas a sus contactos, que son prácticas típicas de las apps conocidas como montadeudas.',
      },
      {
         q: '¿Qué pasa si no pago LeCredi? ¿Puedo ir a la cárcel?',
         a: 'No. En Perú no hay prisión por deudas. La deuda sigue vigente y la empresa puede cobrarla por vías legales, pero no con amenazas, avisando a tus contactos ni llamando de noche o en fin de semana.',
      },
      {
         q: '¿LeCredi funciona en México?',
         a: 'No encontramos a LeCredi en las tiendas de apps de México, en el SIPRES de la Condusef ni en la lista del Consejo Ciudadano. Si alguien en México dice ser LeCredi, desconfía.',
      },
      {
         q: '¿Dónde denuncio a LeCredi?',
         a: 'Las amenazas se denuncian ante la Policía (Línea 1818, comisaría o DIVINDAT) o el Ministerio Público. La cobranza abusiva, ante el Indecopi. El uso indebido de tus datos, ante la Autoridad Nacional de Protección de Datos Personales. También puedes informar a la SBS al 0-800-10840.',
      },
   ],
   closingSections: [
      {
         heading: 'Si ya te están presionando',
         blocks: [
            {
               type: 'paragraph',
               text: 'Si LeCredi u otra app de préstamos está enviando amenazas a ti o a tus contactos, empieza por guardar la evidencia y presentar tu denuncia. Si necesitas ayuda para ordenar tu caso, en MOVAPP la revisión es gratuita y puedes conocer [qué es MOVAPP y cómo orienta](/blog/que-es-movapp/).',
            },
         ],
      },
   ],
   // La ficha no define relacionados: el otro artículo de Perú y los 3 que
   // enlaza el cuerpo.
   related: [
      'mastersol-es-confiable',
      'como-identificar-apps-montadeudas',
      'que-pasa-si-no-pagas-montadeudas',
      'que-hacer-si-descargaste-app-montadeudas',
   ],
};

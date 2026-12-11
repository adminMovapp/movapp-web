// "¿Mastersol es confiable? Lo que dice la SBS de esta app de préstamos"
// (2026-12-10). Fuente: "Mastersol es confiable - Peru - MOVAPP.pdf" (texto
// editorial íntegro + comentarios de implementación [EM1]-[EM59] + schema).
// Copy verbatim: H1/H2/H3, <strong>, listas UL/OL y los enlaces tal cual los
// marcan los comentarios del PDF (las 7 URLs externas, reconstruidas donde
// el PDF las parte en dos líneas, se comprobaron: todas responden 200).
//
// Decisiones:
// - Primer artículo de Perú: inLanguage "es-PE" en el schema (el resto del
//   sitio es "es-MX"), @type "Article" como pide la ficha (no BlogPosting).
// - headline del schema y breadcrumb (visible y BreadcrumbList) = meta title,
//   como el schema de la ficha; el H1 es más largo ("...de esta app de
//   préstamos"). Ver el override en blogArticles.ts.
// - Fechas: la ficha trae 2026-12-06 y pide la fecha real de publicación;
//   se usa la del día en que se implementó. Si se publica otro día, cambiar
//   publishDate y modifiedAt. Al actualizar el artículo, cambiar modifiedAt
//   (mueve también la línea "Información verificada el…" bajo el H1).
// - "Si ya te están presionando" va DESPUÉS de las preguntas frecuentes en
//   el PDF: por eso vive en closingSections, no en sections.
// - Redirección 301 de /sacaste-prestamo-con-mastersol-y-ahora-te-molestan/
//   hacia esta URL ([EM3]): en netlify.toml.
import type { SeoArticleInput } from '@constants/blogArticles.ts';

export const MASTERSOL_ARTICLE: SeoArticleInput = {
   slug: 'mastersol-es-confiable',
   title: '¿Mastersol es confiable? Lo que dice la SBS de esta app de préstamos',
   metaTitle: '¿Mastersol es confiable? Lo que dice la SBS de esta app',
   metaDescription:
      'La SBS incluye a Mastersol en su lista de apps de préstamos informales con cobranza extorsiva. Qué significa, qué datos pide y qué hacer si te amenaza.',
   author: 'Erik Mann',
   publishDate: 'Diciembre 10, 2026',
   modifiedAt: '2026-12-10',
   // "Información verificada el 10 de diciembre de 2026" bajo el H1 (sale de
   // modifiedAt). Al actualizar el artículo, cambiar solo modifiedAt.
   showVerifiedDate: true,
   heroAlt: 'Mujer preocupada al revisar en su celular la app de préstamos Mastersol',
   schemaType: 'Article',
   inLanguage: 'es-PE',
   sections: [
      {
         blocks: [
            {
               type: 'paragraph',
               text: 'No hay elementos para considerar confiable a Mastersol. La SBS la incluye en su lista de aplicativos de préstamos no inscritos que usan métodos extorsivos de cobranza, y no aparece en el registro oficial de empresas de préstamos. Además, la app no publica qué empresa está detrás ni cuánto cuesta el préstamo.',
            },
            {
               type: 'paragraph',
               text: 'Si ya la descargaste o te están presionando para pagar, abajo te explicamos qué significa esa alerta, qué datos pide la app, qué pasa si no pagas y qué hacer si te amenazan.',
            },
         ],
      },
      {
         heading: 'Qué es Mastersol',
         blocks: [
            {
               type: 'paragraph',
               text: 'Mastersol se presenta como una app de préstamos para Perú de S/ 100 a S/ 5,000. En su sitio web pide ser residente en Perú, mayor de 18 años y tener celular, y dice ser "una empresa de servicios financieros con licencia en Perú".',
            },
            { type: 'paragraph', text: 'Lo que no aparece en su web:' },
            {
               type: 'unorderedList',
               items: [
                  '**El nombre de la empresa ni su RUC.** Solo indica "Miraflores, Lima, Perú", sin calle ni número.',
                  '**El costo del préstamo.** No publica TEA, TCEA, comisiones ni un ejemplo de cuánto pagarías.',
                  '**Un canal de contacto formal.** El correo de atención es una cuenta de Gmail y el único teléfono que publica en su política de privacidad es un número de celular.',
               ],
            },
            {
               type: 'paragraph',
               text: 'Al buscarla en Google Play Perú no aparece una app de préstamos con ese nombre, y su sitio web no enlaza a ninguna tienda oficial. Instalar apps de préstamos fuera de las tiendas oficiales aumenta el riesgo, porque nadie revisa qué permisos piden.',
            },
         ],
      },
      {
         heading: '¿Mastersol está en la SBS?',
         blocks: [
            { type: 'paragraph', text: 'Sí, pero en la lista de alertas, no en la de empresas registradas.' },
            { type: 'subheading', text: 'Está en la lista de informales de la SBS' },
            {
               type: 'paragraph',
               text: 'En su [comunicado del 13 de febrero de 2025](https://www.sbs.gob.pe/noticia/detallenoticia/idnoticia/3809), la SBS nombró a MasterSol entre los aplicativos que ofrecen y desembolsan préstamos informales, "muchas veces sin que el cliente lo solicite o autorice", y que luego cobran con métodos extorsivos. Hoy sigue apareciendo en la lista de [entidades informales identificadas](https://www.sbs.gob.pe/usuarios/entidades-informales-identificadas) de la SBS, en la categoría de aplicativos de préstamos no inscritos.',
            },
            {
               type: 'paragraph',
               text: 'Según la SBS, estas apps piden acceso al directorio telefónico y a la información del celular. Después cobran cargos e intereses elevados y amenazan con decir a tus contactos que eres deudor o con atribuirte conductas que dañan tu honor.',
            },
            { type: 'subheading', text: 'No está en el registro de empresas de préstamos' },
            {
               type: 'paragraph',
               text: 'En Perú, toda empresa que presta dinero con fondos propios debe inscribirse en el [registro de empresas de préstamos y/o empeño de la SBS](https://www.sbs.gob.pe/supervisados-y-registros/registros/otros-registros/casas-de-cambio-prestamos-y-empenos/empresas-de-prestamos-y-o-empeno). Buscamos "Mastersol" y "Master" por razón social y por plataforma tecnológica, y no hay resultados.',
            },
            {
               type: 'paragraph',
               text: 'Por eso, la frase "con licencia en Perú" que usa su web no se puede comprobar: no hay una empresa identificada ni un registro que la respalde.',
            },
            { type: 'subheading', text: 'Cómo verificarlo tú' },
            {
               type: 'orderedList',
               items: [
                  'Entra a la lista de entidades informales identificadas de la SBS y escribe "Mastersol".',
                  'Revisa el registro de empresas de préstamos y/o empeño buscando por razón social o por plataforma.',
                  'Haz lo mismo con cualquier app antes de pedir un préstamo: si no aparece en el registro, no la uses.',
               ],
            },
         ],
      },
      {
         heading: 'Qué datos dice recopilar la app',
         blocks: [
            {
               type: 'paragraph',
               text: 'La política de privacidad de Mastersol describe una recopilación muy amplia de datos del celular:',
            },
            {
               type: 'unorderedList',
               items: [
                  '**Todos tus SMS.** Dice que solo "monitorea" los de transacciones financieras, pero que recopila todos.',
                  '**Ubicación del dispositivo,** datos del equipo como el IMEI y la **lista de apps instaladas.**',
                  '**Cámara y calendario,** para la selfie, tus documentos y las fechas de pago.',
                  '**Contactos de emergencia** que elijas de tu agenda, y datos de otras personas "vinculadas" contigo.',
               ],
            },
            {
               type: 'paragraph',
               text: 'La política también dice que puede compartir tus datos con las empresas a las que encargue la cobranza o venda la cartera, y guardarlos en servidores fuera del Perú. En una parte menciona normas para "empresas de cambio de divisas", lo que sugiere un texto copiado de otra empresa.',
            },
            {
               type: 'paragraph',
               text: 'Con esos datos, una app puede saber a quién llamar y qué presión ejercer. Si ya la tienes, revisa los permisos en la configuración de tu teléfono después de guardar la evidencia.',
            },
         ],
      },
      {
         heading: '¿Mastersol es legal o es una app montadeudas?',
         blocks: [
            {
               type: 'paragraph',
               text: 'Mastersol no aparece registrada ante la SBS y la propia SBS la señala como un aplicativo informal con cobranza extorsiva. "Montadeudas" es el nombre que se usa para las apps que cobran con amenazas, exhiben a la persona ante sus contactos o inflan la deuda, y la alerta de la SBS describe exactamente esas prácticas.',
            },
            {
               type: 'paragraph',
               text: 'En MOVAPP también recibimos reportes sobre esta app: Mastersol aparece entre las apps de Perú con más reportes recibidos por MOVAPP en 2025, según su [lista de montadeudas](/blog/lista-montadeudas/). Que una autoridad determine si hubo delito en un caso concreto depende de una investigación.',
            },
            { type: 'paragraph', text: 'Lo que establece la ley peruana, aunque tengas una deuda:' },
            {
               type: 'unorderedList',
               items: [
                  '**Nadie puede contarle tu deuda a terceros.** El artículo 62 del [Código de Protección y Defensa del Consumidor](https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=17) lo considera un método abusivo de cobranza, igual que llamarte o visitarte entre las 8 p. m. y las 7 a. m., o en sábados, domingos y feriados.',
                  '**El préstamo extorsivo es delito.** La [Ley 32183](https://busquedas.elperuano.pe/dispositivo/NL/2352315-4), de diciembre de 2024, lo incorporó al delito de extorsión, también cuando se comete por plataformas digitales. La pena es de 10 a 15 años de prisión y sube a entre 15 y 25 años si hay violencia o si la víctima es vulnerable.',
               ],
            },
            {
               type: 'paragraph',
               text: 'Si quieres conocer las señales comunes de estas apps, revisa [cómo identificar una app montadeudas](/blog/como-identificar-apps-montadeudas/).',
            },
         ],
      },
      {
         heading: '¿Qué pasa si no le pago a Mastersol?',
         blocks: [
            {
               type: 'paragraph',
               text: 'Si recibiste dinero que pediste, existe una deuda, aunque la app sea informal. Lo que cambia es cómo te pueden cobrar: ninguna empresa, registrada o no, puede amenazarte ni exhibirte.',
            },
            { type: 'paragraph', text: 'Lo que no puede pasar:' },
            {
               type: 'unorderedList',
               items: [
                  '**No vas a ir a la cárcel por deber.** La Constitución del Perú dice que no hay prisión por deudas (artículo 2, inciso 24, literal c).',
                  '**Nadie puede amenazarte, insultarte ni avisar a tus contactos** para cobrarte. Eso es cobranza abusiva y, según el caso, puede ser extorsión.',
                  '**No pueden llamarte de noche ni en fin de semana para cobrarte.**',
               ],
            },
            {
               type: 'paragraph',
               text: 'Si te depositaron dinero que no pediste, algo que la SBS señala como frecuente en estas apps, guarda la constancia del depósito y de que no lo solicitaste antes de hacer cualquier pago, y menciónalo en tu denuncia.',
            },
            { type: 'paragraph', text: 'Si decides pagar lo que sí pediste:' },
            {
               type: 'unorderedList',
               items: [
                  'Paga solo el monto que aceptaste y guarda cada comprobante.',
                  'Desconfía de cobros por chat a cuentas personales o de montos nuevos que nunca aceptaste.',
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
         heading: 'Qué hacer si Mastersol te amenaza o contacta a tus contactos',
         blocks: [
            {
               type: 'orderedList',
               items: [
                  '**Guarda evidencia antes de borrar nada.** Capturas de mensajes y llamadas con fecha y número, comprobantes de depósito y de pago, y capturas de lo que aceptaste en la app.',
                  '**Avisa a tus contactos.** Diles que pueden recibir mensajes falsos sobre ti y que no paguen nada a tu nombre.',
                  '**Retira los permisos de la app** en la configuración de tu teléfono, después de guardar la evidencia.',
                  '**Denuncia las amenazas.** Puedes llamar a la Línea 1818 de la Policía, acudir a la comisaría o a la División de Alta Tecnología (DIVINDAT), o denunciar ante el Ministerio Público.',
                  '**Informa a la SBS** al 0-800-10840 (gratuito) o a informalidad@sbs.gob.pe.',
                  '**Presenta un reclamo ante el Indecopi** por cobranza abusiva: correo sacreclamo@indecopi.gob.pe o [Reclama Virtual](https://www.gob.pe/532-presentar-reclamos-en-indecopi).',
                  '**Denuncia el mal uso de tus datos** ante la [Autoridad Nacional de Protección de Datos Personales](https://www.gob.pe/institucion/anpd/noticias) del Ministerio de Justicia.',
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
   // [EM48]: las preguntas (H3) y respuestas son las mismas del FAQPage.
   faqHeading: 'Preguntas frecuentes',
   faqs: [
      {
         q: '¿Mastersol es confiable?',
         a: 'No hay elementos para considerarla confiable. La SBS la incluye en su lista de aplicativos de préstamos informales con cobranza extorsiva, no está en el registro de empresas de préstamos y no publica razón social, RUC ni el costo de sus préstamos.',
      },
      {
         q: '¿Mastersol está registrada en la SBS?',
         a: 'No. No aparece en el registro de empresas de préstamos y/o empeño de la SBS. Aparece en la lista de entidades informales identificadas desde el comunicado del 13 de febrero de 2025.',
      },
      {
         q: '¿Mastersol es una app montadeudas?',
         a: 'La SBS la señala como un aplicativo que cobra con métodos extorsivos: amenaza con informar a tus contactos que eres deudor o con atribuirte conductas que dañan tu honor. Esas son las prácticas que se conocen como montadeudas.',
      },
      {
         q: '¿Qué pasa si no pago Mastersol? ¿Puedo ir a la cárcel?',
         a: 'No. En Perú no hay prisión por deudas. Si recibiste dinero que pediste, la deuda existe, pero nadie puede cobrártela con amenazas, avisando a tus contactos ni llamando de noche o en fin de semana.',
      },
      {
         q: '¿Cómo pago Mastersol de forma segura?',
         a: 'Si decides pagar, hazlo solo por el medio que aparece dentro de la app, paga el monto que aceptaste y guarda el comprobante. No hagas pagos a cuentas personales que te envíen por chat.',
      },
      {
         q: '¿Mastersol funciona en México?',
         a: 'No encontramos a Mastersol en el SIPRES de la Condusef ni en la lista de apps montadeudas del Consejo Ciudadano. Si alguien en México dice ser Mastersol, desconfía.',
      },
      {
         q: '¿Dónde denuncio a Mastersol?',
         a: 'Las amenazas se denuncian ante la Policía (Línea 1818, comisaría o DIVINDAT) o el Ministerio Público. También puedes informar a la SBS al 0-800-10840, presentar un reclamo ante el Indecopi y denunciar el uso indebido de tus datos ante la Autoridad Nacional de Protección de Datos Personales.',
      },
   ],
   closingSections: [
      {
         heading: 'Si ya te están presionando',
         blocks: [
            {
               type: 'paragraph',
               text: 'Si Mastersol u otra app de préstamos está enviando amenazas a ti o a tus contactos, empieza por guardar la evidencia y presentar tu denuncia. Si necesitas ayuda para ordenar tu caso, en MOVAPP la revisión es gratuita y puedes conocer [qué es MOVAPP y cómo orienta](/blog/que-es-movapp/).',
            },
         ],
      },
   ],
   // La ficha no define relacionados: los 4 artículos que enlaza el cuerpo.
   related: [
      'lista-montadeudas',
      'como-identificar-apps-montadeudas',
      'que-pasa-si-no-pagas-montadeudas',
      'que-hacer-si-descargaste-app-montadeudas',
   ],
};

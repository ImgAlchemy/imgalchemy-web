import type { LegalContent } from './types.ts';

const es: LegalContent = {
  privacy: {
    title: 'Política de privacidad',
    description:
      'Qué pasa con tus imágenes en ImgAlchemy: conversión en tu dispositivo, servidor seguro, borrado en 1 hora y cookies de medición solo si aceptas.',
    intro:
      'ImgAlchemy no tiene cuentas, no pide ningún correo electrónico y no vende nada. Esta página explica exactamente qué ocurre con tus imágenes y con los pocos datos que el servicio necesita para funcionar. ImgAlchemy es un proyecto de código abierto personal y sin ánimo de lucro; su código es público en {repo}.',
    sections: [
      {
        heading: 'Tus imágenes',
        body: [
          'La mayoría de las conversiones se hacen por completo en tu navegador: el archivo se lee y se convierte en tu dispositivo y nunca nos llega. Para cada archivo, el conversor indica si se queda en tu dispositivo o si necesita nuestro servidor seguro.',
          'Algunos formatos no se pueden convertir en un navegador (RAW de cámara, PSD, PDF, salida JPEG XL…). En esos casos te pedimos permiso antes de enviar nada. Si aceptas, el archivo viaja por una conexión cifrada hasta nuestro servidor, se convierte al momento y además:',
          {
            list: [
              'el archivo original se borra en cuanto termina la conversión;',
              'el archivo convertido se borra como máximo a los {ttl} minutos, y puedes borrarlo enseguida con el botón de eliminar de su tarjeta;',
              'los archivos se guardan con nombres aleatorios, nunca con su nombre original, y nadie los mira;',
              'la ubicación, los datos de la cámara y el resto de metadatos se eliminan del archivo convertido.',
            ],
          },
          'Si añades una imagen desde un enlace, tu navegador la descarga directamente del sitio que la aloja. Ese sitio ve la petición, con tu dirección IP, como si hubieras abierto la imagen allí; no le enviamos ninguna cookie ni le decimos de qué página vienes. Ni el enlace ni la imagen nos llegan.',
          'No reclamamos ningún derecho sobre tus imágenes ni las usamos para nada que no sea la conversión que pediste: ni análisis, ni entrenamiento, ni cesión a terceros.',
        ],
      },
      {
        heading: 'Datos necesarios para el servicio',
        body: [
          'Para proteger el servidor frente a abusos, tu dirección IP se usa en memoria durante un minuto para limitar el número de peticiones. El límite gratuito de {quota} conversiones diarias en el servidor se cuenta con una huella de tu dirección IP combinada con un secreto que cambia cada día, de modo que no permite identificarte ni relacionar tus visitas de un día con las del siguiente.',
          'Los registros de nuestro servidor guardan errores y eventos técnicos. Nunca contienen tus archivos, sus nombres, los enlaces de descarga ni tu dirección IP.',
        ],
      },
      {
        heading: 'Cookies y almacenamiento en tu navegador',
        body: [
          'ImgAlchemy usa una cookie funcional, NEXT_LOCALE, solo si eliges un idioma con el botón de idioma; recuerda esa elección durante un año. Las cookies de Google Analytics (_ga y _ga_…) solo se guardan si las aceptas en el aviso que aparece en tu primera visita, y duran 13 meses como máximo. Rechazar es tan fácil como aceptar y no cambia nada en el conversor. Tu respuesta se guarda en tu navegador durante seis meses, y puedes cambiarla en cualquier momento con «Configuración de cookies», al pie de cada página. No hay cookies publicitarias.',
          'Tu navegador también guarda, solo en tu dispositivo, tus ajustes de conversión, el último formato elegido, tu tema claro u oscuro, el texto y el logotipo de la herramienta de marca de agua si la usas y, durante la sesión, tu permiso para usar el servidor seguro. Puedes borrarlos cuando quieras desde los ajustes del navegador.',
        ],
      },
      {
        heading: 'Medición de audiencia e informes de errores',
        body: [
          'Contamos las visitas con Cloudflare Web Analytics, que no usa cookies, no guarda direcciones IP y solo nos da cifras agregadas. Si aceptas, Google Analytics también mide cómo se usa el sitio: páginas visitadas, de dónde vienen los visitantes y algunos eventos: archivos añadidos y conversiones (con los formatos, la duración y el peso ahorrado), errores (con su código), descargas y cambios de idioma. Las señales de Google y la personalización de anuncios están desactivadas, los datos se conservan 14 meses, y Google puede tratarlos en Estados Unidos en el marco del Data Privacy Framework UE–EE. UU. Tus imágenes, sus nombres y cualquier dato que pueda identificarte nunca se envían.',
          'Si el sitio o el servidor sufren un error, se puede enviar un informe técnico (el error, la página, la versión del navegador) a nuestro servicio de seguimiento de errores para poder corregirlo. Estos informes no contienen archivos, nombres de archivo ni direcciones IP.',
        ],
      },
      {
        heading: 'Proveedores',
        body: [
          'Estas empresas tratan datos por cuenta nuestra, únicamente para prestar el servicio. La tabla siguiente las muestra con el país donde se tratan los datos.',
        ],
        processors: true,
      },
      {
        heading: 'Base jurídica y tus derechos',
        body: [
          'Según el RGPD, la conversión en nuestro servidor se basa en tu solicitud (la inicias y la aceptas), Google Analytics en tu consentimiento, que puedes retirar en cualquier momento, y la protección frente a abusos, el recuento de visitas y los informes de errores en nuestro interés legítimo en ofrecer un servicio fiable.',
          'Como no guardamos cuentas ni perfiles, normalmente no tenemos ningún dato que te identifique. Aun así, tienes derecho a acceder a tus datos, rectificarlos, suprimirlos y oponerte a su tratamiento: escríbenos a {email}. También puedes presentar una reclamación ante tu autoridad de protección de datos (en España, la AEPD; en Francia, la CNIL).',
        ],
      },
      {
        heading: 'Cambios',
        body: [
          'Si esta política cambia, la nueva versión se publica aquí con su fecha. Última actualización: {updated}.',
        ],
      },
    ],
  },
  terms: {
    title: 'Condiciones de uso',
    description:
      'Las reglas de ImgAlchemy: un conversor de imágenes gratuito y sin cuenta, tus derechos sobre tus archivos, un uso justo del servidor y nuestros límites.',
    intro:
      'ImgAlchemy es un conversor de imágenes gratuito, sin cuenta ni suscripción. Al usarlo aceptas estas condiciones, que hemos querido que sean sencillas.',
    sections: [
      {
        heading: 'El servicio',
        body: [
          'ImgAlchemy convierte imágenes de un formato a otro, en tu navegador cuando es posible y, si no, en nuestro servidor seguro. Es gratuito, sin registro, sin publicidad y sin opciones de pago.',
          'Las conversiones en el servidor están limitadas a archivos de {maxMb} MB y a {quota} conversiones al día por conexión. Las conversiones en tu navegador no tienen límite.',
        ],
      },
      {
        heading: 'Tus archivos',
        body: [
          'Conservas todos los derechos sobre los archivos que conviertes; nosotros no reclamamos ninguno. Eres responsable de tener derecho a usarlos. Los archivos enviados a nuestro servidor se borran como describe la política de privacidad, como máximo a los {ttl} minutos: guarda tus propias copias.',
        ],
      },
      {
        heading: 'Uso justo',
        body: [
          'Te pedimos que no:',
          {
            list: [
              'conviertas contenidos ilegales o que vulneren derechos de otras personas;',
              'intentes saltarte los límites, sobrecargues el servidor ni automatices peticiones a gran escala;',
              'ataques el servicio, su seguridad o los archivos de otras personas.',
            ],
          },
          'Podemos bloquear sin aviso el acceso desde una conexión que no respete estas normas.',
        ],
      },
      {
        heading: 'Sin garantía',
        body: [
          'Hacemos todo lo posible para ofrecer conversiones fieles y fiables, pero el servicio se presta tal cual, sin garantía de disponibilidad ni de resultado. Algunos archivos pueden no convertirse, y una conversión puede cambiar el aspecto de una imagen (formatos con pérdida, colores, metadatos).',
          'En la medida en que lo permita la ley, no respondemos de daños indirectos, pérdidas de datos o lucro cesante derivados del uso del servicio. Nada de estas condiciones limita los derechos que tienes como consumidor.',
        ],
      },
      {
        heading: 'Código abierto',
        body: [
          'ImgAlchemy es un proyecto de código abierto personal y sin ánimo de lucro, llevado por un particular y no por una empresa. Su código fuente se publica con licencia MIT en {repo}: cualquiera puede comprobar cómo funciona. El nombre y el logotipo de ImgAlchemy no están incluidos en esa licencia.',
        ],
      },
      {
        heading: 'Cambios y ley aplicable',
        body: [
          'Estas condiciones pueden cambiar; la versión publicada aquí se aplica desde su fecha. Última actualización: {updated}. Se rigen por la ley francesa. Para cualquier pregunta, escríbenos a {email}.',
        ],
      },
    ],
  },
  local: {
    privacy: {
      0: [
        'Todas las conversiones se hacen por completo en tu navegador: el archivo se lee y se convierte en tu dispositivo y nunca nos llega. No se sube nada, así que no hay nada que guardar, mirar ni borrar por nuestra parte.',
        'La ubicación, los datos de la cámara y el resto de metadatos se eliminan del archivo convertido por defecto. En los ajustes puedes elegir conservar la fecha de captura o todos los datos menos la ubicación; esta solo se conserva si marcas una casilla aparte. Esto también ocurre en tu dispositivo.',
        'Si añades una imagen desde un enlace, tu navegador la descarga directamente del sitio que la aloja. Ese sitio ve la petición, con tu dirección IP, como si hubieras abierto la imagen allí; no le enviamos ninguna cookie ni le decimos de qué página vienes. Ni el enlace ni la imagen nos llegan.',
        'Algunos formatos necesitan más de lo que puede hacer un navegador (RAW de cámara, PSD, PDF, salida JPEG XL). Se anuncian como disponibles próximamente y, mientras tanto, no se envía nada a ningún sitio.',
      ],
      1: [
        'ImgAlchemy no tiene ningún servidor que reciba tus archivos. Como cualquier sitio web, las páginas las entrega nuestro proveedor de alojamiento y su red, que tratan datos técnicos como tu dirección IP solo para servir las páginas y protegerlas frente a ataques.',
      ],
      2: [
        'ImgAlchemy usa una cookie funcional, NEXT_LOCALE, solo si eliges un idioma con el botón de idioma; recuerda esa elección durante un año. Las cookies de Google Analytics (_ga y _ga_…) solo se guardan si las aceptas en el aviso que aparece en tu primera visita, y duran 13 meses como máximo. Rechazar es tan fácil como aceptar y no cambia nada en el conversor. Tu respuesta se guarda en tu navegador durante seis meses, y puedes cambiarla en cualquier momento con «Configuración de cookies», al pie de cada página. No hay cookies publicitarias.',
        'Tu navegador también guarda, solo en tu dispositivo, tus ajustes de conversión, el último formato elegido y tu tema claro u oscuro. Puedes borrarlos cuando quieras desde los ajustes del navegador.',
      ],
      5: [
        'Según el RGPD, Google Analytics se basa en tu consentimiento, que puedes retirar en cualquier momento con «Configuración de cookies»; el recuento de visitas y los informes de errores se basan en nuestro interés legítimo en ofrecer un servicio fiable. Nunca tratamos tus imágenes.',
        'Como no guardamos cuentas ni perfiles, no tenemos ningún dato que te identifique. Aun así, tienes derecho a acceder a tus datos, rectificarlos, suprimirlos y oponerte a su tratamiento: escríbenos a {email}. También puedes presentar una reclamación ante tu autoridad de protección de datos (en España, la AEPD; en Francia, la CNIL).',
      ],
    },
    terms: {
      0: [
        'ImgAlchemy convierte imágenes de un formato a otro en tu navegador. Es gratuito, sin registro, sin publicidad, sin opciones de pago y sin límites.',
        'Algunos formatos que necesitan un servidor (RAW de cámara, PSD, PDF, salida JPEG XL…) llegarán pronto.',
      ],
      1: [
        'Conservas todos los derechos sobre los archivos que conviertes; nosotros no reclamamos ninguno. Eres responsable de tener derecho a usarlos. Tus archivos se quedan en tu dispositivo: nunca los recibimos.',
      ],
    },
  },
};

export default es;

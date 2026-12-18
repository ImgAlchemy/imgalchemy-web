import type { SeoContent } from '@/lib/seo/content.ts';

const UPDATED = '2026-11-30';

export const pairs: SeoContent['pairs'] = {
  'heic-to-jpg': {
    title: 'Convertir HEIC a JPG — gratis y privado',
    description:
      'Convierte gratis fotos HEIC del iPhone a JPG en el navegador, en Windows, Mac, Android o iPhone. Sin registro y sin subir nada.',
    answer:
      'Para convertir HEIC a JPG, suelta tus fotos del iPhone en ImgAlchemy y descarga los JPG. Es gratis, sin registro y funciona en cualquier navegador sin enviar tus fotos a ningún sitio.',
    explainer: [
      'El iPhone y el iPad guardan las fotos en HEIC desde iOS 11, en 2017. La imagen se comprime con el códec de vídeo HEVC (H.265), así que una foto suele ocupar la mitad que un JPEG de calidad parecida. El problema es la compatibilidad: Windows necesita una extensión para abrirla, muchas webs la rechazan al subirla y algunas aplicaciones antiguas solo muestran un error.',
      'El JPG apuesta por lo contrario. Nació en 1992, comprime peor y se abre en cualquier sitio: móviles, ordenadores, navegadores, máquinas de revelado y servicios de fotos.',
      'Por eso pasar de HEIC a JPG es la opción segura cuando mandas fotos a alguien, las subes a un formulario o a una web de compraventa, o las guardas en un archivo que tiene que durar años. ImgAlchemy respeta la orientación de tus fotos, elimina por defecto la ubicación y los datos de la cámara y te deja elegir la calidad del JPG (82 por defecto, un buen equilibrio entre peso y detalle). Safari lee HEIC por sí mismo; en Chrome, Edge y Firefox, ImgAlchemy carga su propio decodificador HEIC la primera vez que sueltas una foto, así que la conversión siempre se hace en tu dispositivo.',
    ],
    faq: [
      {
        q: '¿Cómo convierto HEIC a JPG en Windows?',
        a: 'Abre esta página en Chrome, Edge o Firefox, suelta los archivos HEIC y descarga los JPG. No necesitas las extensiones HEIF o HEVC de Windows: la decodificación se hace en el propio navegador.',
      },
      {
        q: '¿Se pierde calidad al pasar de HEIC a JPG?',
        a: 'Un poco, porque el JPG comprime de otra forma, pero con la calidad 82 por defecto la diferencia apenas se nota. Súbela en Ajustes si vas a editar o imprimir las fotos.',
      },
      {
        q: '¿Es seguro convertir fotos HEIC online?',
        a: 'Sí. Las fotos se convierten dentro de tu navegador y nunca salen de tu dispositivo: no se sube nada y la ubicación se elimina de los JPG por defecto.',
      },
      {
        q: '¿Puedo convertir muchas fotos HEIC a la vez?',
        a: 'Sí. Suelta una carpeta entera o selecciona cientos de fotos: se convierten una tras otra y puedes descargarlas todas juntas en un ZIP.',
      },
      {
        q: '¿Por qué mis fotos del iPhone están en HEIC?',
        a: 'Porque «Alta eficiencia» es el formato por defecto de la cámara. Puedes cambiarlo a «Más compatible» en Ajustes > Cámara > Formatos para hacer fotos directamente en JPG.',
      },
    ],
    updated: UPDATED,
  },
  'heic-to-png': {
    title: 'Convertir HEIC a PNG — gratis y privado',
    description:
      'Convierte fotos HEIC del iPhone a PNG sin pérdida en cualquier navegador, gratis y sin registro. Todo se hace en tu dispositivo.',
    answer:
      'Para convertir HEIC a PNG, suelta las fotos en ImgAlchemy, deja PNG seleccionado y descarga los archivos. Es gratis y la conversión se hace en tu dispositivo en cualquier navegador.',
    explainer: [
      'Las fotos HEIC salen del iPhone y del iPad. Comprimidas con HEVC, pesan poco pero cuesta abrirlas fuera del mundo Apple. El PNG, en cambio, es un formato sin pérdida: una vez que la foto está en PNG, puedes editarla y guardarla las veces que quieras sin añadir ningún artefacto de compresión.',
      'Por eso es el destino adecuado cuando la foto es un punto de partida y no el resultado final: una captura del móvil que vas a anotar, una imagen que retocarás en un editor, un recurso para una maqueta o un recorte que más adelante necesitará transparencia. El precio es el tamaño. Un PNG de una foto suele pesar varias veces más que la misma foto en JPG, porque la compresión sin pérdida no puede descartar el grano fino que tiene cualquier foto real.',
      'Si solo quieres compartir o subir tus fotos, pasar de HEIC a JPG suele ser mejor idea. Si quieres conservar cada píxel tal como se decodificó, elige PNG. ImgAlchemy mantiene la orientación, elimina los metadatos de ubicación y ofrece en Ajustes la optimización OxiPNG, que recorta unos bytes más sin perder nada.',
    ],
    faq: [
      {
        q: '¿Es mejor PNG que JPG para las fotos del iPhone?',
        a: 'El PNG conserva cada píxel, pero genera archivos mucho más grandes. Para compartir basta con JPG; para editar, diseñar o archivar una copia maestra, el PNG es más seguro.',
      },
      {
        q: '¿Por qué mi PNG pesa tanto más que el HEIC?',
        a: 'HEIC usa una compresión moderna con pérdida y PNG una sin pérdida. Las fotos tienen muchísimo detalle fino que el PNG debe guardar entero, y el archivo crece.',
      },
      {
        q: '¿Puedo convertir HEIC a PNG sin subir las fotos?',
        a: 'Sí. Safari decodifica HEIC por sí mismo y los demás navegadores usan el decodificador integrado de ImgAlchemy, así que las fotos se convierten en tu dispositivo y nunca se sube nada.',
      },
      {
        q: '¿El PNG mantiene la transparencia?',
        a: 'Las fotos de cámara no tienen zonas transparentes, así que no hay nada que mantener. Si la imagen HEIC tiene canal alfa, el PNG lo conserva.',
      },
    ],
    updated: UPDATED,
  },
  'webp-to-jpg': {
    title: 'Convertir WebP a JPG — gratis y privado',
    description:
      'Convierte imágenes WebP a JPG en tu navegador: gratis, sin registro y sin subir nada. Conversión por lotes y descarga de todo en un ZIP.',
    answer:
      'Para convertir WebP a JPG, suelta las imágenes en ImgAlchemy y descarga los JPG. Es gratis, sin límites, y tus imágenes nunca salen de tu dispositivo.',
    explainer: [
      'Google lanzó el WebP en 2010 para aligerar las páginas web. Hoy lo muestran todos los navegadores importantes, y por eso tantas imágenes que guardas desde una web acaban siendo archivos .webp. Fuera del navegador la cosa cambia: algunos editores de fotos, versiones antiguas de Office, servicios de impresión y formularios de subida todavía lo rechazan.',
      'El JPG es el comodín universal. Pesa algo más que el WebP con la misma calidad, pero nadie te preguntará qué es. Convertir WebP a JPG es la forma más rápida de usar una imagen descargada en un documento, como adjunto en un correo, en un pedido de copias o en una web que solo acepta JPG.',
      'Un detalle importante: el JPG no admite transparencia. Si el WebP tiene zonas transparentes, como suele pasar con logotipos y stickers, se rellenan de blanco por defecto; puedes elegir otro color de fondo en Ajustes. Si necesitas conservar la transparencia, convierte el WebP a PNG. Los WebP animados se convierten en un JPG fijo con su primer fotograma.',
    ],
    faq: [
      {
        q: '¿Cómo guardo una imagen WebP como JPG?',
        a: 'Guarda la imagen, suelta aquí el archivo .webp y descarga el JPG. Lo convierte tu navegador, así que funciona en Windows, Mac, Linux, Android y iPhone.',
      },
      {
        q: '¿Por qué las webs usan WebP en lugar de JPG?',
        a: 'Según Google, un WebP suele pesar entre un 25 y un 35 % menos que un JPG de calidad parecida, así que las páginas cargan antes.',
      },
      {
        q: '¿Qué pasa con las zonas transparentes al convertir WebP a JPG?',
        a: 'El JPG no puede guardar transparencia, así que esas zonas reciben un color de fondo: blanco por defecto, o el que elijas en Ajustes.',
      },
      {
        q: '¿Convertir WebP a JPG reduce la calidad?',
        a: 'Muy poco. Con la calidad 82 por defecto no verás diferencia en pantalla; usa un valor más alto si vas a imprimir.',
      },
    ],
    updated: UPDATED,
  },
  'webp-to-png': {
    title: 'Convertir WebP a PNG — gratis y privado',
    description:
      'Convierte WebP a PNG conservando la transparencia, directamente en tu navegador. Gratis, sin registro, sin subir nada y con descarga en ZIP.',
    answer:
      'Para convertir WebP a PNG, suelta las imágenes en ImgAlchemy, elige PNG y descarga los archivos. Se conserva la transparencia, es gratis y nada sale de tu dispositivo.',
    explainer: [
      'Un WebP puede ser con pérdida o sin pérdida, y los dos tipos admiten transparencia. El PNG es el veterano formato sin pérdida que entienden todos los editores, herramientas de diseño y sistemas operativos, así que es el destino natural cuando hay que editar un WebP.',
      'Esta conversión es la indicada para logotipos, iconos, stickers, capturas de pantalla y gráficos con bordes nítidos o fondo transparente. Un WebP sin pérdida pasado a PNG mantiene cada píxel. Un WebP con pérdida queda congelado tal cual: el PNG no puede recuperar los detalles que la compresión ya eliminó, pero tampoco añadirá artefactos nuevos por mucho que lo guardes.',
      'Cuenta con archivos más grandes. La compresión PNG funciona muy bien con colores planos y texto, pero bastante peor con fotos, así que una foto WebP puede multiplicar su peso al pasar a PNG. Si es una foto y solo buscas compatibilidad, convertir WebP a JPG da un archivo más ligero. En Ajustes puedes activar la optimización OxiPNG, que vuelve a comprimir el PNG sin pérdida para reducirlo.',
    ],
    faq: [
      {
        q: '¿Pasar de WebP a PNG mantiene la transparencia?',
        a: 'Sí. Las zonas transparentes y semitransparentes se conservan exactamente igual; es el principal motivo para elegir PNG en vez de JPG.',
      },
      {
        q: '¿Por qué el PNG pesa más que el WebP?',
        a: 'El WebP comprime mejor, sobre todo en modo con pérdida. El PNG no pierde nada y guarda más datos, así que la misma imagen ocupa más.',
      },
      {
        q: '¿Puedo convertir un WebP animado a PNG?',
        a: 'Sí: obtienes un PNG animado (APNG), que reproducen todos los navegadores actuales. Algunas apps solo muestran su primer fotograma, así que elige GIF si tienes dudas.',
      },
      {
        q: '¿La conversión se hace en mi ordenador?',
        a: 'Sí. Tu navegador decodifica el WebP y escribe el PNG en local; el archivo nunca se sube.',
      },
    ],
    updated: '2026-12-18',
  },
  'png-to-jpg': {
    title: 'Convertir PNG a JPG — gratis y privado',
    description:
      'Reduce el peso de tus PNG convirtiéndolos a JPG en el navegador. Gratis, sin límites y sin subir nada. Elige calidad y color de fondo.',
    answer:
      'Para convertir PNG a JPG, suelta tus archivos PNG en ImgAlchemy y descarga los JPG. Es gratis, ilimitado, y las imágenes nunca salen de tu dispositivo.',
    explainer: [
      'El PNG guarda las imágenes sin pérdida, algo perfecto para capturas, diagramas y gráficos con texto, pero pesado para fotos. Una foto guardada en PNG suele ocupar de tres a cinco veces más que la misma en un JPG de buena calidad, y eso se nota en páginas lentas, buzones llenos y límites de subida.',
      'Pasar de PNG a JPG cambia una pérdida de detalle pequeña, normalmente invisible, por un archivo mucho más ligero. Tiene sentido para fotos, escaneos y capturas de fotos que quieres enviar por correo, subir o publicar. En imágenes de colores planos con texto nítido, la compresión JPG puede crear halos leves alrededor de las letras; mejor déjalas en PNG o prueba a pasar de PNG a WebP, que se defiende bien en ambos casos.',
      'La otra diferencia es la transparencia. El JPG no la tiene, así que los píxeles transparentes se rellenan con un color de fondo, blanco por defecto. ImgAlchemy te deja elegir ese color y la calidad del JPG, y codifica por defecto con MozJPEG en modo progresivo, lo que da archivos más pequeños a igual calidad que la mayoría de los editores de imagen.',
    ],
    faq: [
      {
        q: '¿Cuánto menos pesa un JPG que un PNG?',
        a: 'En fotos, a menudo de 3 a 5 veces menos con calidad 82. En capturas con grandes zonas planas la ganancia es menor, e incluso puede ganar el PNG.',
      },
      {
        q: '¿Qué pasa con el fondo transparente?',
        a: 'Pasa a ser blanco por defecto. Elige otro color de fondo en Ajustes antes de convertir.',
      },
      {
        q: '¿La conversión de PNG a JPG es sin pérdida?',
        a: 'No, el JPG es un formato con pérdida. Con calidad alta no se nota, pero si necesitas una copia exacta conserva el PNG.',
      },
      {
        q: '¿Puedo convertir PNG a JPG en el móvil?',
        a: 'Sí. Abre esta página en Android o iPhone, elige las imágenes de tu galería y descarga los JPG; la conversión se hace en el propio móvil.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-png': {
    title: 'Convertir JPG a PNG — gratis y privado',
    description:
      'Convierte fotos JPG a PNG sin pérdida en tu navegador, para editar o diseñar. Gratis, sin registro, sin subir nada y con descarga en ZIP.',
    answer:
      'Para convertir JPG a PNG, suelta los archivos JPG en ImgAlchemy, elige PNG y descarga el resultado. Es gratis y la conversión se hace por completo en tu dispositivo.',
    explainer: [
      'Hay dos motivos habituales para pasar de JPG a PNG: una herramienta o una plantilla solo acepta PNG, o la imagen se va a editar varias veces. Cada vez que se guarda un JPG se vuelve a comprimir y pierde algo más de detalle; un PNG se puede editar y guardar una y otra vez sin esa degradación.',
      'Lo que la conversión no hace es devolver calidad. El PNG es una copia exacta del JPG decodificado, artefactos de compresión incluidos, y no crea transparencia por sí solo: el fondo sigue como estaba. Para conseguir un fondo transparente tendrás que recortar el motivo en un editor después de convertir.',
      'El PNG pesará más que el JPG, a veces mucho más en el caso de las fotos, porque guarda cada píxel sin pérdida. Si lo que buscas es un archivo más ligero o más moderno, y no editar, te irá mejor convertir JPG a WebP o JPG a AVIF. En Ajustes, la optimización OxiPNG puede reducir algo más el PNG sin tocar un solo píxel.',
    ],
    faq: [
      {
        q: '¿Convertir JPG a PNG mejora la calidad?',
        a: 'No. El PNG mantiene el JPG tal cual, artefactos incluidos. Solo evita nuevas pérdidas cuando editas y vuelves a guardar.',
      },
      {
        q: '¿El PNG tendrá fondo transparente?',
        a: 'No. Un JPG no tiene transparencia, así que el PNG resultante conserva el mismo fondo opaco. Si lo necesitas, quita el fondo después en un editor.',
      },
      {
        q: '¿Por qué mi PNG pesa más que el JPG?',
        a: 'La compresión PNG es sin pérdida: guarda todo el detalle fino de la foto, y eso ocupa más que la compresión con pérdida del JPG.',
      },
      {
        q: '¿Cómo convierto varios JPG a PNG a la vez?',
        a: 'Selecciona o suelta todos los archivos juntos. Se convierten en paralelo y puedes descargarlos en un solo ZIP.',
      },
    ],
    updated: UPDATED,
  },
  'png-to-webp': {
    title: 'Convertir PNG a WebP — gratis y privado',
    description:
      'Aligera tus PNG para la web: conviértelos a WebP en el navegador, con transparencia. Gratis, sin límites y sin subir ningún archivo.',
    answer:
      'Para convertir PNG a WebP, suelta tus PNG en ImgAlchemy y descarga los archivos WebP. Es gratis, mantiene la transparencia y funciona por completo en tu navegador.',
    explainer: [
      'El WebP se diseñó para sustituir en la web tanto al JPG como al PNG. En modo sin pérdida suele pesar alrededor de una cuarta parte menos que un PNG, y en modo con pérdida puede dejar una foto PNG muchísimo más ligera sin renunciar a la transparencia, algo que el JPG no puede hacer.',
      'Esa combinación convierte el paso de PNG a WebP en la optimización clásica de cualquier web: fotos de producto sobre fondo blanco o transparente, ilustraciones, banners y capturas. Imágenes más ligeras significan páginas más rápidas, mejores Core Web Vitals y menos ancho de banda, y todos los navegadores actuales muestran WebP.',
      'ImgAlchemy usa por defecto WebP con pérdida a calidad 80, adecuado para fotos y para la mayoría de gráficos. Para logotipos, texto y pixel art, activa el modo sin pérdida en Ajustes y conservarás cada píxel; sube el esfuerzo para arañar unos bytes más a cambio de una conversión más lenta. Guarda tus PNG originales por si los necesitas para imprimir o para programas que aún no abren WebP.',
    ],
    faq: [
      {
        q: '¿Es mejor WebP que PNG?',
        a: 'Para la web, normalmente sí: archivos más ligeros y con transparencia. El PNG sigue siendo más compatible con programas antiguos y con imprenta.',
      },
      {
        q: '¿Pasar de PNG a WebP mantiene la transparencia?',
        a: 'Sí, tanto en WebP con pérdida como sin pérdida. Los bordes semitransparentes también se conservan.',
      },
      {
        q: '¿Uso WebP con pérdida o sin pérdida?',
        a: 'Con pérdida para fotos y la mayoría de imágenes; sin pérdida para logotipos, texto, capturas y pixel art, donde cada píxel importa.',
      },
      {
        q: '¿Todos los navegadores admiten WebP?',
        a: 'Sí: Chrome, Edge, Firefox y Safari (desde la versión 14) muestran WebP.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-webp': {
    title: 'Convertir JPG a WebP — gratis y privado',
    description:
      'Convierte fotos JPG a WebP para que tu web cargue más rápido, gratis y en el navegador. Sin subir nada, sin límites, con control de calidad.',
    answer:
      'Para convertir JPG a WebP, suelta tus fotos en ImgAlchemy y descarga los archivos WebP. Es gratis, sin límites, y las fotos nunca salen de tu dispositivo.',
    explainer: [
      'Google calcula que las imágenes WebP pesan entre un 25 y un 35 % menos que los JPG de calidad comparable. En una página llena de fotos, el ahorro se nota en tiempo de carga, datos móviles y coste de alojamiento; por eso herramientas de rendimiento como Lighthouse recomiendan servir las imágenes en WebP.',
      'Convertir JPG a WebP vuelve a codificar la foto, así que parte del mejor JPG que tengas: lo ideal es el original de la cámara o la exportación de tu editor, no una imagen que ya se ha comprimido varias veces. Con la calidad 80 por defecto, casi nadie distingue el WebP del JPG en pantalla.',
      'El WebP está pensado para publicar: webs, tiendas online, blogs y apps. Para mandar fotos a otras personas o imprimirlas, el JPG sigue siendo más compatible, así que guarda los originales. Si estás optimizando una web y tu público usa navegadores recientes, compara también con la conversión de JPG a AVIF, que a menudo baja aún más.',
    ],
    faq: [
      {
        q: '¿Cuánto menos pesa un WebP que un JPG?',
        a: 'Normalmente entre un 25 y un 35 % con calidad visual parecida, según la foto. Prueba varios niveles de calidad para encontrar tu equilibrio.',
      },
      {
        q: '¿Se pierde calidad al convertir JPG a WebP?',
        a: 'Es una segunda compresión con pérdida, pero con calidad 80 la diferencia no se aprecia en un uso normal.',
      },
      {
        q: '¿El WebP es bueno para el SEO?',
        a: 'Las imágenes ligeras aceleran las páginas, y la velocidad forma parte de la experiencia de página que mide Google. El formato en sí no es un factor de posicionamiento.',
      },
      {
        q: '¿Puedo convertir JPG a WebP de forma masiva?',
        a: 'Sí. Suelta una carpeta de fotos: se convierten en paralelo en tu navegador y se descargan juntas en un ZIP.',
      },
    ],
    updated: UPDATED,
  },
  'avif-to-jpg': {
    title: 'Convertir AVIF a JPG — gratis y privado',
    description:
      'Abre tus imágenes AVIF en cualquier sitio convirtiéndolas a JPG. Gratis, en el navegador, sin registro y sin subir nada. Descarga en ZIP.',
    answer:
      'Para convertir AVIF a JPG, suelta los archivos AVIF en ImgAlchemy y descarga los JPG. Es gratis y la conversión se hace en tu dispositivo, sin subir nada.',
    explainer: [
      'El AVIF es un formato de imagen reciente, basado en el códec de vídeo AV1 y publicado por la Alliance for Open Media en 2019. Es muy eficiente, a menudo más ligero que el WebP con la misma calidad, y los navegadores modernos lo muestran. Por eso cada vez más webs sirven AVIF, y por eso algunas imágenes que guardas de internet resultan ser archivos .avif.',
      'El problema llega cuando la imagen sale del navegador. Muchos visores de fotos, paquetes ofimáticos, móviles antiguos, servicios de impresión y formularios de subida aún no saben abrir AVIF. Convertirlo a JPG te da un archivo que funciona en todas partes, a cambio de un tamaño mayor.',
      'Igual que el JPG, el AVIF se usa sobre todo con pérdida, así que la conversión apenas resta algo más de lo que el AVIF ya había perdido. El AVIF también puede tener transparencia y el JPG no: las zonas transparentes se rellenan de blanco por defecto, o del color que elijas en Ajustes. Si quieres conservar la transparencia, convierte el AVIF a PNG.',
    ],
    faq: [
      {
        q: '¿Por qué no puedo abrir un archivo AVIF?',
        a: 'Fuera de los navegadores el soporte todavía es irregular, sobre todo en apps antiguas de Windows y editores de fotos. Al convertirlo a JPG, la imagen se abre en cualquier sitio.',
      },
      {
        q: '¿Es mejor AVIF que JPG?',
        a: 'En compresión, sí: un AVIF suele pesar la mitad que un JPG de calidad similar. El JPG gana en compatibilidad.',
      },
      {
        q: '¿La conversión de AVIF a JPG funciona en iPhone?',
        a: 'Sí. Safari admite AVIF desde iOS 16 y los dispositivos más antiguos usan nuestro decodificador integrado, así que la conversión se hace en el móvil.',
      },
      {
        q: '¿Qué pasa con la transparencia del AVIF?',
        a: 'El JPG no la tiene, así que los píxeles transparentes reciben un color de fondo, blanco por defecto. Usa la conversión de AVIF a PNG para conservarla.',
      },
    ],
    updated: UPDATED,
  },
  'avif-to-png': {
    title: 'Convertir AVIF a PNG — gratis y privado',
    description:
      'Convierte AVIF a PNG manteniendo la transparencia, directamente en tu navegador. Gratis, sin registro, sin subir nada y con ZIP para lotes.',
    answer:
      'Para convertir AVIF a PNG, suelta las imágenes AVIF en ImgAlchemy, selecciona PNG y descarga los archivos. Se mantiene la transparencia y la conversión no sale de tu dispositivo.',
    explainer: [
      'El AVIF puede guardar imágenes transparentes con una compresión excelente, y por eso se usa mucho para stickers, recortes de producto e ilustraciones en webs modernas. Las herramientas de edición y diseño son otra historia: muchas todavía no abren AVIF, mientras que el PNG funciona en todas.',
      'Al convertir AVIF a PNG obtienes una copia sin pérdida de la imagen decodificada, con su canal alfa. A partir de ahí puedes editar, superponer capas y guardar tantas veces como quieras sin añadir artefactos. Los detalles que el codificador AVIF ya descartó no vuelven, pero no se pierde nada más.',
      'El PNG pesará bastante más que el AVIF: es el coste de guardar sin pérdida. Para un archivo que solo se va a ver o compartir, la conversión de AVIF a JPG es más ligera, aunque elimina la transparencia. Nuestro conversor lee el AVIF con el decodificador de tu navegador cuando lo tiene y, si no, con uno integrado, así que funciona en cualquier navegador.',
    ],
    faq: [
      {
        q: '¿Pasar de AVIF a PNG mantiene el fondo transparente?',
        a: 'Sí. El canal alfa se copia al PNG, incluidos los bordes suaves semitransparentes.',
      },
      {
        q: '¿Qué es mejor, AVIF o PNG?',
        a: 'El AVIF es muchísimo más ligero; el PNG no pierde nada y lo entiende todo el mundo. AVIF para publicar, PNG para editar.',
      },
      {
        q: '¿Puedo convertir AVIF a PNG con Paint en Windows?',
        a: 'Solo si instalas códecs adicionales. Esta página convierte en cualquier navegador sin instalar nada.',
      },
      {
        q: '¿Se sube mi imagen AVIF a algún sitio?',
        a: 'No. El AVIF se decodifica y el PNG se escribe dentro de tu navegador.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-avif': {
    title: 'Convertir JPG a AVIF — gratis y privado',
    description:
      'Comprime fotos JPG en AVIF para tener imágenes web muy ligeras. Gratis, en tu navegador, sin subir nada. Elige calidad y velocidad.',
    answer:
      'Para convertir JPG a AVIF, suelta tus fotos en ImgAlchemy, selecciona AVIF y descarga los archivos. Es gratis y la codificación se hace en tu dispositivo.',
    explainer: [
      'El AVIF es uno de los formatos de imagen más eficientes que existen. Construido sobre el códec AV1, libre de regalías, suele producir archivos de la mitad de tamaño que un JPG de calidad visual parecida, y con poco peso mantiene degradados y cielos más limpios que el JPG. Chrome, Edge, Firefox y Safari 16 o posterior lo muestran.',
      'Por eso convertir JPG a AVIF es una gran optimización para webs con muchas fotos, galerías y tiendas online. Se trata de una segunda compresión con pérdida, así que parte del JPG de mayor calidad que tengas. La calidad 60 por defecto en nuestra escala AVIF da un resultado comparable a un buen JPG; súbela para imágenes con mucho detalle.',
      'Codificar AVIF exige bastante. La conversión se ejecuta en workers en segundo plano para que la página siga respondiendo, pero los lotes grandes tardan más que con WebP. El ajuste de esfuerzo equilibra velocidad y peso final. Guarda tus JPG originales: el AVIF es para publicar y los programas antiguos no lo abren.',
    ],
    faq: [
      {
        q: '¿Cuánto menos pesa un AVIF que un JPG?',
        a: 'A menudo alrededor de un 50 %, a veces más, con calidad visual similar. La ganancia exacta depende de la foto y de los ajustes.',
      },
      {
        q: '¿Por qué convertir a AVIF es más lento que a WebP?',
        a: 'El codificador AV1 busca más a fondo el resultado más eficiente. Baja el esfuerzo para obtener archivos algo mayores, pero más rápido.',
      },
      {
        q: '¿El iPhone admite AVIF?',
        a: 'Sí, Safari muestra AVIF desde iOS 16 y macOS Ventura.',
      },
      {
        q: '¿AVIF o WebP para mi web?',
        a: 'El AVIF suele ganar en peso; el WebP, en velocidad de codificación y en soporte de navegadores antiguos. Muchas webs sirven AVIF con un respaldo en WebP o JPG.',
      },
    ],
    updated: UPDATED,
  },
  'png-to-avif': {
    title: 'Convertir PNG a AVIF — gratis y privado',
    description:
      'Convierte PNG a AVIF y reduce el peso de la imagen sin perder la transparencia. Gratis, en tu navegador, sin registro y sin subir nada.',
    answer:
      'Para convertir PNG a AVIF, suelta tus archivos PNG en ImgAlchemy, selecciona AVIF y descarga el resultado. Se mantiene la transparencia y los archivos nunca salen de tu dispositivo.',
    explainer: [
      'El PNG no pierde nada y lo abre cualquier programa, pero pesa mucho. El AVIF también admite transparencia, con la compresión moderna de AV1, así que una ilustración, un recorte de producto o una captura en PNG puede quedarse en una fracción de su tamaño sin perder el fondo transparente.',
      'La ganancia es más espectacular en los PNG fotográficos, que se comprimen mal sin pérdida. En gráficos planos con texto el AVIF sigue siendo más ligero, pero revisa el resultado con la calidad elegida: los ajustes muy bajos pueden suavizar las líneas finas. Para logotipos e iconos que deben quedar perfectos al píxel, convertir PNG a WebP sin pérdida es la optimización más segura.',
      'El AVIF está pensado para webs y apps; todos los navegadores actuales lo muestran, pero muchos programas de escritorio todavía no lo abren, así que conserva los PNG originales. El codificador se ejecuta en workers en segundo plano dentro del navegador, de modo que ni los lotes grandes bloquean la página.',
      'Un caso típico es el catálogo de una tienda: cientos de fotos recortadas sobre fondo transparente que el AVIF puede dejar varias veces más ligeras que los PNG originales.',
    ],
    faq: [
      {
        q: '¿El AVIF admite transparencia como el PNG?',
        a: 'Sí. El AVIF tiene un canal alfa completo, así que los fondos transparentes sobreviven a la conversión.',
      },
      {
        q: '¿La conversión de PNG a AVIF es sin pérdida?',
        a: 'No, nuestra salida AVIF es con pérdida. Con la calidad por defecto la diferencia cuesta de ver, pero guarda el PNG si necesitas una copia exacta.',
      },
      {
        q: '¿Cómo hago más ligeras las imágenes de mi web?',
        a: 'Convierte los PNG y JPG a AVIF o WebP, redimensiónalos al tamaño al que se muestran y guarda los originales para editar.',
      },
      {
        q: '¿Los archivos AVIF se abren en Photoshop?',
        a: 'Solo en versiones recientes o con plugins. Usa el PNG para editar y el AVIF para publicar.',
      },
    ],
    updated: UPDATED,
  },
  'png-to-ico': {
    title: 'Convertir PNG a ICO — favicons gratis',
    description:
      'Crea un favicon ICO de varios tamaños a partir de un PNG en tu navegador: 16, 32, 48 y 256 px en un solo archivo. Gratis y sin subir nada.',
    answer:
      'Para convertir PNG a ICO, suelta un PNG cuadrado en ImgAlchemy y descarga el archivo ICO, que incluye los tamaños de 16, 32, 48 y 256 píxeles. Es gratis y funciona en tu navegador.',
    explainer: [
      'El ICO es el formato de iconos de Windows y el formato tradicional del archivo favicon.ico que los navegadores buscan en la raíz de una web. Su particularidad es que un solo archivo contiene varios tamaños del mismo icono, para que cada lugar donde aparece (una pestaña, un acceso directo, la barra de tareas) use el que se ve más nítido.',
      'ImgAlchemy crea ese archivo a partir de tu PNG: encaja la imagen en un cuadrado transparente para cada tamaño y guarda cada uno como PNG dentro del ICO, algo que admiten todos los sistemas modernos. Por defecto obtienes 16, 32, 48 y 256 píxeles; en Ajustes puedes elegir un conjunto más reducido.',
      'Parte de un PNG cuadrado de al menos 256×256 con fondo transparente y mantén un diseño sencillo: a 16 píxeles, el texto fino y las líneas delgadas desaparecen. Las webs modernas suelen declarar además iconos PNG y un favicon SVG en el HTML, pero un favicon.ico en la raíz sigue siendo el respaldo más universal.',
    ],
    faq: [
      {
        q: '¿De qué tamaño debe ser el PNG de un favicon?',
        a: 'Parte de un PNG cuadrado de al menos 256×256 píxeles. Las versiones más pequeñas del ICO se generan a partir de él.',
      },
      {
        q: '¿Qué tamaños incluye el archivo ICO?',
        a: '16, 32, 48 y 256 píxeles por defecto. En Ajustes hay conjuntos más reducidos, como 16, 32 y 48.',
      },
      {
        q: '¿El ICO mantiene la transparencia?',
        a: 'Sí. Cada tamaño se guarda como PNG dentro del ICO, con su canal alfa.',
      },
      {
        q: '¿Cómo añado un favicon.ico a mi web?',
        a: 'Coloca el archivo en la raíz del sitio, como /favicon.ico. Los navegadores lo piden automáticamente; también puedes declararlo con una etiqueta link rel="icon".',
      },
    ],
    updated: UPDATED,
  },
  'svg-to-png': {
    title: 'Convertir SVG a PNG — gratis y privado',
    description:
      'Rasteriza archivos SVG a PNG con transparencia, de forma segura en tu navegador. Gratis, sin registro, sin subir nada y con descarga en ZIP.',
    answer:
      'Para convertir SVG a PNG, suelta los archivos SVG en ImgAlchemy y descarga los PNG. Se mantiene la transparencia y los archivos se convierten en tu navegador.',
    explainer: [
      'Un SVG describe la imagen con formas y texto en lugar de píxeles, así que se ve nítido a cualquier tamaño. Es perfecto para logotipos e iconos en la web, pero muchos sitios siguen pidiendo un mapa de bits: redes sociales, firmas de correo, programas de presentaciones, tiendas de apps y editores antiguos.',
      'Convertir SVG a PNG dibuja el gráfico en píxeles al tamaño definido en el SVG y deja transparentes las zonas transparentes. El PNG es el destino adecuado porque no pierde nada: bordes y colores planos quedan limpios, sin los halos que el JPG añadiría a su alrededor.',
      'Por seguridad, el SVG se dibuja igual que lo haría una etiqueta de imagen: los scripts que contenga nunca se ejecutan y las imágenes o fuentes externas nunca se descargan. Por eso un SVG que depende de fuentes web cargadas desde otro sitio se muestra con una fuente alternativa; convertir el texto en contornos en tu programa de diseño lo evita. Los archivos sin tamaño declarado se dibujan con 1024 píxeles de ancho.',
    ],
    faq: [
      {
        q: '¿De qué tamaño será el PNG?',
        a: 'El ancho y el alto declarados en el SVG. Si no tiene tamaño, se dibuja con 1024 píxeles de ancho, respetando las proporciones.',
      },
      {
        q: '¿Pasar de SVG a PNG mantiene el fondo transparente?',
        a: 'Sí. Las zonas sin relleno siguen siendo transparentes en el PNG.',
      },
      {
        q: '¿Por qué el texto se ve distinto en el PNG?',
        a: 'Las fuentes web externas no se cargan, por seguridad. Convierte el texto en contornos en tu editor o incrusta la fuente en el SVG.',
      },
      {
        q: '¿Es seguro convertir un archivo SVG?',
        a: 'Sí. El SVG se dibuja como una imagen, así que ningún script que contenga llega a ejecutarse, y no se sube nada.',
      },
    ],
    updated: UPDATED,
  },
  'gif-to-webp': {
    title: 'Convertir GIF a WebP — gratis y privado',
    description:
      'Convierte imágenes GIF en archivos WebP más ligeros en tu navegador. Gratis, sin registro y sin subir nada. Conversión por lotes y ZIP.',
    answer:
      'Para convertir GIF a WebP, suelta los archivos GIF en ImgAlchemy y descarga las imágenes WebP. Es gratis y funciona en tu dispositivo.',
    explainer: [
      'El GIF es de 1987. Está limitado a 256 colores por fotograma y comprime mal, por eso los archivos GIF suelen pesar sorprendentemente mucho. El WebP admite millones de colores y transparencia completa, y normalmente es mucho más ligero.',
      'Las animaciones siguen siendo animaciones: se convierten todos los fotogramas, con su duración y el número de repeticiones del original. ImgAlchemy guarda solo la parte que cambia de un fotograma a otro, y el WebP suele pesar la mitad que el GIF o menos. En Ajustes puedes cambiar la velocidad, el número de reproducciones o quitar uno de cada dos fotogramas para aligerarlo más. Los GIF estáticos, como logotipos antiguos y botones, se convierten igual de bien.',
      'Todos los navegadores actuales muestran WebP, así que las imágenes convertidas pueden ir directas a una web. Para gráficos de colores planos con texto, activa el modo sin pérdida en Ajustes y los bordes quedarán nítidos.',
      'Los botones, insignias y banners antiguos en GIF son buenos candidatos: el WebP conserva su aspecto, admite bordes semitransparentes y carga antes en conexiones móviles.',
    ],
    faq: [
      {
        q: '¿El WebP pesa menos que el GIF?',
        a: 'Casi siempre, y en imágenes fijas suele ser varias veces más ligero, con muchos más colores disponibles.',
      },
      {
        q: '¿Pasar de GIF a WebP mantiene la animación?',
        a: 'Sí. Se conservan todos los fotogramas, su duración y las repeticiones, y la tarjeta del archivo indica cuántos fotogramas tiene el WebP.',
      },
      {
        q: '¿El WebP conserva la transparencia del GIF?',
        a: 'Sí, y mejor: el WebP admite píxeles semitransparentes, mientras que el GIF solo los tiene totalmente transparentes.',
      },
      {
        q: '¿Puedo usar WebP en lugar de GIF en mi web?',
        a: 'Sí, todos los navegadores actuales muestran WebP, y las imágenes más ligeras aceleran las páginas.',
      },
    ],
    updated: '2026-12-18',
  },
  'webp-to-gif': {
    title: 'Convertir WebP a GIF — gratis y privado',
    description:
      'Convierte imágenes WebP a GIF para apps y programas antiguos que lo exigen. Gratis, en tu navegador, sin subir nada. Elige el número de colores.',
    answer:
      'Para convertir WebP a GIF, suelta los archivos WebP en ImgAlchemy, selecciona GIF y descarga el resultado. Es gratis y la conversión se queda en tu dispositivo.',
    explainer: [
      'El GIF es antiguo y limitado, pero hay sitios que no aceptan otra cosa: apps de mensajería y foros que admiten GIF pero no WebP, gestores de contenido veteranos, newsletters y programas anteriores al WebP. Convertir WebP a GIF es una cuestión de compatibilidad.',
      'El límite principal es el color. Un GIF admite como máximo 256 colores, así que ImgAlchemy crea la mejor paleta posible para tu imagen; en las fotos pueden aparecer bandas, mientras que logotipos, iconos e ilustraciones planas se convierten sin problemas. Puedes reducir el número de colores en Ajustes para aligerar el archivo.',
      'La transparencia se mantiene, pero el GIF solo conoce píxeles totalmente transparentes o totalmente opacos, así que los bordes suaves se vuelven duros. Un WebP animado se convierte en un GIF animado con los mismos fotogramas y el mismo ritmo, normalmente más pesado: reduce los colores o quita uno de cada dos fotogramas para aligerarlo. Para fotos que vas a compartir mucho, convertir WebP a JPG da un resultado más bonito y ligero.',
      'Con stickers y gráficos sencillos de pocos colores, el GIF suele quedar ligero e idéntico al WebP.',
    ],
    faq: [
      {
        q: '¿Por qué mi GIF se ve granulado?',
        a: 'El GIF está limitado a 256 colores. Las fotos con degradados suaves pierden matices; los gráficos con pocos colores se ven igual.',
      },
      {
        q: '¿Pasar de WebP a GIF mantiene la animación?',
        a: 'Sí. Un WebP animado da un GIF animado con los mismos fotogramas, el mismo ritmo y las mismas repeticiones.',
      },
      {
        q: '¿Cómo hago que el GIF pese menos?',
        a: 'Baja el número de colores en Ajustes. Con 64 o 128 colores suele bastar para gráficos sencillos.',
      },
      {
        q: '¿Se mantiene el fondo transparente?',
        a: 'Sí, pero el GIF solo tiene transparencia de todo o nada, así que los bordes semitransparentes pasan a ser sólidos o transparentes.',
      },
    ],
    updated: '2026-12-18',
  },
  'apng-to-gif': {
    title: 'Convertir APNG a GIF — gratis y privado',
    description:
      'Convierte PNG animados en GIF que se ven en todas partes, con todos los fotogramas y su ritmo. Gratis, en tu navegador y sin subir nada.',
    answer:
      'Para convertir APNG a GIF, suelta los PNG animados en ImgAlchemy y descarga los GIF. Se conservan todos los fotogramas, es gratis y los archivos se quedan en tu dispositivo.',
    explainer: [
      'El APNG es la versión animada del PNG. Muestra millones de colores y transparencia suave, y todos los navegadores actuales lo reproducen, pero en otros sitios no es así: clientes de correo, programas de oficina, móviles antiguos y varias apps de chat enseñan solo el primer fotograma, quieto. El GIF es la animación que todos entienden.',
      'ImgAlchemy lee cada fotograma del APNG, con su posición, su duración y su mezcla, y escribe un GIF con el mismo ritmo. Se elige una sola paleta de hasta 256 colores para toda la animación, así los tonos no parpadean de un fotograma a otro, y el tramado sugiere los matices que faltan.',
      'Cambian dos cosas. Los píxeles semitransparentes pasan a ser transparentes u opacos, porque el GIF no tiene nada intermedio, y una animación con fotos o degradados puede pesar más. Para aligerarla, baja el número de colores, quita uno de cada dos fotogramas o fija un peso máximo en la página Optimizar GIF.',
      'Los casos habituales son stickers animados, grabaciones de pantalla guardadas como APNG, indicadores de carga y emojis exportados de programas de diseño. Un PNG normal, sin animación, también sirve y da un GIF fijo.',
    ],
    faq: [
      {
        q: '¿Qué diferencia hay entre APNG y GIF?',
        a: 'El APNG tiene millones de colores y transparencia suave; el GIF, 256 colores y transparencia de todo o nada. A cambio, muchas más apps entienden el GIF.',
      },
      {
        q: '¿Cómo sé si mi PNG está animado?',
        a: 'Ábrelo en un navegador: un APNG se mueve. Tras la conversión, la tarjeta del archivo indica también cuántos fotogramas se conservaron.',
      },
      {
        q: '¿El GIF pesará más que el APNG?',
        a: 'A veces, sobre todo con fotos y degradados. Los dibujos planos con pocos colores suelen quedar más ligeros.',
      },
      {
        q: '¿Se mantiene la velocidad de la animación?',
        a: 'Sí, fotograma a fotograma. También puedes ralentizarla o acelerarla, de ×0,5 a ×2, en Ajustes.',
      },
    ],
    updated: '2026-12-18',
  },
  'jfif-to-jpg': {
    title: 'Convertir JFIF a JPG — gratis y privado',
    description:
      'Convierte archivos .jfif en imágenes .jpg estándar directamente en tu navegador. Gratis, sin subir nada y con descarga en ZIP para lotes.',
    answer:
      'Para convertir JFIF a JPG, suelta los archivos .jfif en ImgAlchemy y descárgalos como .jpg. Es gratis, instantáneo, y las imágenes nunca salen de tu dispositivo.',
    explainer: [
      'Un archivo .jfif es un JPEG. JFIF, el JPEG File Interchange Format, es la forma estándar de guardar imágenes JPEG desde principios de los noventa; la extensión .jfif aparece sobre todo cuando Windows guarda una imagen desde el navegador, por un ajuste del registro que asocia ese tipo de imagen a esa extensión.',
      'La imagen está bien, pero algunos formularios de subida, apps y servicios online comprueban la extensión y rechazan todo lo que no sea .jpg o .jpeg. Por eso suele bastar con una conversión rápida de JFIF a JPG.',
      'ImgAlchemy lee el archivo por su contenido y no por su nombre: lo reconoce como JPEG y escribe un .jpg estándar. Puedes mantener la calidad alta en Ajustes para que no haya ningún cambio visible, y los metadatos de ubicación se eliminan por defecto. Si solo tienes un archivo y te fías de él, renombrar .jfif a .jpg también funciona.',
      'De paso, la conversión deja el archivo limpio: un nombre .jpg correcto, la orientación aplicada a los píxeles y ningún metadato oculto viajando con la foto.',
    ],
    faq: [
      {
        q: '¿Qué es un archivo JFIF?',
        a: 'Una imagen JPEG con la extensión .jfif. JFIF es el formato de archivo que hay detrás de la mayoría de las imágenes JPEG.',
      },
      {
        q: '¿Puedo simplemente renombrar .jfif a .jpg?',
        a: 'Normalmente sí, porque es el mismo formato. Convertir es más seguro cuando tienes muchos archivos o quieres eliminar los metadatos.',
      },
      {
        q: '¿Por qué Windows guarda las imágenes como JFIF?',
        a: 'En algunos equipos, un ajuste del registro asocia el tipo JPEG a la extensión .jfif, y los navegadores la usan al guardar.',
      },
      {
        q: '¿Convertir JFIF a JPG reduce la calidad?',
        a: 'La imagen se vuelve a codificar; con la calidad 82 por defecto el cambio es invisible, y con ajustes más altos queda aún más fiel.',
      },
    ],
    updated: UPDATED,
  },
  'tiff-to-jpg': {
    title: 'Convertir TIFF a JPG — gratis y privado',
    description:
      'Convierte escaneos y fotos TIFF pesados en JPG ligeros en tu navegador. Gratis, sin subir nada, aviso multipágina y ZIP para lotes.',
    answer:
      'Para convertir TIFF a JPG, suelta los archivos TIFF en ImgAlchemy y descarga los JPG. Es gratis y la conversión se hace en tu dispositivo.',
    explainer: [
      'El TIFF existe desde 1986 y sigue siendo el formato de escáneres, fotografía profesional e imprenta. Puede guardar imágenes sin pérdida y con mucha profundidad de color, lo que hace que los archivos pesen mucho: una sola página escaneada o una foto puede ocupar decenas de megas.',
      'Para compartir, enviar por correo o publicar en la web, esos archivos resultan poco prácticos, y muchos navegadores y móviles ni siquiera muestran un TIFF. Convertirlo a JPG reduce muchísimo el tamaño y mantiene una calidad más que suficiente para pantalla y copias normales.',
      'ImgAlchemy lee TIFF sin comprimir, LZW y Deflate con su propio decodificador, así que funciona en cualquier navegador. Un TIFF puede tener varias páginas, como un escaneo multipágina; por ahora se convierte la primera y la tarjeta del archivo indica cuántas tenía. Conserva tus TIFF originales para archivar e imprimir a nivel profesional.',
      'Un caso típico es una serie de documentos o negativos escaneados: en JPG, un álbum entero se vuelve lo bastante ligero para enviarlo por correo o subirlo a un servicio de fotos.',
    ],
    faq: [
      {
        q: '¿Por qué los archivos TIFF pesan tanto?',
        a: 'Suelen guardar la imagen sin pérdida, a veces con 16 bits por canal, así que conservan cada detalle a costa del tamaño.',
      },
      {
        q: '¿Puedo convertir un TIFF de varias páginas a JPG?',
        a: 'Por ahora se convierte la primera página, y la tarjeta muestra cuántas páginas tiene el archivo.',
      },
      {
        q: '¿Basta con un JPG en lugar de un TIFF?',
        a: 'Para pantalla, correo y la mayoría de copias, sí, con calidad alta. Para archivo e imprenta profesional, conserva el TIFF.',
      },
      {
        q: '¿Necesito Photoshop para abrir un TIFF?',
        a: 'No. Esta página convierte TIFF en cualquier navegador, y el JPG se abre en todas partes.',
      },
    ],
    updated: UPDATED,
  },
  'bmp-to-jpg': {
    title: 'Convertir BMP a JPG — gratis y privado',
    description:
      'Reduce el peso de tus imágenes BMP convirtiéndolas a JPG en el navegador. Gratis, sin límites, sin subir nada y con descarga en ZIP.',
    answer:
      'Para convertir BMP a JPG, suelta los archivos BMP en ImgAlchemy y descarga los JPG. Es gratis, ilimitado y funciona en tu dispositivo.',
    explainer: [
      'El BMP es el formato de mapa de bits de Windows. Normalmente guarda cada píxel sin ninguna compresión, por eso un BMP suele pesar diez veces más que la misma imagen en JPG. Programas antiguos, capturas de sistemas viejos y algunas herramientas industriales o científicas todavía generan BMP.',
      'Al convertirlos a JPG pasan a ser lo bastante ligeros para enviarlos por correo, subirlos y guardarlos, y cualquier móvil o web los abre. En fotos y escaneos, la pérdida de calidad es invisible con los ajustes habituales.',
      'Para capturas, diagramas e imágenes con texto, el PNG suele ser mejor destino que el JPG: no pierde nada, sigue pesando mucho menos que el BMP y mantiene nítidas las letras. Las dos conversiones se hacen por completo en tu navegador.',
      'Capturas de versiones antiguas de Windows, imágenes exportadas por instrumentos de medida y fotos de las primeras cámaras digitales son ejemplos típicos. Como el BMP es tan sencillo, tu navegador lo decodifica directamente: incluso los lotes grandes se convierten rápido, sin subir nada, y puedes descargar todos los resultados en un único ZIP.',
    ],
    faq: [
      {
        q: '¿Cuánto menos pesa un JPG que un BMP?',
        a: 'En fotos, a menudo de 10 a 20 veces menos, porque el BMP no suele estar comprimido.',
      },
      {
        q: '¿Convierto el BMP a JPG o a PNG?',
        a: 'A JPG para fotos; a PNG para capturas, texto y gráficos que deben quedar nítidos.',
      },
      {
        q: '¿Se pierde calidad al pasar de BMP a JPG?',
        a: 'Algo, porque el JPG es con pérdida; con calidad 82 o superior no se nota en pantalla.',
      },
      {
        q: '¿Todavía se usa el BMP?',
        a: 'Poco para fotos, pero sigue siendo habitual en software antiguo de Windows, sistemas embebidos y algunas herramientas científicas.',
      },
    ],
    updated: UPDATED,
  },
  'raw-to-jpg': {
    title: 'Convertir RAW a JPG — gratis',
    description:
      'Convierte archivos RAW de cámara (NEF, CR2, ARW, DNG y más) a JPG gratis. Se procesan en nuestro servidor seguro y se borran en menos de 1 hora.',
    answer:
      'Para convertir RAW a JPG, suelta los archivos de tu cámara en ImgAlchemy, acepta usar nuestro servidor seguro y descarga los JPG. Es gratis y los archivos se borran en menos de una hora.',
    explainer: [
      'Un archivo RAW es lo que registró el sensor de la cámara, antes de cualquier procesado: NEF de Nikon, CR2 y CR3 de Canon, ARW de Sony, RAF de Fujifilm, RW2 de Panasonic, ORF de Olympus y el DNG de Adobe son formatos RAW. Guardan mucha más información que un JPG, ideal para ajustar exposición y balance de blancos, pero pesan mucho y necesitan programas específicos.',
      'Los navegadores no saben leer RAW, así que esta conversión se hace en nuestro servidor con LibRaw, la biblioteca de código abierto en la que se basan muchas herramientas RAW. Aplica el balance de blancos elegido por tu cámara y genera una imagen sRGB estándar, que guardamos como JPG. El resultado se parece a la foto que viste en la pantalla de la cámara y está listo para compartir.',
      'Es un revelado rápido, no un sustituto de un editor RAW completo: no hay ajuste manual de exposición ni etalonaje. Antes de subir nada siempre pedimos tu permiso; los archivos se borran en menos de una hora, el límite gratuito es de 20 conversiones en la nube al día y cada archivo puede pesar hasta 50 MB.',
    ],
    faq: [
      {
        q: '¿Qué formatos RAW puedo convertir?',
        a: 'NEF, NRW, CR2, CR3, ARW, DNG, ORF, RAF, RW2 y el resto de formatos compatibles con LibRaw.',
      },
      {
        q: '¿Por qué los RAW necesitan un servidor?',
        a: 'Los navegadores no pueden decodificar RAW de cámara, así que usamos LibRaw en nuestro servidor seguro. Los archivos se borran en menos de una hora.',
      },
      {
        q: '¿El JPG se parecerá al JPG de mi cámara?',
        a: 'Bastante, porque se usa el balance de blancos de la cámara, pero cada cámara aplica sus propios estilos de imagen y LibRaw no los copia exactamente.',
      },
      {
        q: '¿Hay algún límite?',
        a: 'Hasta 50 MB por archivo y 20 conversiones en la nube al día, gratis. Los formatos que convierte tu navegador no tienen límite.',
      },
    ],
    updated: UPDATED,
  },
  'nef-to-jpg': {
    title: 'Convertir NEF a JPG — RAW de Nikon gratis',
    description:
      'Convierte fotos RAW NEF de Nikon a JPG gratis. Se procesan en nuestro servidor seguro con LibRaw y se borran en menos de una hora.',
    answer:
      'Para convertir NEF a JPG, suelta tus archivos RAW de Nikon en ImgAlchemy, acepta usar nuestro servidor seguro y descarga los JPG. Es gratis y los archivos se borran en menos de una hora.',
    explainer: [
      'El NEF, siglas de Nikon Electronic Format, es el formato RAW de las cámaras Nikon, desde las réflex de iniciación hasta las sin espejo de la serie Z. Un NEF guarda todos los datos que captó el sensor, normalmente a 12 o 14 bits por canal, junto con los ajustes de la toma. Esa flexibilidad vale oro al editar, pero los NEF pesan mucho y la mayoría de móviles, webs y aplicaciones ofimáticas no los abren.',
      'Convertir NEF a JPG te da una copia ligera y universal para compartir, subir o enviar a alguien que no tiene un editor RAW. Nuestro servidor revela el archivo con LibRaw, usando el balance de blancos que registró la cámara, y guarda un JPG sRGB estándar.',
      'Como los navegadores no leen NEF, te pedimos permiso antes de subirlos; los archivos se borran en menos de una hora. Conserva los NEF originales: siguen siendo la mejor base para cualquier edición seria en programas como Nikon NX Studio, Lightroom o darktable.',
    ],
    faq: [
      {
        q: '¿Cómo abro un archivo NEF sin el software de Nikon?',
        a: 'Conviértelo aquí a JPG o usa un editor RAW como darktable, RawTherapee o Lightroom.',
      },
      {
        q: '¿Se pierde calidad al convertir NEF a JPG?',
        a: 'El JPG tiene menos datos que el NEF, así que guarda el original para editar. Para ver y compartir, el JPG queda perfecto.',
      },
      {
        q: '¿Son compatibles los NEF de las cámaras Z?',
        a: 'Sí, siempre que LibRaw admita el modelo, y cubre las cámaras Nikon actuales.',
      },
      {
        q: '¿Mis archivos NEF se quedan en vuestro servidor?',
        a: 'No. Se convierten al momento y se borran en menos de una hora; también puedes borrarlos tú enseguida.',
      },
    ],
    updated: UPDATED,
  },
  'cr2-to-jpg': {
    title: 'Convertir CR2 a JPG — RAW de Canon gratis',
    description:
      'Convierte fotos RAW CR2 de Canon a JPG gratis, en nuestro servidor seguro con LibRaw. Archivos borrados en menos de 1 hora, sin registro.',
    answer:
      'Para convertir CR2 a JPG, suelta tus archivos RAW de Canon en ImgAlchemy, acepta usar nuestro servidor seguro y descarga los JPG. Es gratis y nada se guarda más de una hora.',
    explainer: [
      'El CR2 es el formato RAW que Canon usó durante más de una década, más o menos de 2004 a 2018, en cámaras EOS como las 5D, 6D, 7D y la gama de iniciación. Las Canon más recientes guardan en CR3. Como todo RAW, un CR2 contiene los datos del sensor sin procesar: mucho margen para editar, pero un archivo que la mayoría de las apps cotidianas no abre.',
      'Convertir CR2 a JPG produce una foto lista para compartir con el balance de blancos que registró tu cámara. El revelado lo hace LibRaw en nuestro servidor seguro, porque ningún navegador sabe decodificar CR2. Obtienes un JPG sRGB estándar con la calidad que elijas.',
      'Si tienes muchos CR2, suéltalos todos a la vez: se procesan uno tras otro y puedes descargarlo todo en un ZIP. El uso gratuito incluye 20 conversiones en la nube al día y archivos de hasta 50 MB. Los CR3 funcionan exactamente igual.',
    ],
    faq: [
      {
        q: '¿Qué diferencia hay entre CR2 y CR3?',
        a: 'El CR3 es el formato RAW más reciente de Canon, usado desde 2018, con archivos más pequeños. Los dos se convierten aquí a JPG.',
      },
      {
        q: '¿Puedo convertir CR2 a JPG en el móvil?',
        a: 'Sí. El móvil envía el archivo a nuestro servidor, que lo revela y te devuelve el JPG.',
      },
      {
        q: '¿Por qué el JPG se ve más plano que en mi cámara?',
        a: 'Las cámaras aplican estilos de imagen a sus propios JPG. Nuestro revelado es neutro y usa el balance de blancos de la cámara.',
      },
      {
        q: '¿Cuánto tiempo se guardan los archivos CR2?',
        a: 'Se borran en menos de una hora, y puedes borrarlos tú mismo nada más descargarlos.',
      },
    ],
    updated: UPDATED,
  },
  'dng-to-jpg': {
    title: 'Convertir DNG a JPG — gratis y privado',
    description:
      'Convierte fotos RAW DNG de móviles y cámaras a JPG gratis. Se procesan en nuestro servidor seguro y se borran en menos de una hora.',
    answer:
      'Para convertir DNG a JPG, suelta los archivos DNG en ImgAlchemy, acepta usar nuestro servidor seguro y descarga los JPG. Es gratis y los archivos se borran en menos de una hora.',
    explainer: [
      'El DNG, o Digital Negative, es un formato RAW abierto que Adobe publicó en 2004. Algunas cámaras, como ciertos modelos de Leica y Pentax, lo guardan directamente; los móviles lo usan en sus modos pro o RAW, incluido Apple ProRAW en el iPhone, y muchos fotógrafos convierten otros RAW a DNG para archivarlos.',
      'Técnicamente, un DNG se basa en TIFF, pero la imagen que contiene son datos brutos del sensor que hay que revelar. Por eso los navegadores y la mayoría de las apps no lo muestran, y por eso lo revelamos en nuestro servidor seguro con LibRaw, con el balance de blancos de la cámara, antes de guardar un JPG estándar.',
      'Los DNG del móvil pueden ser grandes, a menudo de 20 a 40 MB; nuestro límite gratuito en la nube es de 50 MB por archivo y 20 conversiones al día. Siempre pedimos permiso antes de subir nada, y los archivos se borran en menos de una hora. Conserva el DNG si piensas editar la foto más adelante.',
      'El resultado es un JPG sRGB estándar, listo para cualquier móvil, web o servicio de impresión.',
    ],
    faq: [
      {
        q: '¿Cómo abro un archivo DNG?',
        a: 'Conviértelo aquí a JPG o usa un editor RAW como Lightroom, darktable o la app Fotos de los Mac recientes.',
      },
      {
        q: '¿Puedo convertir un DNG ProRAW del iPhone a JPG?',
        a: 'Sí. Suelta aquí el DNG: se revela en nuestro servidor seguro y te llega como JPG.',
      },
      {
        q: '¿Por qué mi archivo DNG es tan grande?',
        a: 'Guarda datos brutos del sensor con mucha profundidad de bits, a veces con datos de procesado adicionales, así que pesa mucho más que un JPG.',
      },
      {
        q: '¿Es seguro convertir DNG a JPG?',
        a: 'Los archivos solo se suben si das tu permiso, se convierten al momento y se borran en menos de una hora. La ubicación se elimina por defecto.',
      },
    ],
    updated: UPDATED,
  },
  'psd-to-png': {
    title: 'Convertir PSD a PNG — gratis y privado',
    description:
      'Convierte archivos PSD de Photoshop en imágenes PNG sin tener Photoshop. Gratis, en nuestro servidor seguro y borrados en menos de una hora.',
    answer:
      'Para convertir PSD a PNG, suelta los archivos PSD en ImgAlchemy, acepta usar nuestro servidor seguro y descarga los PNG. Es gratis y los archivos se borran en menos de una hora.',
    explainer: [
      'El PSD es el formato de trabajo de Adobe Photoshop. Guarda por separado capas, máscaras, capas de ajuste y textos, que es lo que lo hace editable, y también la razón por la que un navegador o la mayoría de visores no pueden abrirlo.',
      'Por suerte, Photoshop guarda dentro de cada PSD una imagen compuesta y acoplada cuando la opción «Maximizar compatibilidad» está activada, que es lo habitual. ImgAlchemy lee esa imagen compuesta con ImageMagick en nuestro servidor seguro y la guarda como PNG, con su transparencia. Obtienes exactamente el aspecto que tenía el documento la última vez que se guardó.',
      'Las capas no se exportan por separado, y si un PSD se guardó sin la opción de compatibilidad puede faltar la imagen compuesta; basta con volver a guardarlo con la opción activada. Como el PSD necesita un servidor, pedimos permiso antes de subirlo; los archivos se borran en menos de una hora, con 20 conversiones gratis en la nube al día y hasta 50 MB por archivo.',
      'Así es fácil enseñar un diseño a un cliente o a un compañero que no usa Photoshop.',
    ],
    faq: [
      {
        q: '¿Cómo abro un archivo PSD sin Photoshop?',
        a: 'Conviértelo aquí a PNG para ver y compartir la imagen. Para editar las capas, usa un editor como Photopea, GIMP o Affinity Photo.',
      },
      {
        q: '¿Pasar de PSD a PNG mantiene la transparencia?',
        a: 'Sí. Las zonas transparentes del documento siguen siéndolo en el PNG.',
      },
      {
        q: '¿Puedo exportar cada capa como PNG?',
        a: 'Aquí no: exportamos la imagen acoplada. Usa un editor para exportar las capas una a una.',
      },
      {
        q: '¿Por qué mi PSD convertido se ve distinto?',
        a: 'La imagen compuesta se guarda al guardar el archivo. Si el PSD se guardó sin «Maximizar compatibilidad», vuelve a guardarlo con esa opción.',
      },
    ],
    updated: UPDATED,
  },
  'pdf-to-jpg': {
    title: 'PDF a JPG',
    description:
      'Convierte páginas del PDF en imágenes JPG en tu navegador. Elige la resolución y el fondo.',
    answer:
      'Convierte páginas del PDF en imágenes JPG en tu navegador. Elige la resolución y el fondo.',
    explainer: [
      'JPG reduce el tamaño de las páginas con fotos. Deja el campo en blanco para convertir todo el PDF a JPG o escribe 1-3,5 para guardar las tres primeras páginas y la quinta. El nombre de cada archivo JPG incluye el número de la página original para que puedas localizarla aunque omitas un capítulo entero.',
      'Empieza con 150 DPI para leer el archivo JPG en pantalla. Elige 72 DPI para miniaturas o 300 DPI para imprimir detalles finos. Al duplicar la resolución se cuadruplica el número de píxeles por página. Prueba con una sola hoja antes de convertir un documento largo a JPG.',
      'Descarga cada imagen JPG por separado o guarda el ZIP cuando termine la conversión. Abre una página a tamaño real para comprobar el color del fondo y las letras pequeñas antes de compartir el resto de los archivos JPG. El navegador genera los archivos JPG localmente. Desbloquea primero los documentos protegidos.',
    ],
    faq: [
      {
        q: '¿Qué páginas se convierten en JPG?',
        a: 'Deja el campo en blanco para convertir todo el PDF a JPG o escribe 1-3,5 para guardar las tres primeras páginas y la quinta.',
      },
      {
        q: '¿Qué resolución elijo para JPG?',
        a: 'Empieza con 150 DPI para leer el archivo JPG en pantalla.',
      },
      {
        q: '¿Cómo descargo varias imágenes JPG?',
        a: 'Descarga cada imagen JPG por separado o guarda el ZIP cuando termine la conversión.',
      },
      {
        q: '¿Debo subir el PDF para obtener un JPG?',
        a: 'El navegador genera los archivos JPG localmente.',
      },
    ],
    updated: '2026-12-18',
  },
  'pdf-to-png': {
    title: 'PDF a PNG',
    description:
      'Convierte páginas del PDF en imágenes PNG en tu navegador. Elige la resolución y el fondo.',
    answer:
      'Convierte páginas del PDF en imágenes PNG en tu navegador. Elige la resolución y el fondo.',
    explainer: [
      'PNG mantiene nítidos los bordes de letras y gráficos. Deja el campo en blanco para convertir todo el PDF a PNG o escribe 1-3,5 para guardar las tres primeras páginas y la quinta. El nombre de cada archivo PNG incluye el número de la página original para que puedas localizarla aunque omitas un capítulo entero.',
      'Empieza con 150 DPI para leer el archivo PNG en pantalla. Elige 72 DPI para miniaturas o 300 DPI para imprimir detalles finos. Al duplicar la resolución se cuadruplica el número de píxeles por página. Prueba con una sola hoja antes de convertir un documento largo a PNG.',
      'Descarga cada imagen PNG por separado o guarda el ZIP cuando termine la conversión. Abre una página a tamaño real para comprobar el color del fondo y las letras pequeñas antes de compartir el resto de los archivos PNG. El navegador genera los archivos PNG localmente. Desbloquea primero los documentos protegidos.',
    ],
    faq: [
      {
        q: '¿Qué páginas se convierten en PNG?',
        a: 'Deja el campo en blanco para convertir todo el PDF a PNG o escribe 1-3,5 para guardar las tres primeras páginas y la quinta.',
      },
      {
        q: '¿Qué resolución elijo para PNG?',
        a: 'Empieza con 150 DPI para leer el archivo PNG en pantalla.',
      },
      {
        q: '¿Cómo descargo varias imágenes PNG?',
        a: 'Descarga cada imagen PNG por separado o guarda el ZIP cuando termine la conversión.',
      },
      {
        q: '¿Debo subir el PDF para obtener un PNG?',
        a: 'El navegador genera los archivos PNG localmente.',
      },
    ],
    updated: '2026-12-18',
  },
  'jxl-to-jpg': {
    title: 'Convertir JPEG XL a JPG — gratis y privado',
    description:
      'Convierte imágenes JPEG XL (.jxl) a JPG en tu navegador para abrirlas en cualquier sitio. Gratis, sin subir nada y con descarga en ZIP.',
    answer:
      'Para convertir JXL a JPG, suelta los archivos .jxl en ImgAlchemy y descarga los JPG. Es gratis y la decodificación se hace en tu navegador.',
    explainer: [
      'El JPEG XL es un formato de imagen moderno estandarizado en 2022. Comprime de forma muy eficiente, admite gamas de color amplias, gran profundidad de bits y transparencia, e incluso puede recomprimir sin pérdida archivos JPEG existentes para que ocupen alrededor de un 20 % menos. Safari 17 lo muestra, y algunas cámaras y editores ya lo guardan.',
      'Fuera de ahí el soporte sigue siendo escaso: Chrome y Edge no muestran JPEG XL, y muchas apps y formularios rechazan los archivos .jxl. Convertirlo a JPG te da un archivo que cualquiera puede abrir.',
      'Nuestro conversor usa el decodificador de tu navegador si lo tiene; si no, descarga una sola vez un decodificador de JPEG XL la primera vez que conviertes un archivo .jxl. Es más grande que nuestros otros códecs, así que la primera conversión puede tardar un poco con una conexión lenta, pero la conversión en sí se hace en tu dispositivo. Las zonas transparentes se rellenan de blanco o del color que elijas en Ajustes.',
      'Una vez convertido, el JPG se puede compartir, imprimir o subir donde quieras, y tú conservas el original en JPEG XL.',
    ],
    faq: [
      {
        q: '¿Qué es un archivo JXL?',
        a: 'Una imagen JPEG XL, un formato moderno que comprime mejor que el JPEG y admite HDR y transparencia.',
      },
      {
        q: '¿Por qué Chrome no abre imágenes JXL?',
        a: 'Chrome retiró su soporte experimental de JPEG XL. Safari lo muestra; en otros navegadores, conviértelo a JPG.',
      },
      {
        q: '¿Se pierde calidad al pasar de JXL a JPG?',
        a: 'El JPG es una copia con pérdida, pero con la calidad por defecto la diferencia no se ve en pantalla.',
      },
      {
        q: '¿El archivo JXL se sube a un servidor?',
        a: 'No, el JPEG XL se decodifica y el JPG se escribe en tu navegador.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-jxl': {
    title: 'Convertir JPG a JPEG XL — gratis',
    description:
      'Convierte fotos JPG a JPEG XL para tener archivos modernos y más ligeros. Gratis, codificado en nuestro servidor seguro y borrado en menos de 1 hora.',
    answer:
      'Para convertir JPG a JPEG XL, suelta tus fotos en ImgAlchemy, acepta usar nuestro servidor seguro y descarga los archivos .jxl. Es gratis y los archivos se borran en menos de una hora.',
    explainer: [
      'El JPEG XL está pensado como sucesor a largo plazo del JPEG. Da archivos más pequeños con la misma calidad, conserva más detalle en luces y sombras y admite HDR, gamas de color amplias y transparencia. A fotógrafos y archivistas les gusta porque es eficiente y libre de regalías.',
      'Codificar JPEG XL requiere potencia de cálculo y un codificador grande, así que ImgAlchemy lo hace en nuestro servidor seguro en lugar de obligar a tu navegador a descargarlo. Pedimos permiso antes de subir nada, codificamos la foto con la calidad y el esfuerzo de Ajustes y borramos los archivos en menos de una hora.',
      'Antes de publicar imágenes JPEG XL, comprueba dónde se van a ver: Safari las muestra, Chrome y Edge de momento no, así que las webs siguen necesitando un respaldo en JPG, WebP o AVIF. Para el rendimiento web actual, convertir JPG a AVIF o a WebP es más seguro; el JPEG XL destaca en archivos y flujos de trabajo que lo admiten.',
      'Tus JPG originales siguen intactos en tu dispositivo; al servidor solo viajan copias.',
    ],
    faq: [
      {
        q: '¿Es mejor JPEG XL que JPG?',
        a: 'Sí en compresión y funciones: archivos más pequeños, HDR y transparencia. El JPG sigue ganando en compatibilidad.',
      },
      {
        q: '¿Qué navegadores admiten JPEG XL?',
        a: 'Safari 17 y posteriores. Chrome y Edge no lo muestran por ahora.',
      },
      {
        q: '¿Por qué la conversión de JPG a JXL se hace en un servidor?',
        a: 'El codificador de JPEG XL es demasiado pesado para descargarlo en cada navegador, así que lo ejecutamos en nuestro servidor seguro y borramos los archivos en menos de una hora.',
      },
      {
        q: '¿Debería convertir mi archivo de fotos a JPEG XL?',
        a: 'Puede ahorrar espacio, pero conserva los JPG originales hasta que los programas que usas lean JPEG XL.',
      },
    ],
    updated: UPDATED,
  },
  'svg-to-jpg': {
    title: 'Convertir SVG a JPG — gratis y privado',
    description:
      'Convierte logos y dibujos SVG en imágenes JPG en el navegador, con fondo blanco o del color que quieras. Gratis, sin registro y sin subir nada.',
    answer:
      'Para convertir SVG a JPG, suelta los archivos SVG en ImgAlchemy y descarga los JPG. Las zonas transparentes reciben un fondo blanco y nada sale de tu navegador.',
    explainer: [
      'El SVG es un formato vectorial: describe formas, líneas y texto en lugar de píxeles, así que un logo o un gráfico se ve nítido a cualquier tamaño. Aun así, muchos sitios lo rechazan. Formularios en línea, tiendas online, imprentas, documentos de oficina y apps de mensajería suelen aceptar solo imágenes normales, y el JPG es la que todos admiten.',
      'Convertir SVG a JPG dibuja la imagen en píxeles al tamaño indicado en el archivo, o con 1024 píxeles de ancho si el SVG no indica ninguno. El JPG no admite transparencia, así que las zonas transparentes se rellenan con un color de fondo: blanco por defecto o el que elijas en Ajustes. Si necesitas conservar la transparencia, convierte el SVG a PNG.',
      'El archivo se dibuja como lo haría una etiqueta de imagen: los scripts del SVG nunca se ejecutan y no se descarga nada de internet. Un texto con una fuente web cargada desde fuera se muestra con una fuente del sistema; convertir el texto en contornos en tu programa de diseño antes de exportar evita la sorpresa.',
      'Un caso típico: el logo de una empresa entregado en SVG que tiene que ir en una presentación, un presupuesto o una firma de correo que solo acepta JPG.',
    ],
    faq: [
      {
        q: '¿Por qué mi SVG sale con fondo blanco en JPG?',
        a: 'El JPG no puede guardar transparencia, así que las zonas vacías necesitan un color. Por defecto es blanco; elige otro color de fondo en Ajustes o convierte a PNG para conservar la transparencia.',
      },
      {
        q: '¿Qué resolución tendrá el JPG?',
        a: 'El ancho y el alto escritos en el SVG. Si el archivo no declara ninguno, se dibuja con 1024 píxeles de ancho manteniendo sus proporciones.',
      },
      {
        q: '¿Es mejor JPG o PNG para un logo SVG?',
        a: 'El PNG mantiene nítidos los colores planos y admite transparencia, así que suele ser mejor para logos. Elige JPG cuando el sitio donde lo subes solo acepte JPG y sube la calidad para limitar los defectos en los bordes.',
      },
      {
        q: '¿Puedo convertir varios iconos SVG a JPG a la vez?',
        a: 'Sí. Suéltalos todos, o una carpeta entera, y descarga los JPG uno a uno o juntos en un ZIP.',
      },
    ],
    updated: '2026-12-05',
  },
  'gif-to-png': {
    title: 'Convertir GIF a PNG — gratis y privado',
    description:
      'Convierte imágenes GIF a PNG sin pérdida en el navegador, con la transparencia intacta. Gratis, sin registro, sin subir nada y con ZIP por lotes.',
    answer:
      'Para convertir GIF a PNG, suelta los archivos GIF en ImgAlchemy y descarga los PNG. La conversión es sin pérdida y funciona en tu dispositivo.',
    explainer: [
      'El GIF y el PNG son formatos sin pérdida, pero el PNG se creó en los años noventa precisamente para sustituir al GIF. No tiene el límite de 256 colores, admite bordes suaves semitransparentes y los programas de edición, las suites ofimáticas y las herramientas de diseño lo manejan mucho mejor.',
      'Convertir un GIF a PNG conserva cada píxel tal cual: no se pierde calidad y las zonas transparentes siguen siéndolo. Es lo adecuado para retocar un gráfico GIF antiguo, insertarlo en un documento o reutilizarlo como pegatina o superposición. Además, el PNG suele pesar algo menos porque su compresión es más eficiente.',
      'Un GIF animado se convierte en un PNG animado, también llamado APNG: mismos fotogramas, mismo ritmo, y todos los navegadores lo reproducen. Las apps que no conocen el APNG muestran el primer fotograma como una imagen normal. Si quieres sacar a propósito una imagen fija de una animación, convierte el GIF a JPG: solo se usa su primer fotograma.',
      'Botones de webs antiguas, cliparts y esquemas guardados en GIF son los candidatos típicos: en PNG se abren en cualquier sitio y se pueden retocar sin perder nada.',
    ],
    faq: [
      {
        q: '¿Convertir GIF a PNG es sin pérdida?',
        a: 'Sí. Los dos formatos son sin pérdida, así que cada píxel del fotograma se conserva exactamente.',
      },
      {
        q: '¿Qué pasa con un GIF animado convertido a PNG?',
        a: 'Sigue animado: el resultado es un APNG con todos los fotogramas. Las apps que no admiten APNG muestran solo el primero.',
      },
      {
        q: '¿El PNG conserva el fondo transparente de mi GIF?',
        a: 'Sí. Los píxeles transparentes siguen siéndolo, y el PNG podría incluso guardar bordes semitransparentes más suaves.',
      },
      {
        q: '¿Por qué es mejor el PNG que el GIF para editar?',
        a: 'El PNG no tiene límite de 256 colores y todos los editores lo admiten, así que puedes retocar, cambiar colores y volver a guardar sin perder calidad.',
      },
    ],
    updated: '2026-12-18',
  },
  'ico-to-png': {
    title: 'Convertir ICO a PNG — gratis y privado',
    description:
      'Extrae una imagen PNG de un icono ICO o de un favicon en el navegador, con la transparencia intacta. Gratis, sin registro y sin subir nada.',
    answer:
      'Para convertir ICO a PNG, suelta los archivos ICO en ImgAlchemy y descarga los PNG. Se conserva la transparencia y la conversión funciona en tu dispositivo.',
    explainer: [
      'El ICO es el formato de iconos de Windows y el del clásico archivo favicon.ico de las webs. Un ICO suele contener el mismo icono en varios tamaños, de 16 a 256 píxeles, para que cada lugar donde aparece elija la versión más nítida. Fuera de los iconos, sin embargo, el formato tiene poco soporte: editores de imagen, programas de presentaciones y herramientas de diseño a menudo lo rechazan.',
      'Convertir ICO a PNG transforma el icono en una imagen normal que se abre en cualquier sitio, con su fondo transparente intacto. Obtienes uno de los tamaños guardados en el archivo, normalmente el más grande, lo que da la mejor calidad si luego lo redimensionas. El PNG es sin pérdida, así que el resultado es idéntico al icono.',
      'Sirve para recuperar el logo de una web a partir de su favicon, poner el icono de una aplicación en una documentación o una presentación, o retocar un icono y luego crear un ICO nuevo a partir del PNG editado con el conversor de PNG a ICO.',
      'Una carpeta entera de iconos se convierte de una vez y se descarga en ZIP, algo práctico cuando pasas un set de iconos antiguo a una herramienta de diseño moderna.',
    ],
    faq: [
      {
        q: '¿Qué tamaño obtengo al convertir un archivo ICO?',
        a: 'Uno de los tamaños guardados en el icono, normalmente el más grande. La tarjeta del archivo muestra el ancho y el alto del resultado.',
      },
      {
        q: '¿Puedo sacar en PNG el favicon de una web?',
        a: 'Sí. Guarda el archivo favicon.ico de la web, suéltalo aquí y obtendrás un PNG con su fondo transparente.',
      },
      {
        q: '¿ICO a PNG mantiene la transparencia?',
        a: 'Sí. Las zonas transparentes del icono siguen transparentes en el PNG.',
      },
      {
        q: '¿Cómo vuelvo a convertir el PNG en icono?',
        a: 'Usa el conversor de PNG a ICO: crea un archivo ICO con varios tamaños a partir de tu PNG.',
      },
    ],
    updated: '2026-12-05',
  },
  'webp-to-avif': {
    title: 'Convertir WebP a AVIF — gratis y privado',
    description:
      'Convierte imágenes WebP a AVIF, el formato de nueva generación más ligero, en el navegador. Gratis, sin registro y sin subir nada.',
    answer:
      'Para convertir WebP a AVIF, suelta las imágenes WebP en ImgAlchemy y descarga los archivos AVIF. Es gratis y la codificación funciona en tu dispositivo.',
    explainer: [
      'WebP y AVIF son formatos web modernos, pero AVIF es el más reciente. Basado en el códec de vídeo AV1, suele generar archivos entre un 20 y un 30 % más ligeros que WebP con la misma calidad visual, con degradados más suaves y menos bloques en cielos y sombras. Todos los navegadores actuales lo muestran.',
      'Pasar de WebP a AVIF tiene sentido en webs que quieren las imágenes más ligeras posibles: fotos de producto, banners e ilustraciones de blog cargan antes, lo que ayuda a las Core Web Vitals. Ten en cuenta que cada conversión con pérdida añade algo de pérdida; si aún tienes el JPG o el PNG original, partir de él da un resultado algo mejor.',
      'Codificar AVIF cuesta más que WebP: las imágenes grandes tardan unos segundos cada una en el navegador. El ajuste Esfuerzo equilibra velocidad y peso, y el valor por defecto es un buen término medio. La transparencia se conserva.',
      'Si un AVIF acaba pesando más que su WebP, algo que pasa con imágenes ya muy comprimidas, la tarjeta del archivo te lo indica y puedes quedarte con el WebP.',
    ],
    faq: [
      {
        q: '¿AVIF pesa menos que WebP?',
        a: 'Normalmente, entre un 20 y un 30 % menos con la misma calidad visual, sobre todo en fotos. Los WebP muy pequeños o ya muy comprimidos a veces no ganan nada.',
      },
      {
        q: '¿Por qué WebP a AVIF tarda más que otras conversiones?',
        a: 'La compresión AVIF es más compleja. Una foto grande puede tardar unos segundos; baja el Esfuerzo en Ajustes para ir más rápido.',
      },
      {
        q: '¿Todos los navegadores muestran imágenes AVIF?',
        a: 'Las versiones actuales de Chrome, Edge, Firefox y Safari, sí. Los navegadores muy antiguos no, por eso algunas webs guardan un WebP o un JPG de reserva.',
      },
      {
        q: '¿AVIF conserva la transparencia de un WebP?',
        a: 'Sí. AVIF admite transparencia completa, incluidos los bordes semitransparentes.',
      },
    ],
    updated: '2026-12-05',
  },
  'tiff-to-png': {
    title: 'Convertir TIFF a PNG — gratis y privado',
    description:
      'Convierte escaneos y gráficos TIFF a PNG sin pérdida en el navegador. Gratis, sin registro, sin subir nada, aviso multipágina y ZIP por lotes.',
    answer:
      'Para convertir TIFF a PNG, suelta los archivos TIFF en ImgAlchemy y descarga los PNG. Es sin pérdida, gratis y funciona en tu dispositivo.',
    explainer: [
      'El TIFF es el formato de los escáneres, los faxes, las imprentas y la imagen profesional. Es fiable y sin pérdida, pero los navegadores no lo muestran, la mayoría de las webs lo rechazan y muchas apps del móvil no lo abren.',
      'El PNG mantiene la calidad sin pérdida del TIFF y se puede leer en cualquier sitio. Por eso es la opción adecuada para documentos escaneados con texto, esquemas, planos, capturas de pantalla y todo lo que tenga bordes nítidos, donde se notarían los defectos del JPG. La transparencia que tenga el TIFF también se conserva.',
      'Un PNG suele pesar menos que un TIFF sin comprimir, pero más que un JPG. Para fotos que solo quieres compartir, TIFF a JPG da archivos más ligeros; para documentos y gráficos que volverás a editar, el PNG es mejor destino.',
      'ImgAlchemy convierte la primera página de un archivo TIFF. Cuando un TIFF tiene varias páginas, como un escaneo multipágina o un fax, la tarjeta del archivo te lo indica.',
      'Un caso habitual es una oficina que escaneó su archivo en papel a TIFF hace años: en PNG, las páginas se abren en cualquier ordenador o móvil, se adjuntan a un correo o se muestran en una intranet, con el texto igual de legible.',
    ],
    faq: [
      {
        q: '¿TIFF a PNG es sin pérdida?',
        a: 'Sí. El PNG guarda cada píxel sin pérdida, así que la imagen es idéntica al TIFF.',
      },
      {
        q: '¿Convierto mis escaneos a PNG o a JPG?',
        a: 'A PNG para texto, dibujos y documentos que vayas a editar; a JPG para fotos que solo quieras compartir, porque los archivos pesan mucho menos.',
      },
      {
        q: '¿Y los archivos TIFF con varias páginas?',
        a: 'Se convierte la primera página, y la tarjeta del archivo te avisa cuando el TIFF tiene más.',
      },
      {
        q: '¿Por qué mi PNG pesa menos que el TIFF?',
        a: 'Muchos TIFF se guardan sin compresión, mientras que el PNG siempre comprime sin pérdida. La imagen es idéntica; solo cambia la forma de guardarla.',
      },
    ],
    updated: '2026-12-05',
  },
  'bmp-to-png': {
    title: 'Convertir BMP a PNG — gratis y privado',
    description:
      'Convierte imágenes BMP pesadas a PNG sin pérdida en el navegador. Gratis, sin límites, sin subir nada y con descarga en ZIP.',
    answer:
      'Para convertir BMP a PNG, suelta los archivos BMP en ImgAlchemy y descarga los PNG. No se pierde nada y la conversión funciona en tu dispositivo.',
    explainer: [
      'El BMP es el antiguo formato de mapa de bits de Windows. Normalmente guarda cada píxel tal cual, sin compresión, así que los archivos son enormes para lo que muestran. Capturas de sistemas antiguos, dibujos de Paint e imágenes exportadas por programas industriales o científicos suelen estar en BMP.',
      'El PNG guarda exactamente los mismos píxeles con compresión sin pérdida. La imagen es idéntica, pero el archivo suele ser varias veces más ligero y se abre en cualquier móvil, navegador o web. Para capturas de pantalla, esquemas, pixel art y todo lo que tenga texto, el PNG es mejor que el JPG porque los bordes quedan perfectamente nítidos.',
      'Si un BMP tiene canal alfa, la transparencia se conserva en el PNG. También puedes convertir cientos de archivos a la vez: suelta una carpeta entera y descárgalo todo en un ZIP.',
      'Un caso típico es un archivo de capturas antiguas o de formularios escaneados en BMP: en PNG ocupa una fracción del espacio en disco y se comparte sin ningún programa especial.',
    ],
    faq: [
      {
        q: '¿Convertir BMP a PNG hace perder calidad?',
        a: 'No. El PNG es sin pérdida: cada píxel del BMP se conserva exactamente.',
      },
      {
        q: '¿Cuánto menos pesa un PNG que un BMP?',
        a: 'Depende de la imagen, pero las capturas y los dibujos suelen quedar entre cinco y diez veces más ligeros; las fotos, algo menos.',
      },
      {
        q: '¿PNG o JPG para archivos BMP?',
        a: 'PNG para capturas, dibujos y textos que deben seguir nítidos; JPG para fotos, donde da archivos mucho más ligeros.',
      },
      {
        q: '¿Puedo convertir una carpeta de BMP a PNG?',
        a: 'Sí. Elige una carpeta o suéltala en la página: se convierten todas las imágenes y puedes descargarlas en un ZIP.',
      },
    ],
    updated: '2026-12-05',
  },
  'jpg-to-ico': {
    title: 'Convertir JPG a ICO — favicons gratis',
    description:
      'Convierte un logo o una foto JPG en un icono ICO o favicon con varios tamaños en el navegador: de 16 a 256 px en un archivo. Gratis.',
    answer:
      'Para convertir JPG a ICO, suelta un JPG en ImgAlchemy y descarga el archivo ICO, que contiene los tamaños de 16, 32, 48 y 256 píxeles. Es gratis y funciona en tu navegador.',
    explainer: [
      'Un archivo ICO es lo que Windows usa para los iconos de aplicaciones y accesos directos, y lo que los navegadores buscan como favicon.ico en la raíz de una web. Un ICO guarda la misma imagen en varios tamaños, así que tanto la pestaña del navegador de 16 píxeles como el acceso directo de 256 píxeles reciben una versión nítida.',
      'ImgAlchemy crea ese archivo a partir de tu JPG. Cada tamaño se encaja en un cuadrado, con franjas transparentes si la imagen no es cuadrada, y se guarda como PNG dentro del ICO, algo que leen todos los sistemas actuales. Por defecto obtienes 16, 32, 48 y 256 píxeles, y puedes elegir otros tamaños en Ajustes.',
      'El JPG no tiene transparencia, así que el fondo de tu imagen se ve en el icono. Para un favicon limpio, parte de una imagen sencilla y cuadrada, con una forma marcada y pocos detalles: a 16 píxeles, los textos finos y los elementos pequeños desaparecen. Si tu logo existe en PNG con fondo transparente, el conversor de PNG a ICO dará un resultado más bonito.',
      'Usos típicos: el favicon de una web pequeña o de un blog, el icono de un acceso directo o un icono de carpeta personalizado en Windows.',
    ],
    faq: [
      {
        q: '¿Puedo crear un favicon a partir de una foto JPG?',
        a: 'Sí. Suéltala aquí y obtendrás un favicon.ico con varios tamaños. Recorta antes la foto en cuadrado para un mejor resultado.',
      },
      {
        q: '¿Mi icono hecho desde un JPG tendrá fondo transparente?',
        a: 'No. El JPG no tiene transparencia, así que el fondo de la imagen se queda en el icono. Parte de un PNG con fondo transparente si lo necesitas.',
      },
      {
        q: '¿Qué tamaños de icono contiene el ICO?',
        a: 'Por defecto 16, 32, 48 y 256 píxeles, para pestañas, accesos directos y pantallas de alta resolución. Puedes cambiar la lista en Ajustes.',
      },
      {
        q: '¿Cómo añado el favicon.ico a mi web?',
        a: 'Pon el archivo en la raíz del sitio para que se sirva en /favicon.ico, o enlázalo desde la cabecera de la página con una etiqueta link rel="icon".',
      },
    ],
    updated: '2026-12-05',
  },
  'jpg-to-pdf': {
    title: 'Convertir JPG a PDF — Gratis y sin subir nada',
    description:
      'Convierte fotos JPG a PDF en el navegador, un archivo por foto o todo en un documento. A4, Carta o tamaño de la imagen. Gratis, sin subir nada.',
    answer:
      'Para convertir JPG a PDF, suelta tus fotos en ImgAlchemy con PDF seleccionado y descarga cada PDF, o todos juntos en un solo documento. Es gratis y los archivos nunca salen de tu dispositivo.',
    explainer: [
      'El PDF es el formato que piden los formularios, las oficinas y los portales en línea: un DNI escaneado, un ticket para una nota de gastos, páginas firmadas para un trámite o una serie de fotos que hay que enviar como un único adjunto. Un JPG ya es una imagen, pero un PDF fija el tamaño de la página, se imprime igual en todas partes y se abre en cualquier lector de PDF, del móvil a la impresora.',
      'ImgAlchemy coloca cada foto en una página y la guarda como JPEG de alta calidad dentro del PDF, así que el documento pesa más o menos lo mismo que el original. Elige la página en los ajustes: el tamaño de la propia imagen, A4 o Carta (EE. UU.), con un margen de hasta 50 mm. En A4 y Carta, una foto apaisada recibe una página horizontal, y cada imagen se centra sin ampliarse.',
      'Con dos fotos o más, la lista ofrece «Descargar en un solo PDF»: las páginas siguen el orden de la lista, así que añade los archivos en el orden que quieras. Todo pasa en tu navegador, algo importante con documentos de identidad y facturas, y el PDF no lleva autor, fecha ni datos de la cámara.',
    ],
    faq: [
      {
        q: '¿Cómo junto varios JPG en un solo PDF?',
        a: 'Suelta todas las fotos a la vez con PDF seleccionado y pulsa «Descargar en un solo PDF». Las páginas siguen el orden de la lista.',
      },
      {
        q: '¿Puedo elegir páginas A4 o Carta?',
        a: 'Sí. En los ajustes, elige A4 o Carta en lugar del tamaño de la imagen, y añade un margen si vas a imprimir el documento.',
      },
      {
        q: '¿El PDF pesará más que mi JPG?',
        a: 'Normalmente casi lo mismo, porque cada foto se guarda dentro como JPEG de alta calidad. Un JPG muy comprimido puede dar un PDF algo más pesado.',
      },
      {
        q: '¿Es seguro pasar documentos de identidad a PDF aquí?',
        a: 'Sí. La conversión se hace en tu navegador y no se sube nada, así que los escaneos de pasaportes, nóminas o facturas se quedan en tu dispositivo.',
      },
    ],
    updated: '2026-12-05',
  },
  'png-to-pdf': {
    title: 'Convertir PNG a PDF — Gratis y privado',
    description:
      'Convierte capturas de pantalla y gráficos PNG a PDF en el navegador, por separado o en uno solo. La transparencia queda en blanco. Gratis.',
    answer:
      'Para convertir PNG a PDF, suelta los archivos PNG en ImgAlchemy, elige PDF y descarga los documentos, por separado o en un solo PDF. Es gratis y todo ocurre en tu navegador.',
    explainer: [
      'El PNG es el formato habitual de las capturas de pantalla, los esquemas, las páginas guardadas por apps de escaneo y los gráficos exportados desde programas de diseño. Pasarlos a PDF tiene sentido cuando necesitas enviar un documento y no una imagen: un recibo, una diapositiva de una reunión, un gráfico para un informe o varias capturas que deben leerse en un orden concreto.',
      'En el PDF, cada PNG ocupa su propia página. Las zonas transparentes se imprimen en blanco, porque una página de documento es blanca, y el texto y las líneas de una captura siguen nítidos, ya que la imagen conserva toda su resolución con una compresión de alta calidad. La página puede tener el tamaño de la imagen, A4 o Carta (EE. UU.), con un margen opcional, y una captura muy ancha recibe una página horizontal.',
      'Cuando la lista tiene varios PNG, «Descargar en un solo PDF» los une en un único documento en el orden de la lista, listo para adjuntar a un correo o subir a un portal que solo acepta un archivo. Los archivos se procesan en tu dispositivo y nunca se suben.',
    ],
    faq: [
      {
        q: '¿Qué pasa con el fondo transparente de mi PNG?',
        a: 'Se vuelve blanco, como la página de un documento impreso. Todo lo que no es transparente conserva sus colores.',
      },
      {
        q: '¿Puedo unir varias capturas de pantalla en un solo PDF?',
        a: 'Sí. Añádelas en el orden que quieras, elige PDF y usa «Descargar en un solo PDF» cuando terminen de convertirse.',
      },
      {
        q: '¿Se puede buscar el texto de una captura en el PDF?',
        a: 'No. El PDF contiene la imagen, no su texto; para seleccionar o buscar palabras necesitas una herramienta de OCR aparte.',
      },
      {
        q: '¿Convertir PNG a PDF reduce la calidad?',
        a: 'Muy poco. La imagen conserva toda su resolución y se guarda con compresión de alta calidad, así que el texto y las líneas siguen nítidos.',
      },
    ],
    updated: '2026-12-05',
  },
};

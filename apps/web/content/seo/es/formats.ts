import type { SeoContent } from '@/lib/seo/content.ts';

const UPDATED = '2026-11-30';

export const formats: SeoContent['formats'] = {
  jpg: {
    title: '¿Qué es JPG? JPG vs JPEG, explicado',
    description:
      'Qué es un archivo JPG, por qué JPG y JPEG son el mismo formato, cómo comprime las fotos y cuándo elegirlo frente a PNG, WebP o AVIF.',
    answer:
      'El JPG, o JPEG, es el formato de imagen más compatible que existe, diseñado en 1992 para fotografías. Usa compresión con pérdida para que los archivos pesen poco y se abran en cualquier dispositivo.',
    body: [
      'El JPEG divide la imagen en bloques pequeños y descarta el detalle fino que menos percibe el ojo. Con calidad alta, el resultado no se distingue del original y el archivo es muchas veces más pequeño que una imagen sin comprimir. Si se comprime demasiado aparecen bloques y halos alrededor de los bordes nítidos.',
      'Su punto fuerte es la universalidad: cámaras, móviles, navegadores, impresoras y servicios de fotos lo aceptan. Sus límites tienen que ver con su edad: sin transparencia, sin animación, 8 bits por canal, y cada vez que se vuelve a guardar pierde un poco más de calidad.',
      'Usa JPG para las fotos que compartes, envías por correo, imprimes o subes donde importa la compatibilidad. Para webs, WebP o AVIF dan archivos más pequeños; para gráficos, texto y capturas, el PNG se ve más nítido.',
    ],
    support: 'Todos los dispositivos, navegadores y apps',
    size: 'Ligero para fotos',
    updated: UPDATED,
  },
  png: {
    title: 'PNG: el formato de imagen sin pérdida',
    description:
      'Qué es el PNG, por qué no pierde calidad, cómo gestiona la transparencia y cuándo supera a JPG, WebP o AVIF.',
    answer:
      'El PNG es un formato de imagen sin pérdida creado en 1996. Conserva cada píxel exactamente igual, admite transparencia y es ideal para capturas de pantalla, logotipos y gráficos.',
    body: [
      'El PNG comprime las imágenes sin descartar nada, con el mismo algoritmo deflate que los archivos ZIP. Los colores planos, el texto y los bordes nítidos se comprimen muy bien, por eso capturas e ilustraciones suelen pesar menos en PNG que en JPG. Con las fotos pasa lo contrario: su grano natural cuesta comprimirlo sin pérdida, y una foto en PNG pesa mucho.',
      'El PNG admite transparencia completa con bordes suaves, funciona en todos los navegadores y editores y no se degrada al volver a guardarlo, así que es el formato de trabajo estándar en diseño y edición.',
      'Elige PNG para todo lo que tenga texto, líneas o transparencia, y como copia maestra mientras editas. Para fotos en la web, WebP o AVIF pesan mucho menos; para compartir fotos, el JPG es más ligero.',
    ],
    support: 'Todos los dispositivos, navegadores y apps',
    size: 'Pesado en fotos, ligero en gráficos',
    updated: UPDATED,
  },
  webp: {
    title: 'WebP: el formato web de Google',
    description:
      'El WebP explicado: modos con y sin pérdida, transparencia, animación, soporte en navegadores y comparación con JPG y PNG.',
    answer:
      'El WebP es un formato de imagen que Google lanzó en 2010 para la web. Sus archivos pesan entre un 25 y un 35 % menos que un JPG y admite transparencia y animación.',
    body: [
      'El WebP tiene dos modos. El WebP con pérdida, basado en el códec de vídeo VP8, compite con el JPG y da archivos más pequeños con calidad similar. El WebP sin pérdida compite con el PNG y suele ganarle por alrededor de una cuarta parte. Los dos modos admiten transparencia, y el WebP también puede contener animaciones en lugar de un GIF.',
      'Todos los navegadores actuales muestran WebP, Safari incluido desde la versión 14, así que es una opción segura para una web. Fuera del navegador, el soporte es bueno en sistemas recientes, pero aún falta en algunos editores antiguos, programas de ofimática y formularios de subida.',
      'Usa WebP para publicar imágenes en webs y apps. Para la máxima compresión en navegadores modernos, compáralo con AVIF; para archivos que envías a otras personas o imprimes, guarda una copia en JPG o PNG.',
    ],
    support: 'Todos los navegadores actuales; la mayoría de apps recientes',
    size: 'Más ligero que JPG y PNG',
    updated: UPDATED,
  },
  avif: {
    title: 'AVIF: el formato de imagen AV1',
    description:
      'Qué es el AVIF, por qué sus archivos son tan ligeros, qué navegadores lo admiten y cuándo elegirlo frente a WebP o JPG.',
    answer:
      'El AVIF es un formato de imagen basado en el códec de vídeo AV1, publicado en 2019. A menudo deja las imágenes en la mitad de tamaño que un JPG con calidad parecida.',
    body: [
      'El AVIF procede de la Alliance for Open Media, de la que forman parte Google, Apple, Microsoft, Mozilla y Netflix, y está libre de regalías. Trata especialmente bien los degradados suaves y las tasas de bits bajas, admite transparencia, HDR y color de 10 bits, y puede guardar animaciones.',
      'Chrome, Edge, Firefox y Safari 16 o posterior muestran AVIF. Codificarlo es más lento que un JPG o un WebP, por eso los conversores lo hacen en segundo plano, y el soporte en programas de escritorio todavía se está poniendo al día.',
      'Usa AVIF en webs y apps donde cada kilobyte cuenta, idealmente con un respaldo en WebP o JPG para navegadores antiguos. Para editar y compartir, guarda versiones en PNG o JPG.',
    ],
    support: 'Navegadores actuales; limitado en apps de escritorio',
    size: 'Muy ligero',
    updated: UPDATED,
  },
  gif: {
    title: 'GIF: el formato de imagen animada',
    description:
      'El GIF explicado: 256 colores, transparencia y animación sencillas, por qué pesa tanto y alternativas modernas como el WebP.',
    answer:
      'El GIF es un formato de imagen de 1987 que admite animación y transparencia sencillas, pero solo 256 colores por fotograma. Se le conoce sobre todo por las animaciones cortas en bucle.',
    body: [
      'El GIF usa una paleta de como máximo 256 colores y compresión LZW sin pérdida. Eso va bien para logotipos, iconos y dibujos sencillos, pero las fotos pierden matices y muestran bandas. La transparencia es de todo o nada: un píxel es totalmente transparente o totalmente opaco.',
      'Los GIF animados están por todas partes en apps de mensajería y en la web, y aun así son poco eficientes: unos segundos de animación pueden pesar varios megas. El WebP animado, el AVIF y los vídeos cortos se ven mejor y pesan mucho menos.',
      'Usa GIF cuando una plataforma lo exija. Si no, convierte los GIF estáticos a PNG o WebP, y elige formatos modernos para las animaciones nuevas.',
    ],
    support: 'Todos los navegadores y apps',
    size: 'A menudo pesado',
    updated: UPDATED,
  },
  jxl: {
    title: 'JPEG XL (JXL): el JPEG de nueva generación',
    description:
      'El JPEG XL explicado: compresión, recompresión sin pérdida de JPEG, HDR, transparencia, soporte actual y cuándo usarlo.',
    answer:
      'El JPEG XL (.jxl) es un formato de imagen moderno estandarizado en 2022 como sucesor del JPEG. Ofrece mejor compresión, HDR y transparencia.',
    body: [
      'El JPEG XL cubre la compresión con y sin pérdida, altas profundidades de bits, gamas de color amplias, transparencia y animación. Una función única es la recompresión sin pérdida de JPEG: un JPEG existente puede ocupar alrededor de un 20 % menos y restaurarse bit a bit.',
      'El soporte es desigual. Safari 17 o posterior lo muestra y algunas cámaras y editores lo guardan, pero Chrome y Edge no lo muestran por ahora, así que todavía no es un formato web seguro por sí solo.',
      'Usa JPEG XL para archivos y flujos de trabajo cuyo software lo admita. Para la web de hoy, AVIF y WebP son las opciones prácticas, y el JPG sigue siendo el respaldo universal.',
    ],
    support: 'Safari 17+, algunas apps',
    size: 'Muy ligero',
    updated: UPDATED,
  },
  heic: {
    title: 'HEIC / HEIF: el formato de fotos del iPhone',
    description:
      'Qué es el HEIC, por qué lo usa el iPhone, por qué a Windows le cuesta abrirlo y cómo convertir fotos HEIC a JPG.',
    answer:
      'El HEIC es el formato de foto que usan por defecto el iPhone y el iPad desde iOS 11 (2017). Se basa en el códec HEVC y deja las fotos en la mitad de tamaño que un JPG.',
    body: [
      'HEIC es el nombre que da Apple a las imágenes HEIF comprimidas con HEVC (H.265). Además de archivos pequeños, el contenedor puede guardar mapas de profundidad, Live Photos y secuencias de imágenes, y admite color de 10 bits.',
      'Los dispositivos Apple abren HEIC de forma nativa, pero fuera de ese mundo el soporte es irregular: Windows necesita una extensión, muchas webs rechazan subir HEIC y las apps antiguas no lo leen. Además, el HEVC está cubierto por patentes, lo que frena su adopción en los navegadores; solo Safari muestra HEIC.',
      'Mantén el HEIC en tus dispositivos para ahorrar espacio y conviértelo a JPG cuando compartas, subas o archives fotos a largo plazo. También puedes poner la cámara del iPhone en «Más compatible» para hacer fotos directamente en JPG.',
    ],
    support: 'Dispositivos Apple; limitado en otros',
    size: 'Ligero',
    updated: UPDATED,
  },
  svg: {
    title: 'SVG: gráficos vectoriales para la web',
    description:
      'El SVG explicado: por qué las imágenes vectoriales se ven nítidas a cualquier tamaño, cuándo usarlas y cómo convertir SVG a PNG.',
    answer:
      'El SVG es un formato de imagen vectorial basado en XML. Describe formas y texto en lugar de píxeles, así que se ve nítido a cualquier tamaño.',
    body: [
      'Un archivo SVG es texto: trazados, círculos, degradados y fuentes descritos con etiquetas que el navegador dibuja al tamaño que haga falta. Es ideal para logotipos, iconos, gráficos e ilustraciones, que se ven nítidos en cualquier pantalla y suelen pesar muy poco.',
      'El SVG no sirve para fotos y, como puede contener scripts y enlaces a recursos externos, muchas plataformas rechazan subir SVG por seguridad. Redes sociales, clientes de correo y herramientas ofimáticas suelen pedir un mapa de bits.',
      'Usa SVG para los gráficos de interfaz en la web. Cuando se necesite un mapa de bits, conviértelo a PNG para mantener la transparencia y los bordes nítidos.',
    ],
    support: 'Todos los navegadores; limitado en apps',
    size: 'Minúsculo en gráficos sencillos',
    updated: UPDATED,
  },
  bmp: {
    title: 'BMP: el formato de mapa de bits de Windows',
    description:
      'El BMP explicado: un formato de imagen de Windows sin comprimir, por qué sus archivos son enormes y a qué formato convertirlo.',
    answer:
      'El BMP es el formato de imagen de mapa de bits de Windows. Normalmente guarda los píxeles sin compresión, así que los archivos pesan muchísimo.',
    body: [
      'El BMP apareció con las primeras versiones de Windows. Un BMP típico guarda cada píxel como valores de color en bruto: leerlo es trivial, pero los archivos pesan. Una captura Full HD ocupa unos 6 MB en BMP frente a unos cientos de kilobytes en PNG.',
      'Todavía lo generan algunos programas antiguos, equipos industriales y herramientas científicas, y Windows lo abre en todas partes, pero es una mala elección para compartir o para la web.',
      'Convierte el BMP a PNG para capturas y gráficos, o a JPG para fotos. Los dos pesan mucho menos y son universales.',
    ],
    support: 'Windows, la mayoría de navegadores',
    size: 'Muy pesado',
    updated: UPDATED,
  },
  ico: {
    title: '¿Qué es un archivo ICO? El favicon.ico',
    description:
      'Qué es un archivo ICO, por qué un favicon.ico contiene varios tamaños y cómo crear un favicon gratis a partir de un PNG o un JPG.',
    answer:
      'El ICO es el formato de iconos de Windows. Un archivo .ico contiene varios tamaños del mismo icono, por eso se usa para los favicons de las webs.',
    body: [
      'Un archivo ICO es un pequeño contenedor de imágenes, normalmente de 16, 32, 48 y 256 píxeles de lado. El sistema o el navegador elige el tamaño que encaja: una pestaña, un acceso directo, la barra de tareas. Los ICO modernos guardan cada tamaño como PNG, con su transparencia.',
      'Las webs usan un favicon.ico en su raíz desde finales de los noventa, y los navegadores todavía lo piden automáticamente. Hoy muchas webs declaran además iconos PNG y SVG, pero el ICO sigue siendo el respaldo más universal.',
      'Crea un ICO a partir de un PNG cuadrado de al menos 256×256 con un diseño sencillo; los detalles finos desaparecen a 16 píxeles.',
    ],
    support: 'Windows, todos los navegadores (favicons)',
    size: 'Ligero',
    updated: UPDATED,
  },
  tiff: {
    title: 'TIFF: el formato de escaneo e imprenta',
    description:
      'El TIFF explicado: imágenes sin pérdida y con gran profundidad de bits para escanear e imprimir, archivos multipágina y conversión a JPG.',
    answer:
      'El TIFF es un formato de imagen de 1986 que se usa para escanear, imprimir y en fotografía profesional. Guarda las imágenes con mucha calidad, a menudo sin pérdida, en archivos grandes.',
    body: [
      'El TIFF es flexible: puede ir sin comprimir o comprimido con LZW, Deflate o JPEG, guardar 8 o 16 bits por canal, incluir varias páginas y llevar metadatos completos. Esa flexibilidad lo convirtió en el formato de referencia de escáneres, editoriales y archivos fotográficos.',
      'Los navegadores y los móviles no suelen mostrar TIFF, y los archivos pesan mucho, así que compartirlos resulta incómodo.',
      'Guarda el TIFF para archivar e imprimir a nivel profesional, y conviértelo a JPG o PNG para compartir, enviar por correo o publicar.',
    ],
    support: 'Software profesional y de imprenta; no navegadores',
    size: 'Pesado',
    updated: UPDATED,
  },
  tga: {
    title: 'TGA (Targa): el formato gráfico explicado',
    description:
      'El TGA explicado: un formato rasterizado sencillo de los años 80 que se sigue usando en videojuegos y 3D, y cómo convertirlo.',
    answer:
      'El TGA, o Targa, es un formato de imagen rasterizada creado en 1984. Es sencillo, admite transparencia y todavía se usa para texturas de videojuegos y renderizado 3D.',
    body: [
      'El TGA guarda los píxeles sin comprimir o con una compresión RLE sencilla, con un canal alfa opcional. Esa sencillez lo hizo popular en las primeras tarjetas gráficas, la producción de vídeo y los motores de videojuegos, y algunas herramientas 3D y de texturas lo siguen usando.',
      'Los navegadores y la mayoría de apps de fotos no abren archivos TGA. Convertirlos a PNG mantiene la transparencia y permite ver la imagen en cualquier sitio.',
      'Convierte el TGA a PNG para compartir o publicar, y conserva el TGA cuando un motor de juego o una herramienta lo exija.',
    ],
    support: 'Herramientas de videojuegos y 3D',
    size: 'Pesado',
    updated: UPDATED,
  },
  psd: {
    title: 'PSD: los documentos de Photoshop',
    description:
      'Qué contiene un archivo PSD, por qué necesita Photoshop o un editor compatible y cómo sacar de él un PNG.',
    answer:
      'El PSD es el formato nativo de Adobe Photoshop. Guarda capas, máscaras, textos y efectos para que el documento siga siendo editable.',
    body: [
      'Un PSD guarda cada elemento de un documento de Photoshop por separado, por eso los archivos son grandes y propios de los editores de imagen. Photoshop también guarda dentro del archivo una vista previa acoplada de toda la imagen cuando la opción «Maximizar compatibilidad» está activada.',
      'Los visores y navegadores no muestran PSD; editores como Photopea, GIMP y Affinity Photo pueden abrir muchos de ellos.',
      'Para compartir un diseño, convierte el PSD a PNG, que mantiene la transparencia, o a JPG si son fotos.',
    ],
    support: 'Photoshop y editores compatibles',
    size: 'Pesado',
    updated: UPDATED,
  },
  raw: {
    title: 'Archivos RAW (NEF, CR2, ARW, DNG)',
    description:
      'Qué son los archivos RAW, por qué los fotógrafos disparan en RAW y cómo convertir NEF, CR2, ARW o DNG a JPG.',
    answer:
      'Un archivo RAW son los datos sin procesar del sensor de una cámara. Cada marca tiene su propio formato RAW, como NEF de Nikon, CR2 y CR3 de Canon, ARW de Sony y DNG de Adobe.',
    body: [
      'Los RAW guardan todo lo que registró el sensor, normalmente a 12 o 14 bits por canal, antes del balance de blancos, el enfoque y la compresión. Ese margen permite recuperar luces y sombras y ajustar los colores con precisión en un editor RAW.',
      'El precio es el tamaño y la compatibilidad: los RAW pesan mucho, sus formatos son en su mayoría propietarios y ni móviles ni navegadores ni webs los muestran. Primero hay que revelarlos como una imagen normal.',
      'Guarda los RAW como originales y conviértelos a JPG para compartir, subir o imprimir rápido.',
    ],
    support: 'Solo editores RAW',
    size: 'Muy pesado',
    updated: UPDATED,
  },
  pdf: {
    title: 'Páginas PDF como imágenes: lo esencial',
    description:
      'Qué relación hay entre los PDF y las imágenes, cuándo convertir una página PDF en JPG o PNG y qué resolución esperar.',
    answer:
      'El PDF es un formato de documento que Adobe creó en 1993 y que se estandarizó como ISO 32000. Una página puede mezclar texto, gráficos vectoriales e imágenes, y se puede renderizar como una imagen.',
    body: [
      'Un PDF describe las páginas con precisión para que se vean igual en todas partes, con las fuentes y las imágenes incrustadas. El texto y los dibujos vectoriales se ven nítidos con cualquier zoom, a diferencia de una imagen.',
      'A veces lo que necesitas es una imagen de la página: una publicación en redes sociales, una diapositiva, una miniatura o un formulario que solo acepta imágenes. Renderizar la página a una resolución concreta produce esa imagen.',
      'Convierte una página PDF a PNG si tiene texto y diagramas, o a JPG si es sobre todo fotos.',
    ],
    support: 'Todos los dispositivos (como documentos)',
    size: 'Variable',
    updated: UPDATED,
  },
};

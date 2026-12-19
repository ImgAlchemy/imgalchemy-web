import type { SeoContent } from '@/lib/seo/content.ts';

/** The resize and compress tool pages (spec Phase 2). */
export const tools: SeoContent['tools'] = {
  compress: {
    title: 'Comprimir imágenes a un tamaño exacto',
    description:
      'Comprime imágenes JPG, PNG y WebP a 100 KB, 200 KB o el tamaño que elijas, en el navegador. Gratis, sin subir nada y con descarga en ZIP.',
    h1: 'Comprimir imágenes a un tamaño exacto',
    answer:
      'Para comprimir una imagen, elige un tamaño objetivo como 200 KB, suelta tus imágenes y descárgalas: ImgAlchemy encuentra la mejor calidad que cabe. Es gratis y se hace en tu navegador, sin subir nada.',
    explainer: [
      'Los formularios en línea, los portales de empleo, los trámites de visado y los servicios de correo suelen rechazar imágenes por encima de un límite: 100 KB para una foto de carnet, 500 KB para una foto de perfil, 2 MB para un adjunto. Dar con la calidad correcta a mano exige varios intentos, y la mayoría de compresores te dan un archivo más pequeño sin decirte si lo van a aceptar.',
      'ImgAlchemy funciona al revés. Eliges el tamaño que cada imagen no debe superar y el conversor prueba calidades por ti, unas seis codificaciones por imagen, quedándose con la más alta que cabe. El resultado se guarda en JPG por defecto, el formato que aceptan todas las webs; WebP y AVIF llegan al mismo tamaño con más detalle cuando la web los admite. PNG y los demás formatos sin pérdida no tienen calidad que bajar, así que no sirven para apuntar a un tamaño; en un GIF se reducen los colores.',
      'Cuando ni siquiera la calidad más baja basta, la ficha del archivo lo indica. Pasa con fotos muy grandes y tamaños objetivo pequeños: cambia antes el tamaño de la imagen con la herramienta Cambiar tamaño, porque menos píxeles reducen el archivo mucho más que la calidad. Tus imágenes se comprimen en tu dispositivo, nunca se suben y se les quita la ubicación.',
    ],
    faq: [
      {
        q: '¿Cómo comprimo una foto a 100 KB?',
        a: 'Elige 100 KB como tamaño objetivo, suelta la foto y descarga el JPG. Si la ficha dice que no se alcanzó el tamaño, reduce antes la foto, por ejemplo a 1200 píxeles de ancho.',
      },
      {
        q: '¿Qué formato comprime mejor?',
        a: 'AVIF suele dar el archivo más pequeño con el mismo aspecto, luego WebP y después JPG. JPG sigue siendo la opción más segura si no sabes qué acepta la web.',
      },
      {
        q: '¿La compresión cambia las dimensiones de la imagen?',
        a: 'No. Solo baja la calidad; el ancho y el alto se mantienen, salvo que también cambies el tamaño de la imagen.',
      },
      {
        q: '¿Puedo comprimir archivos PNG?',
        a: 'Sí, guardándolos en JPG, WebP o AVIF, que pueden apuntar a un tamaño. Las zonas transparentes quedan blancas en JPG; WebP y AVIF las conservan.',
      },
      {
        q: '¿Se suben mis imágenes para comprimirlas?',
        a: 'No. La compresión se hace en tu navegador, así que las imágenes se quedan en tu dispositivo.',
      },
    ],
    updated: '2026-12-06',
  },
  resize: {
    title: 'Cambiar el tamaño de imágenes online — Gratis',
    description:
      'Cambia el tamaño de tus fotos para Instagram, Full HD, 4K o el ancho y alto que quieras, en el navegador. Recortar o encajar, ZIP. Gratis.',
    h1: 'Cambiar el tamaño de imágenes',
    answer:
      'Para cambiar el tamaño de una imagen, elige un ajuste rápido como «Publicación de Instagram» o escribe un ancho y un alto, y luego suelta tus imágenes y descárgalas. Es gratis, mantiene las proporciones salvo que elijas estirar y se hace en tu navegador.',
    explainer: [
      'Los móviles hacen fotos de 12 a 50 megapíxeles, mucho más de lo que necesita una web, una red social o un correo. Unas dimensiones menores dan archivos mucho más ligeros, subidas y páginas más rápidas, y evitan que una plataforma reduzca tu imagen mal por su cuenta. Cambiar el tamaño también sirve para conseguir la forma exacta que pide un formato, como un cuadrado para una tienda o una imagen vertical para una historia.',
      'Los ajustes rápidos cubren los casos habituales: publicación de Instagram (1080 × 1080) e historia (1080 × 1920), foto de producto (1000 × 1000), Full HD (1920 × 1080) y 4K (3840 × 2160). «Encajar dentro» mantiene toda la imagen dentro del marco; «Recortar para llenar» cubre el marco y recorta los bordes alrededor del centro; «Estirar» fuerza el tamaño exacto. Deja vacío el ancho o el alto para escalar por un solo lado, y mantén activado «No ampliar» para que las imágenes pequeñas no acaben borrosas.',
      'Cada imagen se redimensiona con un suavizado de alta calidad y se guarda en el formato que elijas, así que cambias el tamaño y conviertes a WebP o JPG en un solo paso. Puedes procesar una carpeta entera de una vez y descargarla en ZIP, y nada sale de tu dispositivo.',
    ],
    faq: [
      {
        q: '¿Qué tamaño debe tener una publicación de Instagram?',
        a: '1080 × 1080 píxeles para una publicación cuadrada, lo que genera el ajuste «Publicación de Instagram» recortando alrededor del centro. Las verticales miden 1080 × 1350.',
      },
      {
        q: '¿Cómo cambio el tamaño sin recortar?',
        a: 'Elige «Encajar dentro»: toda la imagen cabe en el ancho y el alto que indiques, y uno de los lados puede quedar más pequeño para mantener las proporciones.',
      },
      {
        q: '¿Puedo cambiar el tamaño de muchas fotos a la vez?',
        a: 'Sí. Suelta una selección o una carpeta; todas las imágenes reciben el mismo tamaño y puedes descargarlas juntas en un ZIP.',
      },
      {
        q: '¿Cambiar el tamaño reduce la calidad?',
        a: 'Una imagen reducida sigue nítida a su nuevo tamaño. Ampliar no añade detalle, por eso «No ampliar» viene activado por defecto.',
      },
    ],
    updated: '2026-12-06',
  },
  'optimize-gif': {
    title: 'Optimizar GIF online — gratis',
    description:
      'Reduce el peso de tus GIF animados: menos colores, menos ancho, menos fotogramas o un peso máximo, como 1 MB. Gratis y sin subir nada.',
    h1: 'Optimizar GIF animados',
    answer:
      'Para reducir un GIF, suéltalo aquí y elige un peso máximo, un ancho o un número de colores: la animación se vuelve a escribir, más ligera, y la descargas. Es gratis y funciona en tu navegador.',
    explainer: [
      'El GIF es un formato antiguo, y unos segundos de grabación de pantalla pueden pesar 10 MB. Los foros, las apps de chat y los servicios de correo suelen rechazar esos archivos, o los reproducen mal en el móvil. Buena parte de ese peso puede desaparecer sin que nadie lo note.',
      'Tres cosas deciden cuánto pesa un GIF: sus dimensiones, el número de fotogramas y el número de colores. Reducir el ancho a la mitad divide los píxeles entre cuatro, y es lo que más se nota. Quitar uno de cada dos fotogramas deja el archivo casi en la mitad, sin cambiar la duración total. Pasar de 256 a 64 colores apenas se ve en dibujos y grabaciones de pantalla. Sin tramado, las zonas planas se comprimen mejor; con tramado, las fotos quedan más bonitas.',
      'Si fijas un peso máximo, ImgAlchemy hace las pruebas por ti: baja el número de colores paso a paso, después quita fotogramas y se detiene en cuanto el archivo cabe. En cada fotograma se guarda solo la parte que cambia, y los fotogramas idénticos se fusionan. Si no se puede llegar al objetivo, la tarjeta del archivo lo dice: elige un ancho menor. También se aceptan WebP y PNG animados.',
    ],
    faq: [
      {
        q: '¿Cómo dejo un GIF por debajo de 1 MB?',
        a: 'Elige 1 MB como peso máximo y suelta el archivo. Si la tarjeta avisa de que no se alcanzó el objetivo, elige un ancho menor, como 320 píxeles.',
      },
      {
        q: '¿Optimizar cambia la velocidad?',
        a: 'No, salvo que lo pidas. Aunque haya menos fotogramas, cada uno dura más y la animación dura lo mismo que antes.',
      },
      {
        q: '¿Cuántos colores conviene dejar?',
        a: 'Prueba con 64 para dibujos y grabaciones de pantalla, y con 128 o más para fotos y escenas de películas.',
      },
      {
        q: '¿Otro formato pesaría menos?',
        a: 'Sí, un WebP animado suele pesar la mitad, con mejores colores. Úsalo cuando el sitio de destino lo acepte.',
      },
    ],
    updated: '2026-12-18',
  },
  watermark: {
    title: 'Añadir marca de agua a fotos — gratis',
    description:
      'Pon tu texto o logotipo en todo un lote de fotos, en tu navegador. Elige posición, tamaño y opacidad, y descarga un ZIP. Gratis, sin subir nada.',
    h1: 'Añadir una marca de agua a imágenes',
    answer:
      'Para añadir una marca de agua, escribe tu texto o elige tu logotipo, colócalo, suelta tus fotos y descárgalas. Es gratis, funciona con lotes enteros y se hace en tu navegador, sin subir nada.',
    explainer: [
      'Una marca de agua indica de dónde viene una imagen. Los fotógrafos firman las pruebas que envían, las tiendas marcan sus fotos de producto y los artistas conservan su nombre en imágenes que se comparten sin mencionarlos. No impide copiar, pero un nombre discreto en una esquina acompaña a la imagen a todas partes.',
      'Escribe un texto, con el signo © si quieres, o usa un logotipo: un PNG o un SVG con fondo transparente se integra mejor. Después elige una de las nueve posiciones, o repite la marca por toda la imagen cuando envíes muestras que no deban usarse tal cual. El ancho y los márgenes son porcentajes de cada imagen, así que una foto del móvil y un archivo grande de cámara quedan con el mismo aspecto. Baja la opacidad para que la foto se vea bien y gira la marca si la prefieres en diagonal.',
      'La vista previa muestra la primera imagen mientras ajustas. Luego cada foto se convierte al formato que elijas y se descarga sola o en un ZIP. Tus ajustes y tu logotipo se recuerdan en este navegador para la próxima vez, y ni las fotos ni el logotipo se envían a ningún sitio. Guarda los originales: la marca pasa a formar parte de la imagen.',
    ],
    faq: [
      {
        q: '¿Cómo pongo mi logotipo en varias fotos a la vez?',
        a: 'Elige Logotipo, selecciona tu archivo y suelta todas las fotos juntas. Cada una recibe el logotipo con el mismo tamaño relativo y en el mismo lugar, y un botón las descarga todas en un ZIP.',
      },
      {
        q: '¿Qué opacidad conviene para una marca de agua?',
        a: 'Entre el 40 y el 60 % va bien para la mayoría de las fotos: se lee sin tapar el motivo. Bájala más si la marca se repite por toda la imagen.',
      },
      {
        q: '¿Qué archivo de logotipo funciona mejor?',
        a: 'Un SVG se ve nítido a cualquier tamaño. Si no tienes uno, usa un PNG con fondo transparente de al menos 1000 píxeles de ancho.',
      },
      {
        q: '¿Se puede quitar después la marca de agua?',
        a: 'Del archivo descargado, no: está dibujada en los píxeles. Un programa de retoque puede borrar a veces una marca pequeña, así que cubre toda la imagen en las muestras importantes.',
      },
      {
        q: '¿Funciona con GIF animados?',
        a: 'Sí. Si la salida es GIF, WebP o PNG, la marca se dibuja en todos los fotogramas.',
      },
    ],
    updated: '2026-12-19',
  },
  blur: {
    title: 'Desenfocar parte de una foto — gratis',
    description:
      'Desenfoca o pixela caras, matrículas y datos personales en tus fotos. Dibuja las zonas y ajusta la intensidad. Gratis, sin subir nada.',
    h1: 'Desenfocar parte de una imagen',
    answer:
      'Para desenfocar parte de una imagen, añádela, dibuja un rectángulo sobre la cara, la matrícula o el detalle que quieras ocultar y descarga el resultado. Es gratis y se hace en tu navegador: el original nunca sale de tu dispositivo.',
    explainer: [
      'Una foto suele mostrar más de lo que querías compartir: un niño al fondo, una matrícula, una dirección en un paquete, un nombre en una captura de pantalla. Ocultar esos detalles lleva unos segundos, y es importante que la herramienta que lo hace no reciba la imagen. Aquí todo ocurre en tu dispositivo.',
      'Abre una imagen y dibuja todos los rectángulos que necesites con el ratón o con el dedo. Muévelos, tira de sus esquinas o usa el teclado: las flechas mueven una zona y Mayús con las flechas cambia su tamaño. El desenfoque es suave, el pixelado forma cuadrados grandes y el cuadro negro tapa la zona por completo. La intensidad se adapta a cada zona: una cara pequeña queda tan oculta como una grande. Si varias imágenes tienen la misma disposición, como las capturas de pantalla, aplica las mismas zonas a todas.',
      'Los píxeles ocultos se sustituyen en el archivo descargado y tus originales no cambian. El desenfoque va bien para caras y fondos. Para una contraseña, un número de tarjeta o un texto corto, usa el cuadro negro: a veces se pueden adivinar los caracteres desenfocados o pixelados. Una imagen sin ninguna zona no se convierte, así no la descargas por error creyendo que está lista. Los datos de la foto, como la ubicación, también se eliminan, salvo que decidas conservarlos.',
    ],
    faq: [
      {
        q: '¿Puede alguien deshacer el desenfoque?',
        a: 'Ninguna herramienta puede recuperar los píxeles, porque se promedian antes de sustituirlos. Un texto corto sí podría adivinarse: el cuadro negro es más seguro para números y contraseñas.',
      },
      {
        q: '¿Cómo desenfoco una cara en una foto?',
        a: 'Añade la foto, pulsa Elegir zonas, dibuja un rectángulo alrededor de la cara y pulsa Aplicar. Sube la intensidad si aún se reconoce a la persona.',
      },
      {
        q: '¿Es mejor desenfocar o pixelar?',
        a: 'Es cuestión de estilo, porque aquí ambos ocultan igual de bien. El desenfoque es más discreto; los cuadrados dejan claro que se ha ocultado algo a propósito.',
      },
      {
        q: '¿Se detectan las caras automáticamente?',
        a: 'No. Eliges las zonas tú, así que comprueba si hay más personas al fondo antes de compartir la imagen.',
      },
      {
        q: '¿Puedo desenfocar un GIF animado?',
        a: 'Sí, se oculta el mismo rectángulo en todos los fotogramas. Si el motivo se mueve, dibuja una zona que cubra todo su recorrido.',
      },
    ],
    updated: '2026-12-19',
  },
};

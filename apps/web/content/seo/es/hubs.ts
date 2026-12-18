import type { SeoContent } from '@/lib/seo/content.ts';

const UPDATED = '2026-12-05';

export const hubs: SeoContent['hubs'] = {
  jpg: {
    title: 'Convertir a JPG — conversor gratis',
    description:
      'Convierte HEIC, WebP, PNG, AVIF, RAW, PSD y más a JPG gratis. La mayoría de las conversiones se hacen en tu dispositivo, sin subir nada.',
    answer:
      'Para convertir cualquier imagen a JPG, suéltala en ImgAlchemy: HEIC, WebP, PNG, AVIF, TIFF y muchos más se convierten en JPG que se abren en cualquier sitio, gratis y sin registro.',
    faq: [
      {
        q: '¿Qué calidad de JPG elijo?',
        a: 'El valor por defecto, 82, mantiene las fotos nítidas con un peso razonable. Sube a 90 o más para imprimir, o baja a unos 70 para imágenes que solo tienen que cargar rápido.',
      },
      {
        q: '¿Qué pasa con la transparencia al convertir a JPG?',
        a: 'El JPG no puede guardar transparencia, así que las zonas transparentes se rellenan con un color de fondo: blanco por defecto, y puedes elegir otro en los ajustes.',
      },
      {
        q: '¿Qué es un JPG progresivo?',
        a: 'Un JPG progresivo aparece primero borroso y se va definiendo mientras carga, lo que parece más rápido con conexiones lentas. ImgAlchemy guarda JPG progresivos por defecto.',
      },
      {
        q: '¿Guardar un JPG otra vez hace perder calidad?',
        a: 'Sí, un poco cada vez, porque la compresión JPG descarta detalle. Siempre que puedas, convierte desde el archivo original y no desde un JPG anterior.',
      },
    ],
    updated: UPDATED,
  },
  png: {
    title: 'Convertir a PNG — conversor gratis',
    description:
      'Convierte JPG, WebP, AVIF, HEIC, SVG y PSD a PNG sin pérdida y con transparencia, gratis. La mayoría de las conversiones no salen del navegador.',
    answer:
      'Para convertir una imagen a PNG, suéltala en ImgAlchemy y descarga un PNG sin pérdida que mantiene la transparencia, gratis y, en la mayoría de los casos, sin subir nada.',
    faq: [
      {
        q: '¿Convertir a PNG es sin pérdida?',
        a: 'El PNG nunca descarta detalle, así que el archivo conserva exactamente los píxeles de la imagen de partida. Eso sí, un JPG ya comprimido no recupera el detalle que perdió.',
      },
      {
        q: '¿Por qué mi PNG pesa más que el original?',
        a: 'El PNG comprime sin pérdida, así que una foto ocupa más que en JPG, WebP o AVIF. Para fotos, el PNG compensa sobre todo si vas a seguir editándolas.',
      },
      {
        q: '¿Para qué sirve Optimizar con OxiPNG?',
        a: 'Añade una pasada que busca una forma más compacta de guardar los mismos píxeles. La imagen no cambia nada, solo el archivo pesa menos, a cambio de una conversión más lenta.',
      },
      {
        q: '¿El PNG mantiene los fondos transparentes?',
        a: 'Sí. Las zonas transparentes y semitransparentes de imágenes WebP, AVIF, SVG o ICO siguen transparentes en el PNG, bordes suaves incluidos.',
      },
    ],
    updated: UPDATED,
  },
  webp: {
    title: 'Convertir a WebP — conversor gratis',
    description:
      'Convierte JPG, PNG y GIF a WebP para webs más rápidas, gratis y en tu navegador. Con o sin pérdida, con transparencia.',
    answer:
      'Para convertir imágenes a WebP, suelta tus archivos JPG, PNG o GIF en ImgAlchemy y descarga versiones WebP más ligeras, creadas gratis en tu navegador.',
    faq: [
      {
        q: '¿WebP con pérdida o sin pérdida?',
        a: 'El WebP con pérdida va bien para fotos y da archivos mucho más ligeros. El sin pérdida va bien para logotipos, capturas de pantalla y gráficos de colores planos, donde cada píxel debe quedar igual.',
      },
      {
        q: '¿Qué calidad de WebP es mejor para una web?',
        a: 'El valor por defecto, 80, funciona bien con la mayoría de fotos. Entre 70 y 85 la diferencia casi nunca se nota, y los archivos pesan bastante menos.',
      },
      {
        q: '¿Todos los navegadores muestran WebP?',
        a: 'Sí. Todos los navegadores actuales muestran WebP, Safari incluido desde 2020, así que puedes usarlo en cualquier web sin formato de respaldo.',
      },
      {
        q: '¿Qué cambia el ajuste Esfuerzo de WebP?',
        a: 'El esfuerzo va de 0 a 6: los valores altos tardan más pero encuentran un archivo más pequeño con la misma calidad. El valor por defecto, 4, es un buen equilibrio.',
      },
    ],
    updated: UPDATED,
  },
  avif: {
    title: 'Convertir a AVIF — conversor gratis',
    description:
      'Convierte JPG y PNG a AVIF, el eficientísimo formato de imagen AV1, gratis y en tu navegador. Ajustes de calidad y velocidad.',
    answer:
      'Para convertir imágenes a AVIF, suelta tus JPG o PNG en ImgAlchemy y descarga versiones AVIF que a menudo pesan la mitad, codificadas gratis en tu dispositivo.',
    faq: [
      {
        q: '¿Por qué tarda más convertir a AVIF?',
        a: 'La compresión AVIF es exigente y todo el trabajo lo hace tu propio dispositivo. Baja el ajuste Esfuerzo para ir más rápido, a cambio de archivos algo más pesados.',
      },
      {
        q: '¿Qué calidad de AVIF uso?',
        a: 'El AVIF se ve bien con valores más bajos que el JPG: el valor por defecto, 60, suele verse tan bien como un JPG en torno a 80, con un archivo mucho más ligero.',
      },
      {
        q: '¿Se ven las imágenes AVIF en cualquier navegador?',
        a: 'Las versiones actuales de Chrome, Edge, Firefox y Safari muestran AVIF. Algunas apps y dispositivos antiguos todavía no, así que guarda una copia en JPG para ellos.',
      },
      {
        q: '¿Es mejor AVIF que WebP?',
        a: 'AVIF suele dar archivos más pequeños con la misma calidad visual, mientras que WebP codifica más rápido y se abre en más programas antiguos. Los dos mantienen la transparencia.',
      },
    ],
    updated: UPDATED,
  },
  gif: {
    title: 'Convertir a GIF — conversor gratis',
    description:
      'Convierte imágenes WebP, PNG y JPG a GIF para las apps que lo piden. Gratis, en tu navegador y con control del número de colores.',
    answer:
      'Para convertir una imagen a GIF, suéltala en ImgAlchemy, elige cuántos colores conservar y descarga el GIF, creado gratis en tu navegador.',
    faq: [
      {
        q: '¿Puedo crear un GIF animado aquí?',
        a: 'Sí, a partir de otra animación: un WebP o un PNG animado se convierte en un GIF animado con los mismos fotogramas y el mismo ritmo. Unir fotos sueltas en una animación todavía no es posible.',
      },
      {
        q: '¿Cuántos colores puede tener un GIF?',
        a: 'Como máximo 256. Puedes reducir el número en los ajustes, hasta 2, para que el archivo pese menos, algo que va bien con gráficos sencillos.',
      },
      {
        q: '¿Por qué las fotos se ven granuladas en GIF?',
        a: 'Con solo 256 colores, los degradados suaves se convierten en bandas o grano visibles. Para fotos, JPG o WebP dan un resultado mucho mejor.',
      },
      {
        q: '¿El GIF mantiene la transparencia?',
        a: 'En parte. Un píxel de GIF es totalmente transparente o totalmente opaco, así que las sombras suaves y los bordes difuminados se vuelven duros.',
      },
    ],
    updated: '2026-12-18',
  },
  jxl: {
    title: 'Convertir a JPEG XL — conversor JXL gratis',
    description:
      'Convierte JPG y PNG a JPEG XL (.jxl) para tener archivos modernos más pequeños. Gratis, codificado en nuestro servidor seguro y borrado en 1 hora.',
    answer:
      'Para convertir imágenes a JPEG XL, suéltalas en ImgAlchemy y acepta usar nuestro servidor seguro, que codifica los archivos .jxl y lo borra todo en menos de una hora.',
    updated: UPDATED,
  },
  ico: {
    title: 'Convertir a ICO — creador de favicons',
    description:
      'Crea favicons ICO con tamaños de 16, 32, 48 y 256 px a partir de PNG, JPG o SVG, gratis y en tu navegador.',
    answer:
      'Para crear un icono ICO, suelta una imagen cuadrada en ImgAlchemy y descarga un archivo .ico con los tamaños de 16, 32, 48 y 256 píxeles, creado gratis en tu navegador.',
    faq: [
      {
        q: '¿Qué tamaños debe tener un favicon?',
        a: '16 y 32 píxeles para las pestañas del navegador, 48 para los accesos directos de Windows y 256 para pantallas de alta resolución. ImgAlchemy incluye los cuatro por defecto.',
      },
      {
        q: '¿Mi imagen tiene que ser cuadrada?',
        a: 'No. Una imagen rectangular se centra en un cuadrado transparente sin deformarse, pero una imagen cuadrada de al menos 256 píxeles da el icono más nítido.',
      },
      {
        q: '¿Cómo añado un favicon a mi web?',
        a: 'Llama al archivo favicon.ico y ponlo en la raíz del sitio, donde los navegadores lo buscan. También puedes enlazarlo desde la cabecera de la página con una etiqueta link rel="icon".',
      },
      {
        q: '¿Un archivo ICO mantiene la transparencia?',
        a: 'Sí. Cada tamaño se guarda como PNG dentro del icono, así que las zonas transparentes siguen siéndolo y el icono se integra con el color de cualquier pestaña.',
      },
    ],
    updated: UPDATED,
  },
};

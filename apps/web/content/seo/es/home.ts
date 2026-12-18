import type { SeoContent } from '@/lib/seo/content.ts';

/** Home page: answer-first paragraph and FAQ, under the converter. Device-only wording (v1). */
export const home: SeoContent['home'] = {
  howTitle: 'Cómo convertir una imagen',
  answer:
    'Para convertir una imagen, suéltala en el recuadro de arriba, elige el formato que quieras y descarga el resultado. ImgAlchemy la convierte en tu navegador, gratis, sin registro y sin subir nada.',
  faq: [
    {
      q: '¿ImgAlchemy es gratis de verdad?',
      a: 'Sí. No hay cuenta, ni marca de agua, ni anuncios, ni plan de pago: conviertes tantas imágenes como tu dispositivo pueda procesar.',
    },
    {
      q: '¿Se suben mis imágenes a algún sitio?',
      a: 'No. Cada conversión que se ofrece aquí se hace en tu navegador, en tu propio dispositivo, así que tus imágenes no se envían a nadie.',
    },
    {
      q: '¿Qué formatos de imagen puedo convertir?',
      a: 'Puedes abrir archivos JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, SVG, JPEG XL y HEIC, y guardarlos como JPG, PNG, WebP, AVIF, GIF, ICO o BMP.',
    },
    {
      q: '¿Puedo convertir muchas imágenes a la vez?',
      a: 'Sí. Suelta una selección completa o incluso una carpeta, y descarga cada archivo por separado o todos juntos en un solo ZIP.',
    },
    {
      q: '¿Funciona en el móvil?',
      a: 'Sí. ImgAlchemy funciona en cualquier navegador reciente en iPhone, Android, Windows, Mac y Linux, sin instalar nada.',
    },
    {
      q: '¿Qué pasa con la ubicación y los datos de cámara de mis fotos?',
      a: 'Se eliminan por defecto, así que es más seguro compartir los archivos convertidos. En los ajustes puedes conservar la fecha de captura, o todos los datos menos la ubicación, que tiene su propia casilla.',
    },
  ],
};

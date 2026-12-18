import type { SeoContent } from '@/lib/seo/content.ts';

/** Home page: answer-first paragraph and FAQ, under the converter. Device-only wording (v1). */
export const home: SeoContent['home'] = {
  howTitle: 'Como converter uma imagem',
  answer:
    'Para converter uma imagem, solte-a na área acima, escolha o formato que você quer e baixe o resultado. O ImgAlchemy faz a conversão no seu navegador, grátis, sem cadastro e sem upload.',
  faq: [
    {
      q: 'O ImgAlchemy é grátis mesmo?',
      a: 'Sim. Não tem conta, nem marca d’água, nem anúncios, nem plano pago: você converte quantas imagens o seu dispositivo aguentar.',
    },
    {
      q: 'Minhas imagens são enviadas para algum lugar?',
      a: 'Não. Cada conversão oferecida aqui acontece no seu navegador, no seu próprio dispositivo, então suas imagens não são enviadas para ninguém.',
    },
    {
      q: 'Quais formatos de imagem posso converter?',
      a: 'Você pode abrir arquivos JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, ICO, SVG, JPEG XL e HEIC, e salvá-los como JPG, PNG, WebP, AVIF, GIF, ICO ou BMP.',
    },
    {
      q: 'Dá para converter várias imagens de uma vez?',
      a: 'Sim. Solte uma seleção inteira ou até uma pasta e baixe cada arquivo separadamente ou todos juntos em um único ZIP.',
    },
    {
      q: 'Funciona no celular?',
      a: 'Sim. O ImgAlchemy funciona em qualquer navegador recente no iPhone, Android, Windows, Mac e Linux, sem instalar nada.',
    },
    {
      q: 'O que acontece com a localização e os dados da câmera das minhas fotos?',
      a: 'Eles são removidos por padrão, então é mais seguro compartilhar os arquivos convertidos. Nas configurações, você pode manter a data da foto, ou todos os dados, menos a localização, que tem uma caixa própria.',
    },
  ],
};

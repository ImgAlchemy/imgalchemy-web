import type { SeoContent } from '@/lib/seo/content.ts';

const UPDATED = '2026-12-05';

export const hubs: SeoContent['hubs'] = {
  jpg: {
    title: 'Converter em JPG — conversor grátis',
    description:
      'Converta HEIC, WebP, PNG, AVIF, RAW, PSD e outros em JPG de graça. A maioria das conversões acontece no seu dispositivo, sem upload.',
    answer:
      'Para converter qualquer imagem em JPG, solte-a no ImgAlchemy: HEIC, WebP, PNG, AVIF, TIFF e muitos outros viram JPGs que abrem em qualquer lugar, de graça e sem cadastro.',
    faq: [
      {
        q: 'Qual qualidade de JPG devo escolher?',
        a: 'O padrão, 82, mantém as fotos nítidas com um tamanho razoável. Suba para 90 ou mais para imprimir, ou desça para cerca de 70 em imagens que só precisam carregar rápido.',
      },
      {
        q: 'O que acontece com a transparência ao converter para JPG?',
        a: 'O JPG não guarda transparência, então as áreas transparentes são preenchidas com uma cor de fundo: branco por padrão, e você pode escolher outra nas configurações.',
      },
      {
        q: 'O que é um JPG progressivo?',
        a: 'Um JPG progressivo aparece primeiro desfocado e vai ficando nítido enquanto carrega, o que parece mais rápido em conexões lentas. O ImgAlchemy salva JPGs progressivos por padrão.',
      },
      {
        q: 'Salvar um JPG de novo faz perder qualidade?',
        a: 'Sim, um pouco a cada vez, porque a compressão JPG descarta detalhes. Sempre que puder, converta a partir do arquivo original, e não de um JPG anterior.',
      },
    ],
    updated: UPDATED,
  },
  png: {
    title: 'Converter em PNG — conversor grátis',
    description:
      'Converta JPG, WebP, AVIF, HEIC, SVG e PSD em PNG sem perdas e com transparência, de graça. A maioria das conversões fica no navegador.',
    answer:
      'Para converter uma imagem em PNG, solte-a no ImgAlchemy e baixe um PNG sem perdas que mantém a transparência, de graça e, na maioria dos casos, sem nenhum upload.',
    faq: [
      {
        q: 'Converter para PNG é sem perdas?',
        a: 'O PNG nunca descarta detalhes, então o arquivo guarda exatamente os pixels da imagem de origem. Mas um JPG que já foi comprimido não recupera os detalhes que perdeu.',
      },
      {
        q: 'Por que meu PNG ficou maior que o original?',
        a: 'O PNG comprime sem perdas, então uma foto ocupa mais espaço do que em JPG, WebP ou AVIF. Para fotos, o PNG vale a pena principalmente se você ainda vai editá-las.',
      },
      {
        q: 'Para que serve Otimizar com OxiPNG?',
        a: 'Ela adiciona uma etapa que procura um jeito mais compacto de guardar os mesmos pixels. A imagem não muda nada, só o arquivo fica mais leve, em troca de uma conversão mais lenta.',
      },
      {
        q: 'O PNG mantém fundos transparentes?',
        a: 'Sim. Áreas transparentes e semitransparentes de imagens WebP, AVIF, SVG ou ICO continuam transparentes no PNG, incluindo bordas suaves.',
      },
    ],
    updated: UPDATED,
  },
  webp: {
    title: 'Converter em WebP — conversor grátis',
    description:
      'Converta JPG, PNG e GIF em WebP para sites mais rápidos, de graça e no navegador. Com ou sem perdas, com transparência.',
    answer:
      'Para converter imagens em WebP, solte seus arquivos JPG, PNG ou GIF no ImgAlchemy e baixe versões WebP mais leves, criadas de graça no seu navegador.',
    faq: [
      {
        q: 'WebP com perdas ou sem perdas?',
        a: 'O WebP com perdas combina com fotos e gera arquivos bem menores. O sem perdas combina com logotipos, capturas de tela e gráficos de cores chapadas, em que cada pixel precisa ficar igual.',
      },
      {
        q: 'Qual qualidade de WebP é melhor para um site?',
        a: 'O padrão, 80, funciona bem para a maioria das fotos. Entre 70 e 85 a diferença quase nunca aparece, e os arquivos ficam bem mais leves.',
      },
      {
        q: 'Todos os navegadores exibem WebP?',
        a: 'Sim. Todos os navegadores atuais exibem WebP, inclusive o Safari desde 2020, então você pode usá-lo em qualquer site sem formato reserva.',
      },
      {
        q: 'O que muda o ajuste Esforço do WebP?',
        a: 'O esforço vai de 0 a 6: valores mais altos demoram mais, mas encontram um arquivo menor com a mesma qualidade. O padrão, 4, é um bom meio-termo.',
      },
    ],
    updated: UPDATED,
  },
  avif: {
    title: 'Converter em AVIF — conversor grátis',
    description:
      'Converta JPG e PNG em AVIF, o eficiente formato de imagem AV1, de graça e no navegador. Configurações de qualidade e velocidade.',
    answer:
      'Para converter imagens em AVIF, solte seus JPGs ou PNGs no ImgAlchemy e baixe versões AVIF que muitas vezes têm metade do tamanho, codificadas de graça no seu dispositivo.',
    faq: [
      {
        q: 'Por que converter para AVIF demora mais?',
        a: 'A compressão AVIF é pesada, e o seu próprio dispositivo faz todo o trabalho. Diminua o ajuste Esforço para acelerar, em troca de arquivos um pouco maiores.',
      },
      {
        q: 'Qual qualidade de AVIF devo usar?',
        a: 'O AVIF fica bonito com valores mais baixos que o JPG: o padrão, 60, muitas vezes parece tão bom quanto um JPG perto de 80, em um arquivo bem menor.',
      },
      {
        q: 'Imagens AVIF abrem em qualquer navegador?',
        a: 'As versões atuais do Chrome, Edge, Firefox e Safari exibem AVIF. Alguns apps e aparelhos mais antigos ainda não, então guarde uma cópia em JPG para eles.',
      },
      {
        q: 'AVIF é melhor que WebP?',
        a: 'O AVIF costuma gerar arquivos menores com a mesma qualidade visual, enquanto o WebP codifica mais rápido e abre em mais programas antigos. Os dois mantêm a transparência.',
      },
    ],
    updated: UPDATED,
  },
  gif: {
    title: 'Converter em GIF — conversor grátis',
    description:
      'Converta imagens WebP, PNG e JPG em GIF para apps que exigem esse formato. Grátis, no navegador, com controle do número de cores.',
    answer:
      'Para converter uma imagem em GIF, solte-a no ImgAlchemy, escolha quantas cores manter e baixe o GIF, criado de graça no seu navegador.',
    faq: [
      {
        q: 'Dá para criar um GIF animado aqui?',
        a: 'Sim, a partir de outra animação: um WebP ou PNG animado vira um GIF animado com os mesmos quadros e o mesmo ritmo. Juntar fotos separadas em uma animação ainda não é possível.',
      },
      {
        q: 'Quantas cores um GIF pode ter?',
        a: 'No máximo 256. Você pode reduzir esse número nas configurações, até 2, para deixar o arquivo menor, o que funciona bem em gráficos simples.',
      },
      {
        q: 'Por que as fotos ficam granuladas em GIF?',
        a: 'Com só 256 cores, os degradês suaves viram faixas ou granulação visíveis. Para fotos, JPG ou WebP dão um resultado muito melhor.',
      },
      {
        q: 'O GIF mantém a transparência?',
        a: 'Em parte. Um pixel de GIF é totalmente transparente ou totalmente opaco, então sombras suaves e bordas esfumadas ficam duras.',
      },
    ],
    updated: '2026-12-18',
  },
  jxl: {
    title: 'Converter em JPEG XL — conversor JXL grátis',
    description:
      'Converta JPG e PNG em JPEG XL (.jxl) para ter arquivos modernos e menores. Grátis, codificado no nosso servidor seguro, excluído em até 1 hora.',
    answer:
      'Para converter imagens em JPEG XL, solte-as no ImgAlchemy e autorize o uso do nosso servidor seguro, que codifica os arquivos .jxl e exclui tudo em até uma hora.',
    updated: UPDATED,
  },
  ico: {
    title: 'Converter em ICO — gerador de favicon',
    description:
      'Crie favicons ICO com tamanhos de 16, 32, 48 e 256 px a partir de PNG, JPG ou SVG, de graça e no seu navegador.',
    answer:
      'Para criar um ícone ICO, solte uma imagem quadrada no ImgAlchemy e baixe um arquivo .ico com os tamanhos de 16, 32, 48 e 256 pixels, criado de graça no seu navegador.',
    faq: [
      {
        q: 'Quais tamanhos um favicon deve ter?',
        a: '16 e 32 pixels para as abas do navegador, 48 para os atalhos do Windows e 256 para telas de alta resolução. O ImgAlchemy inclui os quatro por padrão.',
      },
      {
        q: 'Minha imagem precisa ser quadrada?',
        a: 'Não. Uma imagem retangular é centralizada em um quadrado transparente sem ser distorcida, mas uma imagem quadrada de pelo menos 256 pixels gera o ícone mais nítido.',
      },
      {
        q: 'Como adiciono um favicon ao meu site?',
        a: 'Dê ao arquivo o nome favicon.ico e coloque-o na raiz do site, onde os navegadores o procuram. Você também pode apontar para ele no cabeçalho da página com uma tag link rel="icon".',
      },
      {
        q: 'Um arquivo ICO mantém a transparência?',
        a: 'Sim. Cada tamanho é guardado como PNG dentro do ícone, então as áreas transparentes continuam transparentes e o ícone combina com a cor de qualquer aba.',
      },
    ],
    updated: UPDATED,
  },
};

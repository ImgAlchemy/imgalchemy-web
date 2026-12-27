import type { SeoContent } from '@/lib/seo/content.ts';

const UPDATED = '2026-11-30';

export const formats: SeoContent['formats'] = {
  jpg: {
    title: 'JPG ou JPEG: são a mesma coisa?',
    description:
      'O que é um arquivo JPG, por que JPG e JPEG são o mesmo formato, como ele comprime fotos e quando escolhê-lo em vez de PNG, WebP ou AVIF.',
    answer:
      'O JPG, ou JPEG, é o formato de imagem mais compatível que existe, criado em 1992 para fotografias. Ele usa compressão com perdas para manter os arquivos leves e abre em qualquer aparelho.',
    body: [
      'O JPEG divide a imagem em pequenos blocos e descarta os detalhes finos que o olho menos percebe. Em qualidade alta, o resultado não se distingue do original, e o arquivo fica muitas vezes menor que uma imagem sem compressão. Comprimido demais, ele mostra blocos e halos em volta de bordas nítidas.',
      'O ponto forte dele é a universalidade: câmeras, celulares, navegadores, impressoras e serviços de fotos aceitam JPG. Os limites vêm da idade: sem transparência, sem animação, 8 bits por canal, e cada novo salvamento perde mais um pouco de qualidade.',
      'Use JPG para fotos que você compartilha, manda por e-mail, imprime ou envia onde a compatibilidade importa. Para sites, WebP ou AVIF geram arquivos menores; para gráficos, texto e capturas de tela, o PNG fica mais nítido.',
    ],
    support: 'Todos os aparelhos, navegadores e apps',
    size: 'Leve para fotos',
    updated: UPDATED,
  },
  png: {
    title: 'PNG: o formato de imagem sem perdas',
    description:
      'O que é o PNG, por que ele não tem perdas, como lida com transparência e quando supera JPG, WebP ou AVIF.',
    answer:
      'O PNG é um formato de imagem sem perdas criado em 1996. Ele mantém cada pixel exatamente igual, suporta transparência e é ideal para capturas de tela, logos e gráficos.',
    body: [
      'O PNG comprime imagens sem descartar nada, usando o mesmo algoritmo deflate dos arquivos ZIP. Cores chapadas, texto e bordas nítidas se comprimem muito bem, e é por isso que capturas e ilustrações costumam ficar menores em PNG que em JPG. Com fotos acontece o contrário: o ruído natural delas é difícil de comprimir sem perdas, e uma foto em PNG fica pesada.',
      'O PNG suporta transparência completa com bordas suaves, funciona em todos os navegadores e editores e não perde qualidade ao ser salvo de novo, o que faz dele o formato de trabalho padrão em design e edição.',
      'Escolha PNG para tudo que tem texto, linhas ou transparência, e como cópia mestra durante a edição. Para fotos na web, WebP ou AVIF são muito mais leves; para compartilhar fotos, o JPG é menor.',
    ],
    support: 'Todos os aparelhos, navegadores e apps',
    size: 'Pesado em fotos, leve em gráficos',
    updated: UPDATED,
  },
  webp: {
    title: 'WebP: o formato de imagem do Google para a web',
    description:
      'O WebP explicado: modos com e sem perdas, transparência, animação, suporte nos navegadores e comparação com JPG e PNG.',
    answer:
      'O WebP é um formato de imagem lançado pelo Google em 2010 para a web. Ele gera arquivos cerca de 25–35 % menores que o JPG e suporta transparência e animação.',
    body: [
      'O WebP tem dois modos. O WebP com perdas, baseado no codec de vídeo VP8, concorre com o JPG e gera arquivos menores com qualidade parecida. O WebP sem perdas concorre com o PNG e costuma ser cerca de um quarto menor. Os dois modos aceitam transparência, e o WebP também pode guardar animações no lugar do GIF.',
      'Todos os navegadores atuais exibem WebP, incluindo o Safari desde a versão 14, o que o torna uma escolha segura para sites. Fora do navegador, o suporte é bom em sistemas recentes, mas ainda falta em alguns editores antigos, programas de escritório e formulários de upload.',
      'Use WebP para publicar imagens em sites e aplicativos. Para compressão máxima em navegadores modernos, compare com o AVIF; para arquivos que você manda para outras pessoas ou imprime, guarde uma cópia em JPG ou PNG.',
    ],
    support: 'Todos os navegadores atuais; a maioria dos apps recentes',
    size: 'Menor que JPG e PNG',
    updated: UPDATED,
  },
  avif: {
    title: 'AVIF: o formato de imagem AV1 explicado',
    description:
      'O que é o AVIF, por que os arquivos são tão pequenos, quais navegadores o suportam e quando escolhê-lo em vez de WebP ou JPG.',
    answer:
      'O AVIF é um formato de imagem baseado no codec de vídeo AV1, publicado em 2019. Ele costuma deixar as imagens com metade do tamanho de um JPG de qualidade parecida.',
    body: [
      'O AVIF vem da Alliance for Open Media, que reúne Google, Apple, Microsoft, Mozilla e Netflix, entre outros, e é livre de royalties. Ele lida muito bem com degradês suaves e taxas de bits baixas, suporta transparência, HDR e cor de 10 bits, e pode guardar animações.',
      'Chrome, Edge, Firefox e Safari 16 ou posterior exibem AVIF. A codificação é mais lenta que a de JPG ou WebP, por isso os conversores a fazem em segundo plano, e o suporte nos programas de computador ainda está chegando.',
      'Use AVIF em sites e aplicativos em que cada kilobyte conta, de preferência com uma alternativa em WebP ou JPG para navegadores antigos. Para editar e compartilhar, guarde versões em PNG ou JPG.',
    ],
    support: 'Navegadores atuais; limitado em apps de computador',
    size: 'Muito leve',
    updated: UPDATED,
  },
  gif: {
    title: 'GIF: o formato de imagem animada',
    description:
      'O GIF explicado: 256 cores, transparência e animação simples, por que os arquivos são pesados e alternativas modernas como o WebP.',
    answer:
      'O GIF é um formato de imagem de 1987 que suporta animação e transparência simples, mas só 256 cores por quadro. Ele é mais conhecido pelas animações curtas em loop.',
    body: [
      'O GIF usa uma paleta de no máximo 256 cores e compressão LZW sem perdas. Isso funciona para logos, ícones e desenhos simples, mas fotos perdem nuances e mostram faixas. A transparência é tudo ou nada: um pixel é totalmente transparente ou totalmente opaco.',
      'GIFs animados estão em todo lugar nos aplicativos de mensagem e na web, mas são pouco eficientes: alguns segundos de animação podem pesar vários megabytes. WebP animado, AVIF e vídeos curtos ficam mais bonitos e muito mais leves.',
      'Use GIF quando uma plataforma exigir. Fora isso, converta GIFs estáticos em PNG ou WebP e prefira formatos modernos para animações novas.',
    ],
    support: 'Todos os navegadores e apps',
    size: 'Muitas vezes pesado',
    updated: UPDATED,
  },
  jxl: {
    title: 'JPEG XL (JXL): o JPEG da nova geração',
    description:
      'O JPEG XL explicado: compressão, recompressão de JPEG sem perdas, HDR, transparência, suporte atual nos navegadores e quando usar.',
    answer:
      'O JPEG XL (.jxl) é um formato de imagem moderno padronizado em 2022 como sucessor do JPEG. Ele oferece compressão melhor, HDR e transparência.',
    body: [
      'O JPEG XL cobre compressão com e sem perdas, altas profundidades de bits, gamas de cor amplas, transparência e animação. Um recurso exclusivo é a recompressão de JPEG sem perdas: um JPEG existente pode ser guardado cerca de 20 % menor e restaurado bit a bit.',
      'O suporte é irregular. O Safari 17 ou posterior o exibe e algumas câmeras e editores salvam nesse formato, mas Chrome e Edge não o exibem no momento, então ele ainda não é um formato web seguro por conta própria.',
      'Use JPEG XL em acervos e fluxos de trabalho cujos programas o suportem. Para a web de hoje, AVIF e WebP são as escolhas práticas, e o JPG continua sendo a alternativa universal.',
    ],
    support: 'Safari 17+, alguns apps',
    size: 'Muito leve',
    updated: UPDATED,
  },
  heic: {
    title: 'HEIC / HEIF: o formato de fotos do iPhone',
    description:
      'O que é o HEIC, por que o iPhone o usa, por que o Windows tem dificuldade para abri-lo e como converter fotos HEIC em JPG.',
    answer:
      'O HEIC é o formato de foto que iPhone e iPad usam por padrão desde o iOS 11 (2017). Baseado no codec HEVC, ele deixa as fotos com cerca de metade do tamanho de um JPG.',
    body: [
      'HEIC é o nome que a Apple dá às imagens HEIF comprimidas com HEVC (H.265). Além de gerar arquivos pequenos, o contêiner pode guardar mapas de profundidade, Live Photos e sequências de imagens, e suporta cor de 10 bits.',
      'Os aparelhos Apple abrem HEIC nativamente, mas fora desse universo o suporte é irregular: o Windows precisa de uma extensão, muitos sites recusam upload de HEIC e aplicativos antigos não o leem. O HEVC também é protegido por patentes, o que atrasa a adoção pelos navegadores; só o Safari exibe HEIC.',
      'Mantenha o HEIC nos seus aparelhos para economizar espaço e converta em JPG quando for compartilhar, enviar ou arquivar fotos por muito tempo. Você também pode configurar a câmera do iPhone em “Mais Compatível” para tirar fotos direto em JPG.',
    ],
    support: 'Aparelhos Apple; limitado em outros',
    size: 'Leve',
    updated: UPDATED,
  },
  svg: {
    title: 'SVG: gráficos vetoriais para a web',
    description:
      'O SVG explicado: por que imagens vetoriais ficam nítidas em qualquer tamanho, quando usá-las e como transformar SVG em PNG.',
    answer:
      'O SVG é um formato de imagem vetorial baseado em XML. Ele descreve formas e texto em vez de pixels, por isso fica nítido em qualquer tamanho.',
    body: [
      'Um arquivo SVG é texto: caminhos, círculos, degradês e fontes descritos em marcação que o navegador desenha no tamanho necessário. Isso o torna ideal para logos, ícones, gráficos e ilustrações, que ficam nítidos em qualquer tela e costumam ser minúsculos.',
      'O SVG não serve para fotos e, como pode conter scripts e links para recursos externos, muitas plataformas recusam upload de SVG por segurança. Redes sociais, clientes de e-mail e ferramentas de escritório geralmente pedem uma imagem bitmap.',
      'Use SVG para gráficos de interface na web. Quando for exigido um bitmap, converta em PNG para manter a transparência e as bordas nítidas.',
    ],
    support: 'Todos os navegadores; limitado em apps',
    size: 'Minúsculo em gráficos simples',
    updated: UPDATED,
  },
  bmp: {
    title: 'BMP: o formato bitmap do Windows',
    description:
      'O BMP explicado: um formato de imagem do Windows sem compressão, por que os arquivos são enormes e para qual formato convertê-lo.',
    answer:
      'O BMP é o formato de imagem bitmap do Windows. Ele normalmente guarda os pixels sem compressão, então os arquivos ficam muito grandes.',
    body: [
      'O BMP surgiu com as primeiras versões do Windows. Um BMP típico guarda cada pixel como valores de cor brutos, o que torna a leitura trivial, mas o arquivo pesado: uma captura Full HD tem cerca de 6 MB em BMP contra algumas centenas de kilobytes em PNG.',
      'Ele ainda é gerado por alguns programas antigos, equipamentos industriais e ferramentas científicas, e o Windows o abre em todo lugar, mas é uma má escolha para compartilhar ou para a web.',
      'Converta BMP em PNG para capturas e gráficos, ou em JPG para fotos. Os dois são muito menores e universais.',
    ],
    support: 'Windows, a maioria dos navegadores',
    size: 'Muito pesado',
    updated: UPDATED,
  },
  ico: {
    title: 'O que é um arquivo ICO? O favicon.ico',
    description:
      'O que é um arquivo ICO, por que um favicon.ico guarda vários tamanhos e como criar um favicon grátis a partir de um PNG ou JPG.',
    answer:
      'O ICO é o formato de ícones do Windows. Um arquivo .ico guarda vários tamanhos do mesmo ícone, por isso é usado nos favicons dos sites.',
    body: [
      'Um arquivo ICO é um pequeno contêiner de imagens, normalmente de 16, 32, 48 e 256 pixels de lado. O sistema ou o navegador escolhe o tamanho certo: uma aba, um atalho, a barra de tarefas. ICOs modernos guardam cada tamanho como PNG, com transparência.',
      'Os sites usam um favicon.ico na raiz desde o fim dos anos 1990, e os navegadores ainda pedem esse arquivo automaticamente. Hoje muitos sites também declaram ícones PNG e SVG, mas o ICO continua sendo a alternativa mais universal.',
      'Crie um ICO a partir de um PNG quadrado de pelo menos 256×256 com um desenho simples; detalhes finos somem em 16 pixels.',
    ],
    support: 'Windows, todos os navegadores (favicons)',
    size: 'Leve',
    updated: UPDATED,
  },
  tiff: {
    title: 'TIFF: o formato de digitalização e impressão',
    description:
      'O TIFF explicado: imagens sem perdas e com alta profundidade de bits para digitalização e impressão, arquivos de várias páginas e conversão em JPG.',
    answer:
      'O TIFF é um formato de imagem de 1986 usado em digitalização, impressão e fotografia profissional. Ele guarda imagens em alta qualidade, muitas vezes sem perdas, em arquivos grandes.',
    body: [
      'O TIFF é flexível: pode ficar sem compressão ou ser comprimido com LZW, Deflate ou JPEG, guardar 8 ou 16 bits por canal, conter várias páginas e carregar metadados completos. Essa flexibilidade fez dele o formato de referência de scanners, editoras e acervos fotográficos.',
      'Navegadores e celulares geralmente não exibem TIFF, e os arquivos são pesados, o que dificulta compartilhar.',
      'Guarde o TIFF para arquivo e impressão profissional, e converta em JPG ou PNG para compartilhar, mandar por e-mail ou publicar.',
    ],
    support: 'Programas profissionais e de impressão; navegadores não',
    size: 'Pesado',
    updated: UPDATED,
  },
  tga: {
    title: 'TGA (Targa): o formato gráfico explicado',
    description:
      'O TGA explicado: um formato raster simples dos anos 1980 ainda usado em jogos e 3D, e como convertê-lo.',
    answer:
      'O TGA, ou Targa, é um formato de imagem raster criado em 1984. Ele é simples, suporta transparência e ainda é usado em texturas de jogos e renderização 3D.',
    body: [
      'O TGA guarda os pixels sem compressão ou com uma compressão RLE simples, com canal alfa opcional. Essa simplicidade o tornou popular nas primeiras placas de vídeo, na produção de vídeo e em motores de jogos, e algumas ferramentas de 3D e de texturas ainda o usam.',
      'Navegadores e a maioria dos aplicativos de fotos não abrem arquivos TGA. Converter em PNG mantém a transparência e permite ver a imagem em qualquer lugar.',
      'Converta TGA em PNG para compartilhar ou publicar, e guarde o TGA quando um motor de jogo ou uma ferramenta exigir.',
    ],
    support: 'Ferramentas de jogos e 3D',
    size: 'Pesado',
    updated: UPDATED,
  },
  psd: {
    title: 'PSD: os documentos do Photoshop',
    description:
      'O que um arquivo PSD contém, por que precisa do Photoshop ou de um editor compatível e como tirar um PNG dele.',
    answer:
      'O PSD é o formato nativo do Adobe Photoshop. Ele guarda camadas, máscaras, textos e efeitos para que o documento continue editável.',
    body: [
      'Um PSD guarda cada elemento de um documento do Photoshop separadamente, por isso os arquivos são grandes e específicos de editores de imagem. O Photoshop também salva dentro do arquivo uma prévia achatada da imagem inteira quando a opção “Maximizar compatibilidade” está ativa.',
      'Visualizadores e navegadores não exibem PSD; editores como Photopea, GIMP e Affinity Photo abrem muitos deles.',
      'Para compartilhar um layout, converta o PSD em PNG, que mantém a transparência, ou em JPG no caso de fotos.',
    ],
    support: 'Photoshop e editores compatíveis',
    size: 'Pesado',
    updated: UPDATED,
  },
  raw: {
    title: 'Arquivos RAW (NEF, CR2, ARW, DNG)',
    description:
      'O que são arquivos RAW de câmera, por que fotógrafos fotografam em RAW e como converter NEF, CR2, ARW ou DNG em JPG.',
    answer:
      'Um arquivo RAW contém os dados não processados do sensor de uma câmera. Cada marca tem o próprio formato RAW, como NEF da Nikon, CR2 e CR3 da Canon, ARW da Sony e DNG da Adobe.',
    body: [
      'Os arquivos RAW guardam tudo o que o sensor registrou, normalmente com 12 ou 14 bits por canal, antes de balanço de branco, nitidez e compressão. Essa margem permite recuperar altas luzes e sombras e ajustar as cores com precisão em um editor RAW.',
      'O preço é o tamanho e a compatibilidade: arquivos RAW são grandes, os formatos são em sua maioria proprietários, e celulares, navegadores e sites não os exibem. Eles precisam ser revelados como uma imagem comum primeiro.',
      'Guarde os RAW como originais e converta em JPG para compartilhar, enviar ou imprimir rápido.',
    ],
    support: 'Só editores RAW',
    size: 'Muito pesado',
    updated: UPDATED,
  },
  pdf: {
    title: 'Páginas de PDF como imagens: o essencial',
    description:
      'A relação entre documentos PDF e imagens, quando transformar uma página de PDF em JPG ou PNG e qual resolução esperar.',
    answer:
      'O PDF é um formato de documento criado pela Adobe em 1993 e padronizado como ISO 32000. Uma página pode misturar texto, gráficos vetoriais e imagens, e pode ser renderizada como imagem.',
    body: [
      'Um PDF descreve as páginas com precisão para que fiquem iguais em qualquer lugar, com fontes e imagens incorporadas. Texto e desenhos vetoriais ficam nítidos em qualquer zoom, ao contrário de uma imagem.',
      'Às vezes, porém, o que você precisa é de uma imagem da página: um post em rede social, um slide, uma miniatura ou um formulário que só aceita imagens. Renderizar a página em uma resolução definida gera essa imagem.',
      'Converta uma página de PDF em PNG quando houver texto e diagramas, ou em JPG quando a página for principalmente de fotos.',
    ],
    support: 'Todos os aparelhos (como documentos)',
    size: 'Variável',
    updated: UPDATED,
  },
};

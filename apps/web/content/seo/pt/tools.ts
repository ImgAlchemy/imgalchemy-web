import type { SeoContent } from '@/lib/seo/content.ts';

/** The resize and compress tool pages (spec Phase 2). */
export const tools: SeoContent['tools'] = {
  compress: {
    title: 'Comprimir imagens para um tamanho exato',
    description:
      'Comprima imagens JPG, PNG e WebP para 100 KB, 200 KB ou o tamanho que você quiser, no navegador. Grátis, sem upload e com download em ZIP.',
    h1: 'Comprimir imagens para um tamanho exato',
    answer:
      'Para comprimir uma imagem, escolha um tamanho desejado como 200 KB, solte suas imagens e baixe: o ImgAlchemy encontra a melhor qualidade que cabe. É grátis e acontece no seu navegador, sem upload.',
    explainer: [
      'Formulários online, sites de vagas, pedidos de visto e serviços de e-mail costumam recusar imagens acima de um limite: 100 KB para uma foto 3x4, 500 KB para uma foto de perfil, 2 MB para um anexo. Acertar a qualidade na mão exige várias tentativas, e a maioria dos compressores entrega um arquivo menor sem dizer se ele vai ser aceito.',
      'O ImgAlchemy faz o contrário. Você escolhe o tamanho que cada imagem não pode passar, e o conversor testa as qualidades por você, cerca de seis codificações por imagem, ficando com a mais alta que cabe. O resultado é salvo em JPG por padrão, o formato que todo site aceita; WebP e AVIF chegam ao mesmo tamanho com mais detalhe quando o site aceita esses formatos. PNG e os outros formatos sem perdas não têm qualidade para reduzir, então não servem para mirar em um tamanho; em um GIF, são as cores que diminuem.',
      'Quando nem a qualidade mais baixa é suficiente, o card do arquivo avisa. Isso acontece com fotos muito grandes e tamanhos desejados pequenos: redimensione a imagem antes com a ferramenta Redimensionar, porque menos pixels reduzem o arquivo muito mais do que a qualidade. Suas imagens são comprimidas no seu dispositivo, nunca são enviadas, e a localização é removida.',
    ],
    faq: [
      {
        q: 'Como comprimir uma foto para 100 KB?',
        a: 'Escolha 100 KB como tamanho desejado, solte a foto e baixe o JPG. Se o card disser que o tamanho não foi atingido, redimensione a foto antes, por exemplo para 1200 pixels de largura.',
      },
      {
        q: 'Qual formato comprime melhor?',
        a: 'O AVIF costuma gerar o menor arquivo com a mesma aparência, depois vem o WebP e então o JPG. O JPG continua sendo a escolha mais segura quando você não sabe o que o site aceita.',
      },
      {
        q: 'A compressão muda as dimensões da imagem?',
        a: 'Não. Só a qualidade diminui; a largura e a altura continuam iguais, a não ser que você também redimensione a imagem.',
      },
      {
        q: 'Dá para comprimir arquivos PNG?',
        a: 'Sim, salvando como JPG, WebP ou AVIF, que podem mirar em um tamanho. As áreas transparentes ficam brancas no JPG; WebP e AVIF mantêm a transparência.',
      },
      {
        q: 'Minhas imagens são enviadas para serem comprimidas?',
        a: 'Não. A compressão acontece no seu navegador, então as imagens ficam no seu dispositivo.',
      },
    ],
    updated: '2026-12-06',
  },
  resize: {
    title: 'Redimensionar imagens online — Grátis',
    description:
      'Redimensione fotos para Instagram, Full HD, 4K ou a largura e altura que quiser, no navegador. Cortar ou encaixar, ZIP. Grátis e sem upload.',
    h1: 'Redimensionar imagens',
    answer:
      'Para redimensionar uma imagem, escolha uma predefinição como “Post do Instagram” ou digite largura e altura, depois solte as imagens e baixe. É grátis, mantém as proporções a menos que você escolha esticar e acontece no seu navegador.',
    explainer: [
      'Celulares tiram fotos de 12 a 50 megapixels, muito mais do que um site, uma rede social ou um e-mail precisam. Dimensões menores significam arquivos bem mais leves, uploads e páginas mais rápidos, e nada de surpresa quando uma plataforma reduz sua imagem do jeito dela. Redimensionar também serve para chegar ao formato exato que um uso pede, como um quadrado para uma loja ou uma imagem vertical para um story.',
      'As predefinições cobrem os casos comuns: post do Instagram (1080 × 1080) e story (1080 × 1920), foto de produto (1000 × 1000), Full HD (1920 × 1080) e 4K (3840 × 2160). “Caber no quadro” mantém a imagem inteira dentro das medidas; “Cortar para preencher” cobre o quadro e corta as bordas em volta do centro; “Esticar” força o tamanho exato. Deixe a largura ou a altura em branco para escalar por um lado só, e mantenha “Não ampliar” ligado para que imagens pequenas não fiquem borradas.',
      'Cada imagem é redimensionada com suavização de alta qualidade e salva no formato escolhido, então você redimensiona e converte para WebP ou JPG em um passo só. Dá para processar uma pasta inteira de uma vez e baixar tudo em ZIP, e nada sai do seu dispositivo.',
    ],
    faq: [
      {
        q: 'Qual o tamanho de um post do Instagram?',
        a: '1080 × 1080 pixels para um post quadrado, que a predefinição “Post do Instagram” gera cortando em volta do centro. Posts na vertical têm 1080 × 1350.',
      },
      {
        q: 'Como redimensionar sem cortar?',
        a: 'Escolha “Caber no quadro”: a imagem inteira cabe na largura e na altura definidas, e um dos lados pode ficar menor para manter as proporções.',
      },
      {
        q: 'Posso redimensionar várias fotos de uma vez?',
        a: 'Sim. Solte uma seleção ou uma pasta; todas as imagens ficam com o mesmo tamanho, e você pode baixar tudo em um único ZIP.',
      },
      {
        q: 'Redimensionar diminui a qualidade?',
        a: 'Uma imagem reduzida continua nítida no novo tamanho. Ampliar não acrescenta detalhes, por isso “Não ampliar” vem ligado por padrão.',
      },
    ],
    updated: '2026-12-06',
  },
  'optimize-gif': {
    title: 'Otimizar GIF online — grátis',
    description:
      'Deixe GIFs animados menores: menos cores, largura menor, menos quadros ou um tamanho máximo, como 1 MB. Grátis, no navegador, sem upload.',
    h1: 'Otimizar GIFs animados',
    answer:
      'Para diminuir um GIF, solte o arquivo aqui e escolha um tamanho máximo, uma largura ou um número de cores: a animação é gravada de novo, mais leve, e você baixa. É grátis e roda no seu navegador.',
    explainer: [
      'O GIF é um formato antigo, e alguns segundos de gravação de tela podem pesar 10 MB. Fóruns, aplicativos de conversa e serviços de e-mail costumam recusar arquivos assim, ou reproduzem mal no celular. Boa parte desse peso pode sumir sem ninguém perceber.',
      'Três coisas definem o peso de um GIF: as dimensões, o número de quadros e o número de cores. Reduzir a largura pela metade divide os pixels por quatro, e é o que mais faz diferença. Remover um a cada dois quadros deixa o arquivo quase pela metade, sem mudar a duração total. Ir de 256 para 64 cores quase não aparece em desenhos e gravações de tela. Sem pontilhamento, áreas chapadas comprimem melhor; com ele, as fotos ficam mais bonitas.',
      'Se você define um tamanho máximo, o ImgAlchemy faz os testes por você: diminui o número de cores aos poucos, depois remove quadros e para assim que o arquivo cabe. Em cada quadro é guardada só a parte que muda, e quadros idênticos são unidos. Se não der para chegar à meta, o cartão do arquivo avisa: escolha uma largura menor. WebPs e PNGs animados também são aceitos.',
    ],
    faq: [
      {
        q: 'Como deixar um GIF com menos de 1 MB?',
        a: 'Escolha 1 MB como tamanho máximo e solte o arquivo. Se o cartão avisar que a meta não foi atingida, escolha uma largura menor, como 320 pixels.',
      },
      {
        q: 'Otimizar muda a velocidade?',
        a: 'Não, a menos que você peça. Mesmo com menos quadros, cada um fica mais tempo na tela e a animação dura o mesmo que antes.',
      },
      {
        q: 'Quantas cores devo manter?',
        a: 'Experimente 64 para desenhos e gravações de tela, e 128 ou mais para fotos e cenas de filmes.',
      },
      {
        q: 'Outro formato ficaria menor?',
        a: 'Sim, um WebP animado costuma ter metade do peso, com cores melhores. Use quando o site de destino aceitar WebP.',
      },
    ],
    updated: '2026-12-18',
  },
};

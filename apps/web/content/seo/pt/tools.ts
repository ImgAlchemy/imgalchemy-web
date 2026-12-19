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
  watermark: {
    title: 'Colocar marca-d’água em fotos — grátis',
    description:
      'Coloque seu texto ou logotipo em um lote inteiro de fotos, no navegador. Escolha posição, tamanho e opacidade e baixe um ZIP. Grátis.',
    h1: 'Colocar marca-d’água em imagens',
    answer:
      'Para colocar uma marca-d’água, digite seu texto ou escolha seu logotipo, defina a posição, solte suas fotos e baixe o resultado. É grátis, funciona com lotes inteiros e roda no seu navegador, sem envio.',
    explainer: [
      'Uma marca-d’água mostra de onde vem uma imagem. Fotógrafos assinam as provas que enviam, lojas marcam as fotos dos produtos e artistas mantêm o nome em imagens que circulam sem crédito. Ela não impede a cópia, mas um nome discreto no canto acompanha a imagem aonde ela for.',
      'Escreva um texto, com o símbolo © se quiser, ou use um logotipo: um PNG ou SVG com fundo transparente combina melhor. Depois escolha uma das nove posições, ou repita a marca pela imagem inteira ao enviar amostras que não devem ser usadas como estão. A largura e as margens são porcentagens de cada imagem, então uma foto de celular e um arquivo grande de câmera ficam com a mesma aparência. Diminua a opacidade para manter a foto visível e gire a marca se preferir na diagonal.',
      'A prévia mostra a primeira imagem enquanto você ajusta. Em seguida, cada foto é convertida para o formato escolhido e pode ser baixada sozinha ou em um ZIP. Seus ajustes e seu logotipo ficam guardados neste navegador para a próxima vez, e nem as fotos nem o logotipo são enviados a lugar nenhum. Guarde os originais: a marca passa a fazer parte da imagem.',
    ],
    faq: [
      {
        q: 'Como coloco meu logotipo em várias fotos de uma vez?',
        a: 'Escolha Logotipo, selecione o arquivo e solte todas as fotos juntas. Cada uma recebe o logotipo com o mesmo tamanho relativo e no mesmo lugar, e um botão baixa todas em um ZIP.',
      },
      {
        q: 'Qual opacidade usar em uma marca-d’água?',
        a: 'Entre 40 e 60% funciona bem na maioria das fotos: dá para ler sem esconder o assunto. Use menos quando a marca se repete pela imagem inteira.',
      },
      {
        q: 'Qual arquivo de logotipo funciona melhor?',
        a: 'Um SVG fica nítido em qualquer tamanho. Se não tiver, use um PNG com fundo transparente e pelo menos 1000 pixels de largura.',
      },
      {
        q: 'A marca-d’água pode ser removida depois?',
        a: 'Do arquivo baixado, não: ela é desenhada nos pixels. Um editor às vezes consegue apagar uma marca pequena, então cubra a imagem inteira nas amostras importantes.',
      },
      {
        q: 'Funciona com GIFs animados?',
        a: 'Sim. Quando a saída é GIF, WebP ou PNG, a marca é desenhada em todos os quadros.',
      },
    ],
    updated: '2026-12-19',
  },
  blur: {
    title: 'Desfocar parte de uma foto — grátis',
    description:
      'Desfoque ou pixele rostos, placas e dados pessoais nas suas fotos. Desenhe as áreas e ajuste a intensidade. Grátis e sem envio.',
    h1: 'Desfocar parte de uma imagem',
    answer:
      'Para desfocar parte de uma imagem, adicione-a, desenhe um retângulo sobre o rosto, a placa ou o detalhe que quer ocultar e baixe o resultado. É grátis e roda no seu navegador: o original nunca sai do seu dispositivo.',
    explainer: [
      'Uma foto costuma mostrar mais do que você queria compartilhar: uma criança ao fundo, uma placa de carro, um endereço em um pacote, um nome em uma captura de tela. Ocultar esses detalhes leva segundos, e é importante que a ferramenta usada não receba a própria imagem. Aqui, tudo acontece no seu dispositivo.',
      'Abra uma imagem e desenhe quantos retângulos precisar, com o mouse ou com o dedo. Mova-os, puxe os cantos ou use o teclado: as setas movem uma área, e Shift com as setas muda o tamanho. O desfoque é suave, a pixelação forma quadrados grandes e a tarja preta cobre a área por completo. A intensidade se adapta a cada área: um rosto pequeno fica tão oculto quanto um grande. Se várias imagens têm a mesma disposição, como capturas de tela, aplique as mesmas áreas a todas.',
      'Os pixels ocultos são substituídos no arquivo baixado, e seus originais não mudam. O desfoque serve bem para rostos e fundos. Para uma senha, um número de cartão ou um texto curto, use a tarja preta: caracteres desfocados ou pixelados às vezes podem ser adivinhados. Uma imagem sem nenhuma área não é convertida, então você não corre o risco de baixá-la achando que está pronta. Os dados da foto, como a localização, também são removidos, a menos que você escolha mantê-los.',
    ],
    faq: [
      {
        q: 'Alguém consegue desfazer o desfoque?',
        a: 'Nenhuma ferramenta recupera os pixels, porque eles são misturados em uma média antes de serem trocados. Um texto curto ainda pode ser adivinhado: a tarja preta é mais segura para números e senhas.',
      },
      {
        q: 'Como desfoco um rosto em uma foto?',
        a: 'Adicione a foto, toque em Escolher áreas, desenhe um retângulo em volta do rosto e toque em Aplicar. Aumente a intensidade se ainda der para reconhecer a pessoa.',
      },
      {
        q: 'É melhor desfocar ou pixelar?',
        a: 'É questão de estilo, pois aqui os dois ocultam igualmente bem. O desfoque é mais discreto; os quadrados deixam claro que algo foi ocultado de propósito.',
      },
      {
        q: 'Os rostos são encontrados automaticamente?',
        a: 'Não. Você escolhe as áreas, então confira se há outras pessoas ao fundo antes de compartilhar a imagem.',
      },
      {
        q: 'Posso desfocar um GIF animado?',
        a: 'Sim, o mesmo retângulo é ocultado em todos os quadros. Se o assunto se move, desenhe uma área que cubra todo o trajeto.',
      },
    ],
    updated: '2026-12-19',
  },
};

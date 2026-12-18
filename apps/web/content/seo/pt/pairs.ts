import type { SeoContent } from '@/lib/seo/content.ts';

const UPDATED = '2026-11-30';

export const pairs: SeoContent['pairs'] = {
  'heic-to-jpg': {
    title: 'Converter HEIC em JPG — grátis e privado',
    description:
      'Converta grátis fotos HEIC do iPhone em JPG no navegador, no Windows, Mac, Android ou iPhone. Sem cadastro e sem upload.',
    answer:
      'Para converter HEIC em JPG, solte as fotos do iPhone no ImgAlchemy e baixe os JPGs. É grátis, sem cadastro e funciona em qualquer navegador sem enviar suas fotos para lugar nenhum.',
    explainer: [
      'Desde o iOS 11, em 2017, o iPhone e o iPad salvam as fotos em HEIC. A imagem é comprimida com o codec de vídeo HEVC (H.265), e por isso uma foto costuma ocupar metade do espaço de um JPEG de qualidade parecida. O problema é a compatibilidade: o Windows precisa de uma extensão para abrir o arquivo, muitos sites recusam HEIC no upload e alguns aplicativos antigos simplesmente mostram um erro.',
      'O JPG faz a escolha oposta. Criado em 1992, ele comprime menos, mas abre em qualquer lugar: celulares, computadores, navegadores, totens de impressão e serviços de fotos.',
      'Por isso converter HEIC em JPG é a opção segura quando você manda fotos para alguém, envia para um formulário ou site de anúncios ou guarda tudo em um acervo que precisa durar. O ImgAlchemy mantém a orientação das fotos, remove por padrão a localização e os dados da câmera e deixa você escolher a qualidade do JPG (82 por padrão, um bom equilíbrio entre tamanho e detalhe). O Safari lê HEIC sozinho; no Chrome, no Edge e no Firefox, o ImgAlchemy carrega o próprio decodificador de HEIC na primeira foto que você solta, então a conversão sempre acontece no seu dispositivo.',
    ],
    faq: [
      {
        q: 'Como converter HEIC em JPG no Windows?',
        a: 'Abra esta página no Chrome, no Edge ou no Firefox, solte os arquivos HEIC e baixe os JPGs. Você não precisa das extensões HEIF ou HEVC do Windows: a decodificação acontece no próprio navegador.',
      },
      {
        q: 'Converter HEIC em JPG perde qualidade?',
        a: 'Um pouco, porque o JPG comprime de outro jeito, mas na qualidade 82 padrão a diferença quase não aparece. Aumente a qualidade em Configurações se for editar ou imprimir as fotos.',
      },
      {
        q: 'É seguro converter fotos HEIC on-line?',
        a: 'Sim. As fotos são convertidas dentro do seu navegador e nunca saem do seu dispositivo: nada é enviado, e a localização é removida dos JPGs por padrão.',
      },
      {
        q: 'Dá para converter várias fotos HEIC de uma vez?',
        a: 'Sim. Solte uma pasta inteira ou selecione centenas de fotos: elas são convertidas uma após a outra e você pode baixar tudo junto em um ZIP.',
      },
      {
        q: 'Por que as fotos do meu iPhone estão em HEIC?',
        a: 'Porque “Alta Eficiência” é o formato padrão da câmera. Mude para “Mais Compatível” em Ajustes > Câmera > Formatos para tirar fotos direto em JPG.',
      },
    ],
    updated: UPDATED,
  },
  'heic-to-png': {
    title: 'Converter HEIC em PNG — grátis e privado',
    description:
      'Transforme fotos HEIC do iPhone em PNG sem perdas em qualquer navegador, grátis e sem cadastro. Tudo acontece no seu dispositivo.',
    answer:
      'Para converter HEIC em PNG, solte as fotos no ImgAlchemy, deixe PNG selecionado e baixe os arquivos. É grátis, e a conversão acontece no seu dispositivo em qualquer navegador.',
    explainer: [
      'As fotos HEIC vêm do iPhone e do iPad. Comprimidas com HEVC, elas ficam leves, mas são difíceis de abrir fora do universo Apple. O PNG, por outro lado, é um formato sem perdas: depois que a foto está em PNG, você pode editar e salvar quantas vezes quiser sem acrescentar nenhum artefato de compressão.',
      'Por isso o PNG é o destino certo quando a foto é um ponto de partida, e não o resultado final: uma captura do celular que você vai anotar, uma imagem para retocar em um editor, um elemento para um layout ou um recorte que vai precisar de transparência depois. O preço é o tamanho. Um PNG de foto costuma pesar várias vezes mais que a mesma foto em JPG, porque a compressão sem perdas não pode descartar o ruído fino que toda foto real tem.',
      'Se você só quer compartilhar ou enviar as fotos, converter HEIC em JPG costuma ser a melhor escolha. Se quer manter cada pixel exatamente como foi decodificado, escolha PNG. O ImgAlchemy mantém a orientação, remove os metadados de localização e oferece em Configurações a otimização OxiPNG, que economiza mais alguns bytes sem perder nada.',
    ],
    faq: [
      {
        q: 'PNG é melhor que JPG para fotos do iPhone?',
        a: 'O PNG guarda cada pixel, mas gera arquivos bem maiores. Para compartilhar, o JPG basta; para editar, criar layouts ou arquivar uma cópia mestra, o PNG é mais seguro.',
      },
      {
        q: 'Por que meu PNG ficou tão maior que o HEIC?',
        a: 'O HEIC usa compressão moderna com perdas e o PNG, sem perdas. Fotos têm muito detalhe fino que o PNG precisa guardar inteiro, e o arquivo cresce.',
      },
      {
        q: 'Posso converter HEIC em PNG sem fazer upload?',
        a: 'Sim. O Safari decodifica HEIC sozinho e os outros navegadores usam o decodificador embutido do ImgAlchemy, então as fotos são convertidas no seu dispositivo e nada é enviado.',
      },
      {
        q: 'O PNG mantém a transparência?',
        a: 'Fotos de câmera não têm áreas transparentes, então não há nada a manter. Se a imagem HEIC tiver canal alfa, o PNG o preserva.',
      },
    ],
    updated: UPDATED,
  },
  'webp-to-jpg': {
    title: 'Converter WebP em JPG — grátis e privado',
    description:
      'Converta imagens WebP em JPG no navegador: grátis, sem cadastro e sem upload. Converta em lote e baixe tudo em um ZIP.',
    answer:
      'Para converter WebP em JPG, solte as imagens no ImgAlchemy e baixe os JPGs. É grátis, sem limite, e suas imagens nunca saem do seu dispositivo.',
    explainer: [
      'O Google lançou o WebP em 2010 para deixar as páginas da web mais leves. Hoje todos os grandes navegadores exibem o formato, e é por isso que tantas imagens salvas de sites acabam virando arquivos .webp. Fora do navegador a história muda: alguns editores de fotos, versões antigas do Office, serviços de impressão e formulários de upload ainda recusam WebP.',
      'O JPG é a alternativa universal. Pesa um pouco mais que o WebP na mesma qualidade, mas ninguém vai perguntar que arquivo é esse. Converter WebP em JPG é o jeito mais rápido de usar uma imagem baixada em um documento, como anexo de e-mail, em um pedido de impressão ou em um site que só aceita JPG.',
      'Um detalhe importante: o JPG não tem transparência. Se o WebP tiver áreas transparentes, como costuma acontecer com logos e figurinhas, elas são preenchidas de branco por padrão; você pode escolher outra cor de fundo em Configurações. Para manter a transparência, converta WebP em PNG. WebPs animados viram um JPG estático do primeiro quadro.',
    ],
    faq: [
      {
        q: 'Como salvar uma imagem WebP como JPG?',
        a: 'Salve a imagem, solte o arquivo .webp aqui e baixe o JPG. Quem converte é o seu navegador, então funciona no Windows, Mac, Linux, Android e iPhone.',
      },
      {
        q: 'Por que os sites usam WebP em vez de JPG?',
        a: 'Segundo o Google, um WebP costuma ser 25–35 % menor que um JPG de qualidade parecida, então as páginas carregam mais rápido.',
      },
      {
        q: 'O que acontece com as áreas transparentes ao converter WebP em JPG?',
        a: 'O JPG não guarda transparência, então essas áreas recebem uma cor de fundo: branca por padrão, ou a cor que você escolher em Configurações.',
      },
      {
        q: 'Converter WebP em JPG reduz a qualidade?',
        a: 'Muito pouco. Na qualidade 82 padrão você não vê diferença na tela; use um valor maior para imprimir.',
      },
    ],
    updated: UPDATED,
  },
  'webp-to-png': {
    title: 'Converter WebP em PNG — grátis e privado',
    description:
      'Converta WebP em PNG mantendo a transparência, direto no navegador. Grátis, sem cadastro, nada é enviado, com download em ZIP.',
    answer:
      'Para converter WebP em PNG, solte as imagens no ImgAlchemy, escolha PNG e baixe os arquivos. A transparência é mantida, é grátis e nada sai do seu dispositivo.',
    explainer: [
      'Um WebP pode ser com ou sem perdas, e os dois tipos aceitam transparência. O PNG é o formato sem perdas consagrado, que todo editor, ferramenta de design e sistema operacional entende, por isso é o destino natural quando um WebP precisa ser editado.',
      'Essa conversão é a ideal para logos, ícones, figurinhas, capturas de tela e gráficos com bordas nítidas ou fundo transparente. Um WebP sem perdas convertido em PNG mantém cada pixel. Um WebP com perdas fica congelado como está: o PNG não recupera detalhes que a compressão já removeu, mas também não acrescenta novos artefatos, por mais que você salve de novo.',
      'Espere arquivos maiores. A compressão PNG é eficiente com cores chapadas e texto, mas bem menos com fotos, então uma foto WebP pode crescer várias vezes ao virar PNG. Se for uma foto e você só precisa de compatibilidade, converter WebP em JPG dá um arquivo menor. Em Configurações, a otimização OxiPNG recomprime o PNG sem perdas para deixá-lo mais leve.',
    ],
    faq: [
      {
        q: 'Converter WebP em PNG mantém a transparência?',
        a: 'Sim. Áreas transparentes e semitransparentes são mantidas exatamente iguais, e esse é o principal motivo para escolher PNG em vez de JPG.',
      },
      {
        q: 'Por que o PNG é maior que o WebP?',
        a: 'O WebP comprime melhor, principalmente no modo com perdas. O PNG não perde nada e guarda mais dados, então a mesma imagem ocupa mais espaço.',
      },
      {
        q: 'Posso converter WebP animado em PNG?',
        a: 'Sim: você recebe um PNG animado (APNG), que todos os navegadores atuais reproduzem. Alguns aplicativos mostram só o primeiro quadro, então escolha GIF na dúvida.',
      },
      {
        q: 'A conversão acontece no meu computador?',
        a: 'Sim. Seu navegador decodifica o WebP e grava o PNG localmente; o arquivo nunca é enviado.',
      },
    ],
    updated: '2026-12-18',
  },
  'png-to-jpg': {
    title: 'Converter PNG em JPG — grátis e privado',
    description:
      'Deixe imagens PNG mais leves convertendo em JPG no navegador. Grátis, ilimitado e sem upload. Escolha a qualidade e a cor de fundo.',
    answer:
      'Para converter PNG em JPG, solte os arquivos PNG no ImgAlchemy e baixe os JPGs. É grátis, ilimitado, e as imagens nunca saem do seu dispositivo.',
    explainer: [
      'O PNG guarda imagens sem perdas, o que é perfeito para capturas de tela, diagramas e gráficos com texto, mas pesado para fotos. Uma foto salva em PNG costuma ter de três a cinco vezes o tamanho da mesma foto em um JPG de boa qualidade, e esse peso aparece em páginas lentas, caixas de e-mail cheias e limites de upload.',
      'Converter PNG em JPG troca uma perda de detalhe pequena, quase sempre invisível, por um arquivo muito menor. Faz sentido para fotos, digitalizações e capturas de fotos que você quer mandar por e-mail, enviar ou publicar. Em imagens de cores chapadas com texto nítido, a compressão JPG pode criar leves halos em volta das letras; mantenha essas imagens em PNG ou experimente converter PNG em WebP, que lida bem com os dois casos.',
      'A outra diferença é a transparência. O JPG não tem, então os pixels transparentes são preenchidos com uma cor de fundo, branca por padrão. O ImgAlchemy deixa você escolher essa cor e a qualidade do JPG, e codifica por padrão com MozJPEG no modo progressivo, o que gera arquivos menores, na mesma qualidade, que a maioria dos editores de imagem.',
    ],
    faq: [
      {
        q: 'Quanto um JPG é menor que um PNG?',
        a: 'Em fotos, muitas vezes de 3 a 5 vezes menor na qualidade 82. Em capturas com grandes áreas chapadas o ganho é menor, e o PNG pode até vencer.',
      },
      {
        q: 'O que acontece com o fundo transparente?',
        a: 'Ele fica branco por padrão. Escolha outra cor de fundo em Configurações antes de converter.',
      },
      {
        q: 'Converter PNG em JPG é sem perdas?',
        a: 'Não, o JPG é um formato com perdas. Em qualidade alta a perda não aparece, mas, se precisar de uma cópia exata, guarde o PNG.',
      },
      {
        q: 'Posso converter PNG em JPG no celular?',
        a: 'Sim. Abra esta página no Android ou no iPhone, escolha as imagens na galeria e baixe os JPGs; a conversão roda no próprio celular.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-png': {
    title: 'Converter JPG em PNG — grátis e privado',
    description:
      'Converta fotos JPG em PNG sem perdas no navegador, para edição ou design. Grátis, sem cadastro, sem upload e com download em ZIP.',
    answer:
      'Para converter JPG em PNG, solte os arquivos JPG no ImgAlchemy, escolha PNG e baixe o resultado. É grátis e a conversão acontece inteiramente no seu dispositivo.',
    explainer: [
      'Há dois motivos comuns para converter JPG em PNG: uma ferramenta ou um modelo só aceita PNG, ou a imagem vai ser editada várias vezes. Cada vez que um JPG é salvo, ele é comprimido de novo e perde mais um pouco de detalhe; um PNG pode ser editado e salvo repetidamente sem essa degradação.',
      'O que a conversão não faz é devolver qualidade. O PNG é uma cópia exata do JPG decodificado, artefatos de compressão incluídos, e não cria transparência sozinho: o fundo continua como estava. Para ter um fundo transparente, você vai precisar recortar o objeto em um editor depois da conversão.',
      'O PNG vai ficar maior que o JPG, às vezes bem maior no caso de fotos, porque guarda cada pixel sem perdas. Se o objetivo é um arquivo menor ou mais moderno, e não editar, converter JPG em WebP ou JPG em AVIF atende melhor. Em Configurações, a otimização OxiPNG pode reduzir mais um pouco o PNG sem mexer em nenhum pixel.',
    ],
    faq: [
      {
        q: 'Converter JPG em PNG melhora a qualidade?',
        a: 'Não. O PNG mantém o JPG exatamente como está, com artefatos e tudo. Ele só evita novas perdas quando você edita e salva de novo.',
      },
      {
        q: 'O PNG vai ter fundo transparente?',
        a: 'Não. Um JPG não tem transparência, então o PNG convertido mantém o mesmo fundo opaco. Remova o fundo depois em um editor, se precisar.',
      },
      {
        q: 'Por que meu PNG ficou maior que o JPG?',
        a: 'A compressão PNG é sem perdas: ela guarda todo o detalhe fino da foto, o que ocupa mais espaço que a compressão com perdas do JPG.',
      },
      {
        q: 'Como converter vários JPGs em PNG de uma vez?',
        a: 'Selecione ou solte todos os arquivos juntos. Eles são convertidos em paralelo e você baixa tudo em um único ZIP.',
      },
    ],
    updated: UPDATED,
  },
  'png-to-webp': {
    title: 'Converter PNG em WebP — grátis e privado',
    description:
      'Deixe imagens PNG mais leves para a web: converta em WebP no navegador, com transparência. Grátis, ilimitado e nada é enviado.',
    answer:
      'Para converter PNG em WebP, solte seus PNGs no ImgAlchemy e baixe os arquivos WebP. É grátis, mantém a transparência e roda inteiramente no seu navegador.',
    explainer: [
      'O WebP foi criado para substituir tanto o JPG quanto o PNG na web. No modo sem perdas, costuma ser cerca de um quarto menor que o PNG; no modo com perdas, pode deixar uma foto PNG muitas vezes mais leve e ainda manter a transparência, algo que o JPG não consegue.',
      'Essa combinação faz da conversão de PNG em WebP a otimização clássica de sites: fotos de produto em fundo branco ou transparente, ilustrações, banners e capturas de tela. Imagens mais leves significam páginas mais rápidas, Core Web Vitals melhores e menos banda, e todos os navegadores atuais exibem WebP.',
      'O ImgAlchemy usa por padrão WebP com perdas na qualidade 80, adequado para fotos e para a maioria dos gráficos. Para logos, texto e pixel art, ative o modo sem perdas em Configurações para manter cada pixel, e aumente o esforço para economizar mais alguns bytes em troca de uma conversão mais lenta. Guarde os PNGs originais para impressão ou para programas que ainda não abrem WebP.',
    ],
    faq: [
      {
        q: 'WebP é melhor que PNG?',
        a: 'Para a web, geralmente sim: arquivos menores e com transparência. O PNG continua mais compatível com programas antigos e com gráficas.',
      },
      {
        q: 'Converter PNG em WebP mantém a transparência?',
        a: 'Sim, tanto no WebP com perdas quanto no sem perdas. As bordas semitransparentes também são mantidas.',
      },
      {
        q: 'Devo usar WebP com ou sem perdas?',
        a: 'Com perdas para fotos e a maioria das imagens; sem perdas para logos, texto, capturas e pixel art, em que cada pixel conta.',
      },
      {
        q: 'Todos os navegadores suportam WebP?',
        a: 'Sim: Chrome, Edge, Firefox e Safari (desde a versão 14) exibem WebP.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-webp': {
    title: 'Converter JPG em WebP — grátis e privado',
    description:
      'Converta fotos JPG em WebP para sites mais rápidos, de graça e no navegador. Sem upload, sem limite, com controle de qualidade e ZIP.',
    answer:
      'Para converter JPG em WebP, solte suas fotos no ImgAlchemy e baixe os arquivos WebP. É grátis, sem limite, e as fotos nunca saem do seu dispositivo.',
    explainer: [
      'O Google informa que imagens WebP são cerca de 25–35 % menores que JPGs de qualidade comparável. Em uma página cheia de fotos, isso representa uma economia real de tempo de carregamento, dados móveis e hospedagem, e por isso ferramentas de desempenho como o Lighthouse recomendam servir imagens em WebP.',
      'Converter JPG em WebP codifica a foto de novo, então comece pelo melhor JPG que você tiver: de preferência o original da câmera ou a exportação do seu editor, e não uma imagem que já foi comprimida várias vezes. Na qualidade 80 padrão, a maioria das pessoas não distingue o WebP do JPG na tela.',
      'O WebP serve para publicar: sites, lojas virtuais, blogs e aplicativos. Para mandar fotos para outras pessoas ou imprimir, o JPG ainda é mais compatível, então guarde os originais. Se você está otimizando um site cujo público usa navegadores recentes, compare também com a conversão de JPG em AVIF, que muitas vezes fica ainda menor.',
    ],
    faq: [
      {
        q: 'Quanto o WebP é menor que o JPG?',
        a: 'Normalmente 25–35 % com qualidade visual parecida, dependendo da foto. Teste alguns níveis de qualidade para achar o seu equilíbrio.',
      },
      {
        q: 'Converter JPG em WebP perde qualidade?',
        a: 'É uma segunda compressão com perdas, mas na qualidade 80 a diferença não aparece no uso normal.',
      },
      {
        q: 'WebP é bom para SEO?',
        a: 'Imagens mais leves deixam as páginas mais rápidas, e a velocidade faz parte da experiência na página que o Google mede. O formato em si não é fator de ranqueamento.',
      },
      {
        q: 'Posso converter JPG em WebP em massa?',
        a: 'Sim. Solte uma pasta de fotos: elas são convertidas em paralelo no seu navegador e baixadas juntas em um ZIP.',
      },
    ],
    updated: UPDATED,
  },
  'avif-to-jpg': {
    title: 'Converter AVIF em JPG — grátis e privado',
    description:
      'Abra imagens AVIF em qualquer lugar convertendo em JPG. Grátis, no navegador, sem cadastro e sem upload. Download em ZIP.',
    answer:
      'Para converter AVIF em JPG, solte os arquivos AVIF no ImgAlchemy e baixe os JPGs. É grátis, e a conversão acontece no seu dispositivo, sem upload.',
    explainer: [
      'O AVIF é um formato de imagem recente, baseado no codec de vídeo AV1 e publicado pela Alliance for Open Media em 2019. Ele é muito eficiente, muitas vezes menor que o WebP na mesma qualidade, e os navegadores modernos o exibem. Por isso cada vez mais sites servem AVIF, e por isso imagens salvas da internet às vezes acabam sendo arquivos .avif.',
      'O problema aparece quando a imagem sai do navegador. Muitos visualizadores de fotos, pacotes de escritório, celulares antigos, serviços de impressão e formulários de upload ainda não abrem AVIF. Converter em JPG gera um arquivo que funciona em qualquer lugar, com um tamanho maior.',
      'Assim como o JPG, o AVIF é usado principalmente com perdas, então a conversão quase não tira mais nada além do que o AVIF já tinha perdido. O AVIF também pode ter transparência, e o JPG não: as áreas transparentes são preenchidas de branco por padrão, ou com a cor que você escolher em Configurações. Para manter a transparência, converta AVIF em PNG.',
    ],
    faq: [
      {
        q: 'Por que não consigo abrir um arquivo AVIF?',
        a: 'Fora dos navegadores o suporte ainda é irregular, principalmente em aplicativos antigos do Windows e editores de fotos. Em JPG, a imagem abre em qualquer lugar.',
      },
      {
        q: 'AVIF é melhor que JPG?',
        a: 'Em compressão, sim: um AVIF costuma ter metade do tamanho de um JPG de qualidade parecida. O JPG ganha em compatibilidade.',
      },
      {
        q: 'Converter AVIF em JPG funciona no iPhone?',
        a: 'Sim. O Safari suporta AVIF desde o iOS 16, e aparelhos mais antigos usam nosso decodificador embutido, então a conversão roda no celular.',
      },
      {
        q: 'O que acontece com a transparência do AVIF?',
        a: 'O JPG não tem, então os pixels transparentes recebem uma cor de fundo, branca por padrão. Use a conversão de AVIF em PNG para mantê-la.',
      },
    ],
    updated: UPDATED,
  },
  'avif-to-png': {
    title: 'Converter AVIF em PNG — grátis e privado',
    description:
      'Converta AVIF em PNG mantendo a transparência, direto no navegador. Grátis, sem cadastro, nada é enviado, ZIP para lotes.',
    answer:
      'Para converter AVIF em PNG, solte as imagens AVIF no ImgAlchemy, selecione PNG e baixe os arquivos. A transparência é mantida e a conversão fica no seu dispositivo.',
    explainer: [
      'O AVIF guarda imagens transparentes com uma compressão excelente, por isso é muito usado em figurinhas, recortes de produto e ilustrações de sites modernos. Com ferramentas de edição e design é outra história: muitas ainda não abrem AVIF, enquanto o PNG funciona em todas.',
      'Converter AVIF em PNG gera uma cópia sem perdas da imagem decodificada, com canal alfa. A partir daí você pode editar, sobrepor camadas e salvar quantas vezes quiser sem acrescentar artefatos. Os detalhes que o codificador AVIF já descartou não voltam, mas nada mais se perde.',
      'O PNG vai ficar bem maior que o AVIF: esse é o custo de guardar sem perdas. Para um arquivo que só vai ser visto ou compartilhado, a conversão de AVIF em JPG é mais leve, mas elimina a transparência. Nosso conversor lê o AVIF com o decodificador do seu navegador quando ele existe, e com um decodificador embutido quando não existe, então funciona em qualquer navegador.',
    ],
    faq: [
      {
        q: 'Converter AVIF em PNG mantém o fundo transparente?',
        a: 'Sim. O canal alfa é copiado para o PNG, incluindo as bordas suaves semitransparentes.',
      },
      {
        q: 'Qual é melhor, AVIF ou PNG?',
        a: 'O AVIF é muito menor; o PNG não tem perdas e é aceito em todo lugar. AVIF para publicar, PNG para editar.',
      },
      {
        q: 'Dá para converter AVIF em PNG no Paint do Windows?',
        a: 'Só com codecs extras instalados. Esta página converte em qualquer navegador sem instalar nada.',
      },
      {
        q: 'Minha imagem AVIF é enviada para algum lugar?',
        a: 'Não. O AVIF é decodificado e o PNG é gravado dentro do seu navegador.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-avif': {
    title: 'Converter JPG em AVIF — grátis e privado',
    description:
      'Comprima fotos JPG em AVIF para ter imagens web bem leves. Grátis, no navegador, sem upload. Escolha qualidade e velocidade.',
    answer:
      'Para converter JPG em AVIF, solte suas fotos no ImgAlchemy, selecione AVIF e baixe os arquivos. É grátis e a codificação roda no seu dispositivo.',
    explainer: [
      'O AVIF é um dos formatos de imagem mais eficientes que existem. Construído sobre o codec AV1, livre de royalties, ele costuma gerar arquivos com metade do tamanho de um JPG de qualidade visual parecida, e mantém degradês e céus mais limpos que o JPG em tamanhos pequenos. Chrome, Edge, Firefox e Safari 16 ou posterior o exibem.',
      'Por isso converter JPG em AVIF é uma ótima otimização para sites cheios de fotos, galerias e lojas virtuais. É uma segunda compressão com perdas, então comece pelo JPG de melhor qualidade que você tiver. A qualidade 60 padrão na nossa escala AVIF dá um resultado comparável a um bom JPG; aumente para imagens muito detalhadas.',
      'Codificar AVIF exige bastante processamento. A conversão roda em workers em segundo plano para a página continuar responsiva, mas lotes grandes demoram mais que com WebP. A configuração de esforço equilibra velocidade e tamanho final. Guarde os JPGs originais: o AVIF é para publicar, e programas antigos não o abrem.',
    ],
    faq: [
      {
        q: 'Quanto o AVIF é menor que o JPG?',
        a: 'Muitas vezes cerca de 50 %, às vezes mais, com qualidade visual parecida. O ganho exato depende da foto e das configurações.',
      },
      {
        q: 'Por que converter em AVIF é mais lento que em WebP?',
        a: 'O codificador AV1 procura com mais cuidado o resultado mais eficiente. Reduza o esforço para ter arquivos um pouco maiores, só que mais rápido.',
      },
      {
        q: 'O iPhone suporta AVIF?',
        a: 'Sim, o Safari exibe AVIF desde o iOS 16 e o macOS Ventura.',
      },
      {
        q: 'AVIF ou WebP para o meu site?',
        a: 'O AVIF costuma ganhar no tamanho; o WebP, na velocidade de codificação e no suporte a navegadores antigos. Muitos sites servem AVIF com alternativa em WebP ou JPG.',
      },
    ],
    updated: UPDATED,
  },
  'png-to-avif': {
    title: 'Converter PNG em AVIF — grátis e privado',
    description:
      'Converta PNG em AVIF e reduza o tamanho da imagem mantendo a transparência. Grátis, no navegador, sem cadastro e sem upload.',
    answer:
      'Para converter PNG em AVIF, solte seus arquivos PNG no ImgAlchemy, selecione AVIF e baixe o resultado. A transparência é mantida e os arquivos nunca saem do seu dispositivo.',
    explainer: [
      'O PNG não tem perdas e é aceito em todo lugar, mas é pesado. O AVIF também suporta transparência, com a compressão moderna do AV1: uma ilustração, um recorte de produto ou uma captura de tela em PNG pode ficar com uma fração do tamanho e manter o fundo transparente.',
      'O ganho é mais impressionante em PNGs fotográficos, que se comprimem mal sem perdas. Em gráficos chapados com texto o AVIF ainda fica menor, mas confira o resultado na qualidade escolhida: configurações muito baixas podem suavizar linhas finas. Para logos e ícones que precisam ficar perfeitos no pixel, converter PNG em WebP sem perdas é a otimização mais segura.',
      'O AVIF é voltado para sites e aplicativos; todos os navegadores atuais o exibem, mas muitos programas de computador ainda não abrem o formato, então guarde os PNGs originais. O codificador roda em workers em segundo plano no seu navegador, e nem lotes grandes travam a página.',
      'Um caso típico é o catálogo de uma loja: centenas de fotos recortadas em fundo transparente, que o AVIF pode deixar várias vezes mais leves que os PNGs originais.',
    ],
    faq: [
      {
        q: 'O AVIF suporta transparência como o PNG?',
        a: 'Sim. O AVIF tem um canal alfa completo, então fundos transparentes sobrevivem à conversão.',
      },
      {
        q: 'Converter PNG em AVIF é sem perdas?',
        a: 'Não, nossa saída AVIF é com perdas. Na qualidade padrão a diferença é difícil de ver, mas guarde o PNG se precisar de uma cópia exata.',
      },
      {
        q: 'Como deixar as imagens do meu site mais leves?',
        a: 'Converta PNGs e JPGs em AVIF ou WebP, redimensione para o tamanho em que são exibidos e guarde os originais para edição.',
      },
      {
        q: 'Arquivos AVIF abrem no Photoshop?',
        a: 'Só em versões recentes ou com plug-ins. Use o PNG para editar e o AVIF para publicar.',
      },
    ],
    updated: UPDATED,
  },
  'png-to-ico': {
    title: 'Converter PNG em ICO — favicons grátis',
    description:
      'Crie um favicon ICO com vários tamanhos a partir de um PNG no navegador: 16, 32, 48 e 256 px em um só arquivo. Grátis e sem upload.',
    answer:
      'Para converter PNG em ICO, solte um PNG quadrado no ImgAlchemy e baixe o arquivo ICO, que contém os tamanhos de 16, 32, 48 e 256 pixels. É grátis e roda no seu navegador.',
    explainer: [
      'O ICO é o formato de ícones do Windows e o formato tradicional do arquivo favicon.ico que os navegadores procuram na raiz de um site. A particularidade dele é que um único arquivo guarda vários tamanhos do mesmo ícone, para que cada lugar onde ele aparece (uma aba, um atalho, a barra de tarefas) use o tamanho mais nítido.',
      'O ImgAlchemy monta esse arquivo a partir do seu PNG: encaixa a imagem em um quadrado transparente para cada tamanho e guarda cada um como PNG dentro do ICO, o que todo sistema moderno suporta. Por padrão você recebe 16, 32, 48 e 256 pixels; em Configurações dá para escolher um conjunto menor.',
      'Comece com um PNG quadrado de pelo menos 256×256 com fundo transparente e mantenha o desenho simples: em 16 pixels, textos finos e linhas delicadas desaparecem. Sites modernos costumam declarar também ícones PNG e um favicon SVG no HTML, mas um favicon.ico na raiz continua sendo a alternativa mais universal.',
    ],
    faq: [
      {
        q: 'Qual deve ser o tamanho do PNG de um favicon?',
        a: 'Comece com um PNG quadrado de pelo menos 256×256 pixels. As versões menores do ICO são geradas a partir dele.',
      },
      {
        q: 'Quais tamanhos ficam dentro do arquivo ICO?',
        a: '16, 32, 48 e 256 pixels por padrão. Em Configurações há conjuntos menores, como 16, 32 e 48.',
      },
      {
        q: 'O ICO mantém a transparência?',
        a: 'Sim. Cada tamanho é guardado como PNG dentro do ICO, com canal alfa.',
      },
      {
        q: 'Como adicionar um favicon.ico ao meu site?',
        a: 'Coloque o arquivo na raiz do site, como /favicon.ico. Os navegadores pedem o arquivo automaticamente; você também pode declará-lo com uma tag link rel="icon".',
      },
    ],
    updated: UPDATED,
  },
  'svg-to-png': {
    title: 'Converter SVG em PNG — grátis e privado',
    description:
      'Rasterize arquivos SVG em PNG com transparência, com segurança no navegador. Grátis, sem cadastro, nada é enviado, download em ZIP.',
    answer:
      'Para converter SVG em PNG, solte os arquivos SVG no ImgAlchemy e baixe os PNGs. A transparência é mantida e os arquivos são convertidos no seu navegador.',
    explainer: [
      'Um SVG descreve a imagem com formas e texto, e não com pixels, por isso fica nítido em qualquer tamanho. É perfeito para logos e ícones na web, mas muitos lugares ainda pedem uma imagem bitmap: redes sociais, assinaturas de e-mail, programas de apresentação, lojas de aplicativos e editores antigos.',
      'Converter SVG em PNG desenha a arte em pixels no tamanho definido no SVG, mantendo transparentes as áreas transparentes. O PNG é o destino certo porque não tem perdas: bordas e cores chapadas ficam limpas, sem os halos que o JPG criaria em volta delas.',
      'Por segurança, o SVG é desenhado do mesmo jeito que uma tag de imagem faria: scripts dentro do arquivo nunca rodam e imagens ou fontes externas nunca são baixadas. Por isso um SVG que depende de fontes da web carregadas de outro lugar aparece com uma fonte substituta; converter o texto em contornos no seu programa de design evita isso. Arquivos sem tamanho declarado são renderizados com 1024 pixels de largura.',
    ],
    faq: [
      {
        q: 'Qual vai ser o tamanho do PNG?',
        a: 'A largura e a altura declaradas no SVG. Arquivos sem tamanho são renderizados com 1024 pixels de largura, mantendo as proporções.',
      },
      {
        q: 'Converter SVG em PNG mantém o fundo transparente?',
        a: 'Sim. As áreas sem preenchimento continuam transparentes no PNG.',
      },
      {
        q: 'Por que o texto ficou diferente no PNG?',
        a: 'Fontes externas da web não são carregadas, por segurança. Converta o texto em contornos no seu editor ou incorpore a fonte no SVG.',
      },
      {
        q: 'É seguro converter um arquivo SVG?',
        a: 'Sim. O SVG é renderizado como imagem, então nenhum script que ele contenha é executado, e nada é enviado.',
      },
    ],
    updated: UPDATED,
  },
  'gif-to-webp': {
    title: 'Converter GIF em WebP — grátis e privado',
    description:
      'Converta imagens GIF em arquivos WebP mais leves no navegador. Grátis, sem cadastro e sem upload. Converta em lote e baixe em ZIP.',
    answer:
      'Para converter GIF em WebP, solte os arquivos GIF no ImgAlchemy e baixe as imagens WebP. É grátis e roda no seu dispositivo.',
    explainer: [
      'O GIF é de 1987. Ele é limitado a 256 cores por quadro e comprime mal, por isso arquivos GIF costumam ser surpreendentemente pesados. O WebP suporta milhões de cores e transparência completa, e normalmente é bem mais leve.',
      'Animações continuam sendo animações: todos os quadros são convertidos, com a duração de cada um e o número de repetições do original. O ImgAlchemy guarda apenas a parte que muda de um quadro para o outro, e o WebP costuma pesar metade do GIF ou menos. Em Configurações, você pode mudar a velocidade, o número de reproduções ou remover um a cada dois quadros para deixar o arquivo ainda mais leve. GIFs estáticos, como logos antigos e botões, também são convertidos sem problemas.',
      'Todos os navegadores atuais exibem WebP, então as imagens convertidas podem ir direto para um site. Para gráficos de cores chapadas com texto, ative o modo sem perdas em Configurações para manter as bordas nítidas.',
      'Botões, selos e banners antigos em GIF são bons candidatos: o WebP mantém a aparência, aceita bordas semitransparentes e carrega mais rápido em conexões móveis.',
    ],
    faq: [
      {
        q: 'O WebP é menor que o GIF?',
        a: 'Quase sempre, e em imagens estáticas costuma ser várias vezes menor, com muito mais cores disponíveis.',
      },
      {
        q: 'Converter GIF em WebP mantém a animação?',
        a: 'Sim. Todos os quadros, a duração e as repetições são mantidos, e o cartão do arquivo mostra quantos quadros o WebP tem.',
      },
      {
        q: 'O WebP mantém a transparência do GIF?',
        a: 'Sim, e melhor: o WebP aceita pixels semitransparentes, enquanto o GIF só tem pixels totalmente transparentes.',
      },
      {
        q: 'Posso usar WebP no lugar do GIF no meu site?',
        a: 'Sim, todos os navegadores atuais exibem WebP, e imagens mais leves deixam as páginas mais rápidas.',
      },
    ],
    updated: '2026-12-18',
  },
  'webp-to-gif': {
    title: 'Converter WebP em GIF — grátis e privado',
    description:
      'Converta imagens WebP em GIF para apps e programas antigos que exigem esse formato. Grátis, no navegador, sem upload. Escolha o número de cores.',
    answer:
      'Para converter WebP em GIF, solte os arquivos WebP no ImgAlchemy, selecione GIF e baixe o resultado. É grátis e a conversão fica no seu dispositivo.',
    explainer: [
      'O GIF é antigo e limitado, mas alguns lugares ainda não aceitam outra coisa: aplicativos de mensagem e fóruns que aceitam GIF mas não WebP, sistemas de gerenciamento de conteúdo antigos, newsletters por e-mail e programas anteriores ao WebP. Converter WebP em GIF é uma questão de compatibilidade.',
      'O principal limite é a cor. Um GIF tem no máximo 256 cores, então o ImgAlchemy monta a melhor paleta possível para a sua imagem; fotos podem mostrar algumas faixas nos degradês, enquanto logos, ícones e ilustrações chapadas são convertidos sem problemas. Você pode reduzir o número de cores em Configurações para deixar o arquivo menor.',
      'A transparência é mantida, mas o GIF só conhece pixels totalmente transparentes ou totalmente opacos, então bordas suaves ficam duras. Um WebP animado vira um GIF animado com os mesmos quadros e o mesmo ritmo, em geral mais pesado: reduza as cores ou remova um a cada dois quadros para aliviar. Para fotos que você vai compartilhar bastante, converter WebP em JPG gera um resultado mais bonito e menor.',
      'Para figurinhas e gráficos simples com poucas cores, o GIF costuma ficar leve e idêntico ao WebP.',
    ],
    faq: [
      {
        q: 'Por que meu GIF parece granulado?',
        a: 'O GIF é limitado a 256 cores. Fotos com degradês suaves perdem nuances; gráficos com poucas cores ficam iguais.',
      },
      {
        q: 'Converter WebP em GIF mantém a animação?',
        a: 'Sim. Um WebP animado gera um GIF animado com os mesmos quadros, o mesmo ritmo e o mesmo número de repetições.',
      },
      {
        q: 'Como deixar o GIF menor?',
        a: 'Reduza o número de cores em Configurações. 64 ou 128 cores costumam bastar para gráficos simples.',
      },
      {
        q: 'O fundo transparente é mantido?',
        a: 'Sim, mas o GIF só tem transparência total ou nenhuma, então bordas semitransparentes ficam sólidas ou transparentes.',
      },
    ],
    updated: '2026-12-18',
  },
  'apng-to-gif': {
    title: 'Converter APNG em GIF — grátis e privado',
    description:
      'Converta PNGs animados em GIFs que funcionam em todo lugar, com todos os quadros e o mesmo ritmo. Grátis, no navegador, sem upload.',
    answer:
      'Para converter APNG em GIF, solte os PNGs animados no ImgAlchemy e baixe os GIFs. Todos os quadros são mantidos, é grátis e os arquivos ficam no seu dispositivo.',
    explainer: [
      'O APNG é a versão animada do PNG. Ele mostra milhões de cores e transparência suave, e todos os navegadores atuais o reproduzem. Em outros lugares a história muda: programas de e-mail, pacotes de escritório, celulares antigos e vários aplicativos de conversa mostram só o primeiro quadro, parado. O GIF é a animação que todo mundo entende.',
      'O ImgAlchemy lê cada quadro do APNG, com posição, duração e mesclagem, e grava um GIF no mesmo ritmo. Uma única paleta de até 256 cores é escolhida para a animação inteira, para que os tons não pisquem de um quadro para o outro, e o pontilhamento sugere as nuances que faltam.',
      'Duas coisas mudam. Pixels semitransparentes ficam transparentes ou opacos, porque o GIF não tem meio-termo, e uma animação com fotos ou degradês pode ficar mais pesada. Para aliviar, diminua o número de cores, remova um a cada dois quadros ou defina um tamanho máximo na página Otimizar GIF.',
      'Figurinhas animadas, gravações de tela salvas em APNG, indicadores de carregamento e emojis exportados de programas de design são os casos mais comuns. Um PNG comum, sem animação, também funciona e gera um GIF estático.',
    ],
    faq: [
      {
        q: 'Qual é a diferença entre APNG e GIF?',
        a: 'O APNG tem milhões de cores e transparência suave; o GIF tem 256 cores e transparência total ou nenhuma. Em compensação, muito mais aplicativos entendem o GIF.',
      },
      {
        q: 'Como saber se o meu PNG é animado?',
        a: 'Abra o arquivo no navegador: um APNG se mexe. Depois da conversão, o cartão do arquivo também mostra quantos quadros foram mantidos.',
      },
      {
        q: 'O GIF vai ficar maior que o APNG?',
        a: 'Às vezes, principalmente com fotos e degradês. Desenhos chapados com poucas cores costumam ficar menores.',
      },
      {
        q: 'A velocidade da animação é mantida?',
        a: 'Sim, quadro a quadro. Você também pode deixá-la mais lenta ou mais rápida, de ×0,5 a ×2, em Configurações.',
      },
    ],
    updated: '2026-12-18',
  },
  'jfif-to-jpg': {
    title: 'Converter JFIF em JPG — grátis e privado',
    description:
      'Transforme arquivos .jfif em imagens .jpg padrão direto no navegador. Grátis, sem upload, com download em ZIP para lotes.',
    answer:
      'Para converter JFIF em JPG, solte os arquivos .jfif no ImgAlchemy e baixe-os como .jpg. É grátis, instantâneo, e as imagens nunca saem do seu dispositivo.',
    explainer: [
      'Um arquivo .jfif é um JPEG. O JFIF, JPEG File Interchange Format, é a forma padrão de guardar imagens JPEG desde o começo dos anos 1990; a extensão .jfif aparece principalmente quando o Windows salva uma imagem a partir do navegador, por causa de uma configuração do registro que associa esse tipo de imagem a essa extensão.',
      'A imagem em si está perfeita, mas alguns formulários de upload, aplicativos e serviços on-line verificam a extensão e recusam qualquer coisa que não seja .jpg ou .jpeg. Por isso, muitas vezes, uma conversão rápida de JFIF em JPG resolve.',
      'O ImgAlchemy lê o arquivo pelo conteúdo, e não pelo nome: reconhece que é um JPEG e grava um .jpg padrão. Você pode manter a qualidade alta em Configurações para evitar qualquer mudança visível, e os metadados de localização são removidos por padrão. Se você tem só um arquivo e confia nele, renomear .jfif para .jpg também funciona.',
      'De quebra, a conversão deixa o arquivo arrumado: um nome .jpg correto, a orientação aplicada aos pixels e nenhum metadado escondido viajando junto com a foto.',
    ],
    faq: [
      {
        q: 'O que é um arquivo JFIF?',
        a: 'Uma imagem JPEG com a extensão .jfif. O JFIF é o formato de arquivo por trás da maioria das imagens JPEG.',
      },
      {
        q: 'Posso só renomear .jfif para .jpg?',
        a: 'Normalmente sim, já que é o mesmo formato. Converter é mais seguro quando você tem muitos arquivos ou quer remover os metadados.',
      },
      {
        q: 'Por que o Windows salva imagens como JFIF?',
        a: 'Em alguns computadores, uma configuração do registro associa o tipo JPEG à extensão .jfif, e os navegadores a usam ao salvar.',
      },
      {
        q: 'Converter JFIF em JPG reduz a qualidade?',
        a: 'A imagem é codificada de novo; na qualidade 82 padrão a mudança é invisível, e configurações mais altas ficam ainda mais fiéis.',
      },
    ],
    updated: UPDATED,
  },
  'tiff-to-jpg': {
    title: 'Converter TIFF em JPG — grátis e privado',
    description:
      'Converta digitalizações e fotos TIFF pesadas em JPGs leves no navegador. Grátis, sem upload, aviso de várias páginas e ZIP para lotes.',
    answer:
      'Para converter TIFF em JPG, solte os arquivos TIFF no ImgAlchemy e baixe os JPGs. É grátis e a conversão roda no seu dispositivo.',
    explainer: [
      'O TIFF existe desde 1986 e continua sendo o formato de scanners, da fotografia profissional e das gráficas. Ele guarda imagens sem perdas e com grande profundidade de cor, o que deixa os arquivos pesados: uma única página digitalizada ou uma foto pode ter dezenas de megabytes.',
      'Para compartilhar, mandar por e-mail ou publicar na web, esses arquivos são pouco práticos, e muitos navegadores e celulares nem conseguem exibir TIFF. Converter em JPG reduz drasticamente o tamanho e mantém uma qualidade mais que suficiente para a tela e para impressões comuns.',
      'O ImgAlchemy lê TIFFs sem compressão, LZW e Deflate com o próprio decodificador, então funciona em qualquer navegador. Um TIFF pode ter várias páginas, como uma digitalização com vários documentos; por enquanto a primeira página é convertida, e o cartão do arquivo mostra quantas páginas ele tinha. Guarde os TIFFs originais para arquivo e impressão profissional.',
      'Um caso típico é uma série de documentos ou negativos digitalizados: em JPG, um álbum inteiro fica leve o bastante para ir por e-mail ou para um serviço de fotos.',
    ],
    faq: [
      {
        q: 'Por que os arquivos TIFF são tão grandes?',
        a: 'Eles costumam guardar a imagem sem perdas, às vezes com 16 bits por canal, então cada detalhe é mantido à custa do tamanho.',
      },
      {
        q: 'Posso converter um TIFF de várias páginas em JPG?',
        a: 'Por enquanto a primeira página é convertida, e o cartão mostra quantas páginas o arquivo tem.',
      },
      {
        q: 'O JPG é suficiente no lugar do TIFF?',
        a: 'Para tela, e-mail e a maioria das impressões, sim, em qualidade alta. Para arquivo e impressão profissional, guarde o TIFF.',
      },
      {
        q: 'Preciso do Photoshop para abrir um TIFF?',
        a: 'Não. Esta página converte TIFF em qualquer navegador, e o JPG abre em todo lugar.',
      },
    ],
    updated: UPDATED,
  },
  'bmp-to-jpg': {
    title: 'Converter BMP em JPG — grátis e privado',
    description:
      'Deixe imagens BMP pesadas mais leves convertendo em JPG no navegador. Grátis, ilimitado, sem upload e com download em ZIP.',
    answer:
      'Para converter BMP em JPG, solte os arquivos BMP no ImgAlchemy e baixe os JPGs. É grátis, ilimitado e roda no seu dispositivo.',
    explainer: [
      'O BMP é o formato bitmap do Windows. Ele costuma guardar cada pixel sem nenhuma compressão, por isso um BMP muitas vezes tem dez vezes o tamanho da mesma imagem em JPG. Programas antigos, capturas de sistemas antigos e algumas ferramentas industriais ou científicas ainda geram arquivos BMP.',
      'Convertidas em JPG, essas imagens ficam leves o bastante para mandar por e-mail, enviar e guardar, e qualquer celular ou site consegue abrir. Em fotos e digitalizações, a perda de qualidade é invisível com as configurações habituais.',
      'Para capturas de tela, diagramas e imagens com texto, o PNG costuma ser um destino melhor que o JPG: não tem perdas, continua bem menor que o BMP e mantém as letras nítidas. As duas conversões rodam inteiramente no seu navegador.',
      'Capturas de versões antigas do Windows, imagens exportadas por instrumentos de medição e fotos das primeiras câmeras digitais são exemplos típicos. Como o BMP é muito simples, seu navegador o decodifica diretamente: até lotes grandes são convertidos rápido, sem upload, e você baixa todos os resultados em um único ZIP.',
    ],
    faq: [
      {
        q: 'Quanto um JPG é menor que um BMP?',
        a: 'Em fotos, muitas vezes de 10 a 20 vezes menor, porque o BMP normalmente não tem compressão.',
      },
      {
        q: 'Devo converter BMP em JPG ou em PNG?',
        a: 'Em JPG para fotos; em PNG para capturas, texto e gráficos que precisam ficar nítidos.',
      },
      {
        q: 'Converter BMP em JPG perde qualidade?',
        a: 'Um pouco, já que o JPG tem perdas; a partir da qualidade 82 isso não aparece na tela.',
      },
      {
        q: 'O BMP ainda é usado?',
        a: 'Pouco para fotos, mas continua comum em programas antigos do Windows, sistemas embarcados e algumas ferramentas científicas.',
      },
    ],
    updated: UPDATED,
  },
  'raw-to-jpg': {
    title: 'Converter RAW em JPG — grátis',
    description:
      'Converta arquivos RAW de câmera (NEF, CR2, ARW, DNG e outros) em JPG de graça. Processados no nosso servidor seguro e excluídos em até 1 hora.',
    answer:
      'Para converter RAW em JPG, solte os arquivos da sua câmera no ImgAlchemy, autorize o uso do nosso servidor seguro e baixe os JPGs. É grátis, e os arquivos são excluídos em até uma hora.',
    explainer: [
      'Um arquivo RAW é o que o sensor da câmera registrou, antes de qualquer processamento: NEF da Nikon, CR2 e CR3 da Canon, ARW da Sony, RAF da Fujifilm, RW2 da Panasonic, ORF da Olympus e o DNG da Adobe são formatos RAW. Eles guardam muito mais informação que um JPG, ótimo para ajustar exposição e balanço de branco, mas são pesados e exigem programas específicos.',
      'Os navegadores não leem arquivos RAW, então esta conversão roda no nosso servidor com a LibRaw, a biblioteca de código aberto por trás de muitas ferramentas RAW. Ela aplica o balanço de branco escolhido pela sua câmera e gera uma imagem sRGB padrão, que salvamos como JPG. O resultado fica próximo da foto que você viu na tela da câmera, pronto para compartilhar.',
      'É uma revelação rápida, e não um substituto para um editor RAW completo: não há ajuste manual de exposição nem correção de cor. Antes de enviar qualquer arquivo pedimos sempre a sua autorização; os arquivos são excluídos em até uma hora, o limite grátis é de 20 conversões na nuvem por dia e cada arquivo pode ter até 50 MB.',
    ],
    faq: [
      {
        q: 'Quais formatos RAW posso converter?',
        a: 'NEF, NRW, CR2, CR3, ARW, DNG, ORF, RAF, RW2 e outros formatos suportados pela LibRaw.',
      },
      {
        q: 'Por que arquivos RAW precisam de um servidor?',
        a: 'Os navegadores não decodificam RAW de câmera, então usamos a LibRaw no nosso servidor seguro. Os arquivos são excluídos em até uma hora.',
      },
      {
        q: 'O JPG vai ficar igual ao JPG da minha câmera?',
        a: 'Parecido, já que usamos o balanço de branco da câmera, mas cada câmera aplica seus próprios estilos de imagem, que a LibRaw não copia exatamente.',
      },
      {
        q: 'Existe algum limite?',
        a: 'Até 50 MB por arquivo e 20 conversões na nuvem por dia, de graça. Os formatos que o seu navegador converte não têm limite.',
      },
    ],
    updated: UPDATED,
  },
  'nef-to-jpg': {
    title: 'Converter NEF em JPG — RAW Nikon grátis',
    description:
      'Converta fotos RAW NEF da Nikon em JPG de graça. Processadas no nosso servidor seguro com LibRaw e excluídas em até uma hora.',
    answer:
      'Para converter NEF em JPG, solte seus arquivos RAW da Nikon no ImgAlchemy, autorize o uso do nosso servidor seguro e baixe os JPGs. É grátis e os arquivos são excluídos em até uma hora.',
    explainer: [
      'NEF, sigla de Nikon Electronic Format, é o formato RAW das câmeras Nikon, das DSLRs de entrada às mirrorless da série Z. Um NEF guarda todos os dados que o sensor captou, geralmente com 12 ou 14 bits por canal, junto com as configurações da foto. Essa flexibilidade é valiosa na edição, mas os NEFs são pesados e a maioria dos celulares, sites e aplicativos de escritório não os abre.',
      'Converter NEF em JPG gera uma cópia leve e universal para compartilhar, enviar ou mandar para alguém que não tem um editor RAW. Nosso servidor revela o arquivo com a LibRaw, usando o balanço de branco registrado pela câmera, e salva um JPG sRGB padrão.',
      'Como os navegadores não leem NEF, pedimos sua autorização antes do envio; os arquivos são excluídos em até uma hora. Guarde os NEFs originais: eles continuam sendo a melhor base para qualquer edição séria em programas como Nikon NX Studio, Lightroom ou darktable.',
    ],
    faq: [
      {
        q: 'Como abrir um arquivo NEF sem o software da Nikon?',
        a: 'Converta em JPG aqui ou use um editor RAW como darktable, RawTherapee ou Lightroom.',
      },
      {
        q: 'Converter NEF em JPG perde qualidade?',
        a: 'O JPG tem menos dados que o NEF, então guarde o original para editar. Para ver e compartilhar, o JPG fica ótimo.',
      },
      {
        q: 'NEFs das câmeras Z são suportados?',
        a: 'Sim, desde que a LibRaw suporte o modelo, o que inclui as câmeras Nikon atuais.',
      },
      {
        q: 'Meus arquivos NEF ficam no servidor de vocês?',
        a: 'Não. Eles são convertidos na hora e excluídos em até uma hora; você também pode excluí-los imediatamente.',
      },
    ],
    updated: UPDATED,
  },
  'cr2-to-jpg': {
    title: 'Converter CR2 em JPG — RAW Canon grátis',
    description:
      'Converta fotos RAW CR2 da Canon em JPG de graça, no nosso servidor seguro com LibRaw. Arquivos excluídos em até 1 hora, sem cadastro.',
    answer:
      'Para converter CR2 em JPG, solte seus arquivos RAW da Canon no ImgAlchemy, autorize o uso do nosso servidor seguro e baixe os JPGs. É grátis e nada fica guardado por mais de uma hora.',
    explainer: [
      'O CR2 é o formato RAW que a Canon usou por mais de uma década, mais ou menos de 2004 a 2018, em câmeras EOS como as 5D, 6D, 7D e a linha Rebel. As Canon mais novas salvam em CR3. Como todo RAW, um CR2 guarda os dados do sensor sem processamento: muita margem para edição, mas um arquivo que a maioria dos aplicativos do dia a dia não abre.',
      'Converter CR2 em JPG gera uma foto pronta para compartilhar com o balanço de branco que a sua câmera registrou. A revelação é feita pela LibRaw no nosso servidor seguro, porque nenhum navegador decodifica CR2. O resultado é um JPG sRGB padrão, na qualidade que você escolher.',
      'Se você tem muitos CR2, solte todos de uma vez: eles são processados um após o outro e você pode baixar tudo em um ZIP. O uso gratuito inclui 20 conversões na nuvem por dia e arquivos de até 50 MB. Arquivos CR3 funcionam do mesmo jeito.',
      'É prático para revisitar acervos antigos no HD: os JPGs abrem em qualquer aparelho e podem ser compartilhados, enquanto os CR2 ficam guardados como originais para uma edição futura.',
    ],
    faq: [
      {
        q: 'Qual é a diferença entre CR2 e CR3?',
        a: 'O CR3 é o formato RAW mais novo da Canon, usado desde 2018, com arquivos menores. Os dois são convertidos em JPG aqui.',
      },
      {
        q: 'Posso converter CR2 em JPG no celular?',
        a: 'Sim. O celular envia o arquivo para o nosso servidor, que faz a revelação e devolve o JPG.',
      },
      {
        q: 'Por que o JPG parece mais apagado que na câmera?',
        a: 'As câmeras aplicam estilos de imagem aos próprios JPGs. Nossa revelação é neutra e usa o balanço de branco da câmera.',
      },
      {
        q: 'Por quanto tempo os arquivos CR2 ficam guardados?',
        a: 'Eles são excluídos em até uma hora, e você pode excluí-los logo depois de baixar.',
      },
    ],
    updated: UPDATED,
  },
  'dng-to-jpg': {
    title: 'Converter DNG em JPG — grátis e privado',
    description:
      'Converta fotos RAW DNG de celulares e câmeras em JPG de graça. Processadas no nosso servidor seguro e excluídas em até uma hora.',
    answer:
      'Para converter DNG em JPG, solte os arquivos DNG no ImgAlchemy, autorize o uso do nosso servidor seguro e baixe os JPGs. É grátis e os arquivos são excluídos em até uma hora.',
    explainer: [
      'O DNG, ou Digital Negative, é um formato RAW aberto publicado pela Adobe em 2004. Algumas câmeras, como modelos da Leica e da Pentax, salvam direto em DNG, os celulares o usam nos modos pro ou RAW, incluindo o Apple ProRAW no iPhone, e fotógrafos convertem outros RAW em DNG para arquivar.',
      'Tecnicamente, o DNG é baseado em TIFF, mas a imagem dentro dele são dados brutos do sensor que precisam ser revelados. É por isso que navegadores e a maioria dos aplicativos não o exibem, e é por isso que o revelamos no nosso servidor seguro com a LibRaw, usando o balanço de branco da câmera, antes de salvar um JPG padrão.',
      'DNGs de celular podem ser grandes, muitas vezes de 20 a 40 MB; nosso limite gratuito na nuvem é de 50 MB por arquivo e 20 conversões por dia. Sempre pedimos autorização antes do envio, e os arquivos são excluídos em até uma hora. Guarde o DNG se pretende editar a foto mais tarde.',
      'O resultado é um JPG sRGB padrão, pronto para qualquer celular, site ou serviço de impressão.',
    ],
    faq: [
      {
        q: 'Como abrir um arquivo DNG?',
        a: 'Converta em JPG aqui ou use um editor RAW como Lightroom, darktable ou o app Fotos dos Macs mais recentes.',
      },
      {
        q: 'Posso converter DNG ProRAW do iPhone em JPG?',
        a: 'Sim. Solte o DNG aqui: ele é revelado no nosso servidor seguro e volta como JPG.',
      },
      {
        q: 'Por que meu arquivo DNG é tão grande?',
        a: 'Ele guarda dados brutos do sensor com alta profundidade de bits, às vezes com dados extras de processamento, então é bem maior que um JPG.',
      },
      {
        q: 'Converter DNG em JPG é seguro?',
        a: 'Os arquivos só são enviados com a sua autorização, convertidos na hora e excluídos em até uma hora. A localização é removida por padrão.',
      },
    ],
    updated: UPDATED,
  },
  'psd-to-png': {
    title: 'Converter PSD em PNG — grátis e privado',
    description:
      'Transforme arquivos PSD do Photoshop em imagens PNG sem ter o Photoshop. Grátis, no nosso servidor seguro, arquivos excluídos em até uma hora.',
    answer:
      'Para converter PSD em PNG, solte os arquivos PSD no ImgAlchemy, autorize o uso do nosso servidor seguro e baixe os PNGs. É grátis e os arquivos são excluídos em até uma hora.',
    explainer: [
      'O PSD é o formato de trabalho do Adobe Photoshop. Ele guarda camadas, máscaras, camadas de ajuste e textos separadamente, o que o torna editável, e é por isso que não dá para abrir um PSD no navegador nem na maioria dos visualizadores de imagem.',
      'Felizmente, o Photoshop salva dentro de cada PSD uma imagem composta e achatada quando a opção “Maximizar compatibilidade” está ativa, o que é o padrão. O ImgAlchemy lê essa imagem composta com o ImageMagick no nosso servidor seguro e a salva como PNG, mantendo a transparência. Você recebe exatamente a aparência do documento na última vez em que foi salvo.',
      'As camadas não são exportadas separadamente e, se um PSD foi salvo sem a opção de compatibilidade, a imagem composta pode faltar; salvar de novo com a opção ativada resolve. Como o PSD precisa de um servidor, pedimos autorização antes do envio; os arquivos são excluídos em até uma hora, com 20 conversões grátis na nuvem por dia e até 50 MB por arquivo.',
      'Assim fica fácil mostrar um layout para um cliente ou colega que não usa Photoshop.',
    ],
    faq: [
      {
        q: 'Como abrir um arquivo PSD sem o Photoshop?',
        a: 'Converta em PNG aqui para ver e compartilhar a imagem. Para editar as camadas, use um editor como Photopea, GIMP ou Affinity Photo.',
      },
      {
        q: 'Converter PSD em PNG mantém a transparência?',
        a: 'Sim. As áreas transparentes do documento continuam transparentes no PNG.',
      },
      {
        q: 'Posso exportar cada camada como PNG?',
        a: 'Aqui não: exportamos a imagem achatada. Use um editor para exportar as camadas uma a uma.',
      },
      {
        q: 'Por que meu PSD convertido ficou diferente?',
        a: 'A imagem composta é gravada quando o arquivo é salvo. Se o PSD foi salvo sem “Maximizar compatibilidade”, salve de novo com essa opção.',
      },
    ],
    updated: UPDATED,
  },
  'pdf-to-jpg': {
    title: 'PDF para JPG',
    description:
      'Converta páginas do PDF em imagens JPG no navegador. Escolha a resolução e a cor de fundo.',
    answer:
      'Converta páginas do PDF em imagens JPG no navegador. Escolha a resolução e a cor de fundo.',
    explainer: [
      'JPG economiza espaço em páginas com fotografias. Deixe o campo vazio para converter o PDF inteiro em JPG ou digite 1-3,5 para obter as três primeiras páginas e a quinta. O nome de cada imagem JPG inclui o número da página original para facilitar a busca mesmo quando você deixa um capítulo de fora.',
      'Comece com 150 DPI para ler o arquivo JPG na tela. Escolha 72 DPI para miniaturas ou 300 DPI para imprimir detalhes finos. Ao dobrar a resolução, a quantidade de pixels por página aumenta quatro vezes. Teste uma página antes de converter um relatório longo em JPG.',
      'Baixe cada arquivo JPG separadamente ou salve o ZIP quando a conversão terminar. Abra uma página no tamanho real para conferir a cor do fundo e as letras pequenas antes de compartilhar o restante das imagens JPG. O navegador cria as imagens JPG localmente. Desbloqueie os documentos protegidos primeiro.',
    ],
    faq: [
      {
        q: 'Quais páginas serão convertidas em JPG?',
        a: 'Deixe o campo vazio para converter o PDF inteiro em JPG ou digite 1-3,5 para obter as três primeiras páginas e a quinta.',
      },
      {
        q: 'Qual resolução usar para JPG?',
        a: 'Comece com 150 DPI para ler o arquivo JPG na tela.',
      },
      {
        q: 'Como baixar várias imagens JPG?',
        a: 'Baixe cada arquivo JPG separadamente ou salve o ZIP quando a conversão terminar.',
      },
      {
        q: 'Preciso enviar o PDF para criar um JPG?',
        a: 'O navegador cria as imagens JPG localmente.',
      },
    ],
    updated: '2026-12-18',
  },
  'pdf-to-png': {
    title: 'PDF para PNG',
    description:
      'Converta páginas do PDF em imagens PNG no navegador. Escolha a resolução e a cor de fundo.',
    answer:
      'Converta páginas do PDF em imagens PNG no navegador. Escolha a resolução e a cor de fundo.',
    explainer: [
      'PNG preserva os contornos das letras e dos desenhos. Deixe o campo vazio para converter o PDF inteiro em PNG ou digite 1-3,5 para obter as três primeiras páginas e a quinta. O nome de cada imagem PNG inclui o número da página original para facilitar a busca mesmo quando você deixa um capítulo de fora.',
      'Comece com 150 DPI para ler o arquivo PNG na tela. Escolha 72 DPI para miniaturas ou 300 DPI para imprimir detalhes finos. Ao dobrar a resolução, a quantidade de pixels por página aumenta quatro vezes. Teste uma página antes de converter um relatório longo em PNG.',
      'Baixe cada arquivo PNG separadamente ou salve o ZIP quando a conversão terminar. Abra uma página no tamanho real para conferir a cor do fundo e as letras pequenas antes de compartilhar o restante das imagens PNG. O navegador cria as imagens PNG localmente. Desbloqueie os documentos protegidos primeiro.',
    ],
    faq: [
      {
        q: 'Quais páginas serão convertidas em PNG?',
        a: 'Deixe o campo vazio para converter o PDF inteiro em PNG ou digite 1-3,5 para obter as três primeiras páginas e a quinta.',
      },
      {
        q: 'Qual resolução usar para PNG?',
        a: 'Comece com 150 DPI para ler o arquivo PNG na tela.',
      },
      {
        q: 'Como baixar várias imagens PNG?',
        a: 'Baixe cada arquivo PNG separadamente ou salve o ZIP quando a conversão terminar.',
      },
      {
        q: 'Preciso enviar o PDF para criar um PNG?',
        a: 'O navegador cria as imagens PNG localmente.',
      },
    ],
    updated: '2026-12-18',
  },
  'jxl-to-jpg': {
    title: 'Converter JPEG XL em JPG — grátis e privado',
    description:
      'Converta imagens JPEG XL (.jxl) em JPG no navegador para abrir em qualquer lugar. Grátis, sem upload, com download em ZIP.',
    answer:
      'Para converter JXL em JPG, solte os arquivos .jxl no ImgAlchemy e baixe os JPGs. É grátis e a decodificação acontece no seu navegador.',
    explainer: [
      'O JPEG XL é um formato de imagem moderno padronizado em 2022. Ele comprime de forma muito eficiente, suporta gamas de cor amplas, alta profundidade de bits e transparência, e consegue até recomprimir arquivos JPEG existentes sem perdas, deixando-os cerca de 20 % menores. O Safari 17 o exibe, e algumas câmeras e editores já salvam nesse formato.',
      'Em outros lugares o suporte ainda é pequeno: Chrome e Edge não exibem JPEG XL, e muitos aplicativos e formulários de upload recusam arquivos .jxl. Converter em JPG gera um arquivo que qualquer pessoa consegue abrir.',
      'Nosso conversor usa o decodificador do seu navegador quando ele existe; caso contrário, baixa uma única vez um decodificador de JPEG XL na primeira vez que você converte um arquivo .jxl. Ele é maior que nossos outros codecs, então a primeira conversão pode demorar um pouco em uma conexão lenta, mas a conversão em si acontece no seu dispositivo. As áreas transparentes são preenchidas de branco, ou com a cor escolhida em Configurações.',
      'Depois de convertido, o JPG pode ser compartilhado, impresso ou enviado para qualquer lugar, e você fica com o original em JPEG XL.',
    ],
    faq: [
      {
        q: 'O que é um arquivo JXL?',
        a: 'Uma imagem JPEG XL, um formato moderno que comprime melhor que o JPEG e suporta HDR e transparência.',
      },
      {
        q: 'Por que o Chrome não abre imagens JXL?',
        a: 'O Chrome removeu o suporte experimental ao JPEG XL. O Safari exibe o formato; nos outros navegadores, converta em JPG.',
      },
      {
        q: 'Converter JXL em JPG perde qualidade?',
        a: 'O JPG é uma cópia com perdas, mas na qualidade padrão a diferença não aparece na tela.',
      },
      {
        q: 'O arquivo JXL é enviado para um servidor?',
        a: 'Não, o JPEG XL é decodificado e o JPG é gravado no seu navegador.',
      },
    ],
    updated: UPDATED,
  },
  'jpg-to-jxl': {
    title: 'Converter JPG em JPEG XL — grátis',
    description:
      'Converta fotos JPG em JPEG XL para ter arquivos modernos e menores. Grátis, codificado no nosso servidor seguro e excluído em até 1 hora.',
    answer:
      'Para converter JPG em JPEG XL, solte suas fotos no ImgAlchemy, autorize o uso do nosso servidor seguro e baixe os arquivos .jxl. É grátis e os arquivos são excluídos em até uma hora.',
    explainer: [
      'O JPEG XL foi pensado como sucessor de longo prazo do JPEG. Ele gera arquivos menores na mesma qualidade, preserva mais detalhes nas luzes e sombras e suporta HDR, gamas de cor amplas e transparência. Fotógrafos e arquivistas gostam dele porque é eficiente e livre de royalties.',
      'Codificar JPEG XL exige poder de processamento e um codificador grande, então o ImgAlchemy faz isso no nosso servidor seguro em vez de obrigar o seu navegador a baixá-lo. Pedimos autorização antes do envio, codificamos a foto com a qualidade e o esforço definidos em Configurações e excluímos os arquivos em até uma hora.',
      'Antes de publicar imagens JPEG XL, veja onde elas serão exibidas: o Safari mostra, Chrome e Edge por enquanto não, então os sites ainda precisam de uma alternativa em JPG, WebP ou AVIF. Para o desempenho web de hoje, converter JPG em AVIF ou em WebP é mais seguro; o JPEG XL brilha em acervos e fluxos de trabalho que o suportam.',
      'Seus JPGs originais continuam intactos no seu dispositivo; só cópias vão para o servidor.',
    ],
    faq: [
      {
        q: 'JPEG XL é melhor que JPG?',
        a: 'Sim em compressão e recursos: arquivos menores, HDR e transparência. O JPG ainda ganha em compatibilidade.',
      },
      {
        q: 'Quais navegadores suportam JPEG XL?',
        a: 'O Safari 17 e versões posteriores. Chrome e Edge não o exibem no momento.',
      },
      {
        q: 'Por que a conversão de JPG em JXL é feita em um servidor?',
        a: 'O codificador de JPEG XL é pesado demais para ser baixado em cada navegador, então o rodamos no nosso servidor seguro e excluímos os arquivos em até uma hora.',
      },
      {
        q: 'Devo converter meu acervo de fotos em JPEG XL?',
        a: 'Pode economizar espaço, mas guarde os JPGs originais até que os programas que você usa leiam JPEG XL.',
      },
    ],
    updated: UPDATED,
  },
  'svg-to-jpg': {
    title: 'Converter SVG em JPG — grátis e privado',
    description:
      'Transforme logos e desenhos SVG em imagens JPG no navegador, com fundo branco ou da cor que você quiser. Grátis, sem cadastro e sem upload.',
    answer:
      'Para converter SVG em JPG, solte os arquivos SVG no ImgAlchemy e baixe os JPGs. As áreas transparentes ganham fundo branco, e nada sai do seu navegador.',
    explainer: [
      'O SVG é um formato vetorial: ele descreve formas, linhas e texto em vez de pixels, então um logo ou um gráfico fica nítido em qualquer tamanho. Mesmo assim, muitos lugares não aceitam SVG. Formulários online, marketplaces, gráficas, documentos de escritório e apps de mensagem costumam aceitar só imagens comuns, e o JPG é a que todos aceitam.',
      'Converter SVG em JPG desenha a imagem em pixels no tamanho indicado no arquivo, ou com 1024 pixels de largura quando o SVG não informa nenhum. O JPG não tem transparência, então as áreas transparentes são preenchidas com uma cor de fundo: branco por padrão ou a cor que você escolher em Configurações. Se precisar manter a transparência, converta o SVG em PNG.',
      'O arquivo é desenhado como faria uma tag de imagem: os scripts do SVG nunca rodam e nada é baixado da internet. Um texto com uma fonte web carregada de fora aparece com uma fonte do sistema; converter o texto em contornos no seu programa de design antes de exportar evita a surpresa.',
      'Um caso típico: o logo de uma empresa entregue em SVG que precisa entrar numa apresentação, num orçamento ou numa assinatura de e-mail que só aceita JPG.',
    ],
    faq: [
      {
        q: 'Por que meu SVG fica com fundo branco em JPG?',
        a: 'O JPG não guarda transparência, então as áreas vazias precisam de uma cor. O padrão é branco; escolha outra cor de fundo em Configurações ou converta para PNG para manter a transparência.',
      },
      {
        q: 'Qual será a resolução do JPG?',
        a: 'A largura e a altura escritas no SVG. Quando o arquivo não declara nenhuma, ele é desenhado com 1024 pixels de largura, mantendo as proporções.',
      },
      {
        q: 'JPG ou PNG: qual é melhor para um logo SVG?',
        a: 'O PNG mantém as cores chapadas nítidas e aceita transparência, então costuma ser melhor para logos. Escolha JPG quando o site onde você vai enviar só aceita JPG, e aumente a qualidade para reduzir defeitos nas bordas.',
      },
      {
        q: 'Posso converter vários ícones SVG em JPG de uma vez?',
        a: 'Sim. Solte todos, ou uma pasta inteira, e baixe os JPGs um por um ou juntos num ZIP.',
      },
    ],
    updated: '2026-12-05',
  },
  'gif-to-png': {
    title: 'Converter GIF em PNG — grátis e privado',
    description:
      'Converta imagens GIF em PNG sem perdas no navegador, mantendo a transparência. Grátis, sem cadastro, sem upload e com ZIP para lotes.',
    answer:
      'Para converter GIF em PNG, solte os arquivos GIF no ImgAlchemy e baixe os PNGs. A conversão é sem perdas e roda no seu dispositivo.',
    explainer: [
      'GIF e PNG são formatos sem perdas, mas o PNG foi criado nos anos 1990 justamente para substituir o GIF. Ele não tem o limite de 256 cores, aceita bordas suaves e semitransparentes, e editores de imagem, pacotes de escritório e ferramentas de design lidam muito melhor com ele.',
      'Converter um GIF em PNG mantém cada pixel exatamente igual: nenhuma qualidade é perdida e as áreas transparentes continuam transparentes. É o caminho certo para editar um gráfico GIF antigo, colocá-lo num documento ou reaproveitá-lo como figurinha ou sobreposição. O PNG muitas vezes fica até um pouco menor, porque sua compressão é mais eficiente.',
      'Um GIF animado vira um PNG animado, também chamado de APNG: mesmos quadros, mesmo ritmo, e todos os navegadores reproduzem. Aplicativos que não conhecem o APNG mostram o primeiro quadro como uma imagem comum. Para tirar de propósito uma imagem fixa de uma animação, converta o GIF em JPG: só o primeiro quadro é usado.',
      'Botões de sites antigos, cliparts e diagramas salvos em GIF são os candidatos típicos: em PNG, eles abrem em qualquer lugar e podem ser editados sem perder nada.',
    ],
    faq: [
      {
        q: 'Converter GIF em PNG é sem perdas?',
        a: 'Sim. Os dois formatos são sem perdas, então cada pixel do quadro é mantido exatamente.',
      },
      {
        q: 'O que acontece com um GIF animado convertido em PNG?',
        a: 'Ele continua animado: o resultado é um APNG com todos os quadros. Aplicativos sem suporte a APNG mostram só o primeiro.',
      },
      {
        q: 'O PNG mantém o fundo transparente do meu GIF?',
        a: 'Sim. Os pixels transparentes continuam transparentes, e o PNG poderia até guardar bordas semitransparentes mais suaves.',
      },
      {
        q: 'Por que o PNG é melhor que o GIF para editar?',
        a: 'O PNG não tem limite de 256 cores e todo editor o aceita, então você pode retocar, mudar cores e salvar de novo sem perder qualidade.',
      },
    ],
    updated: '2026-12-18',
  },
  'ico-to-png': {
    title: 'Converter ICO em PNG — grátis e privado',
    description:
      'Extraia uma imagem PNG de um ícone ICO ou de um favicon no navegador, mantendo a transparência. Grátis, sem cadastro e sem upload.',
    answer:
      'Para converter ICO em PNG, solte os arquivos ICO no ImgAlchemy e baixe os PNGs. A transparência é mantida e a conversão roda no seu dispositivo.',
    explainer: [
      'O ICO é o formato de ícones do Windows e do clássico arquivo favicon.ico dos sites. Um arquivo ICO costuma guardar o mesmo ícone em vários tamanhos, de 16 a 256 pixels, para que cada lugar onde ele aparece escolha a versão mais nítida. Fora do mundo dos ícones, porém, o formato tem pouco suporte: editores de imagem, programas de apresentação e ferramentas de design muitas vezes o recusam.',
      'Converter ICO em PNG transforma o ícone numa imagem comum que abre em qualquer lugar, com o fundo transparente intacto. Você recebe um dos tamanhos guardados no arquivo, geralmente o maior, o que dá a melhor qualidade se você redimensionar depois. O PNG é sem perdas, então o resultado fica idêntico ao ícone.',
      'É útil para recuperar o logo de um site a partir do favicon, colocar o ícone de um aplicativo numa documentação ou apresentação, ou editar um ícone e depois montar um novo ICO a partir do PNG editado com o conversor de PNG em ICO.',
      'Uma pasta inteira de ícones é convertida de uma vez e baixada em ZIP, o que ajuda quando você leva um conjunto antigo de ícones para uma ferramenta de design moderna.',
    ],
    faq: [
      {
        q: 'Que tamanho eu recebo ao converter um arquivo ICO?',
        a: 'Um dos tamanhos guardados no ícone, geralmente o maior. O cartão do arquivo mostra a largura e a altura do resultado.',
      },
      {
        q: 'Dá para pegar o favicon de um site em PNG?',
        a: 'Sim. Salve o arquivo favicon.ico do site, solte aqui e você recebe um PNG com o fundo transparente.',
      },
      {
        q: 'ICO para PNG mantém a transparência?',
        a: 'Sim. As áreas transparentes do ícone continuam transparentes no PNG.',
      },
      {
        q: 'Como transformo o PNG de volta em ícone?',
        a: 'Use o conversor de PNG em ICO: ele cria um arquivo ICO com vários tamanhos a partir do seu PNG.',
      },
    ],
    updated: '2026-12-05',
  },
  'webp-to-avif': {
    title: 'Converter WebP em AVIF — grátis e privado',
    description:
      'Converta imagens WebP em AVIF, o formato de nova geração mais leve, no navegador. Grátis, sem cadastro e sem upload.',
    answer:
      'Para converter WebP em AVIF, solte as imagens WebP no ImgAlchemy e baixe os arquivos AVIF. É grátis, e a codificação roda no seu dispositivo.',
    explainer: [
      'WebP e AVIF são formatos modernos da web, mas o AVIF é o mais novo. Baseado no codec de vídeo AV1, ele costuma gerar arquivos de 20 a 30 % menores que o WebP com a mesma qualidade visual, com degradês mais suaves e menos blocos em céus e sombras. Todos os navegadores atuais o exibem.',
      'Passar de WebP para AVIF faz sentido em sites que querem as imagens mais leves possíveis: fotos de produtos, banners e ilustrações de blog carregam mais rápido, o que ajuda nas Core Web Vitals. Lembre que cada conversão com perdas adiciona um pouco de perda; se você ainda tem o JPG ou PNG original, converter a partir dele dá um resultado um pouco melhor.',
      'Codificar AVIF é mais pesado que WebP: imagens grandes levam alguns segundos cada no navegador. A configuração Esforço equilibra velocidade e tamanho, e o padrão é um bom meio-termo. A transparência é mantida.',
      'Se um AVIF ficar maior que o WebP, o que pode acontecer com imagens já muito comprimidas, o cartão do arquivo avisa, e você pode simplesmente ficar com o WebP.',
    ],
    faq: [
      {
        q: 'O AVIF é menor que o WebP?',
        a: 'Geralmente, cerca de 20 a 30 % menor com a mesma qualidade visual, principalmente em fotos. WebPs muito pequenos ou já muito comprimidos às vezes não ganham nada.',
      },
      {
        q: 'Por que WebP para AVIF demora mais que outras conversões?',
        a: 'A compressão AVIF é mais complexa. Uma foto grande pode levar alguns segundos; diminua o Esforço em Configurações para ir mais rápido.',
      },
      {
        q: 'Todos os navegadores exibem imagens AVIF?',
        a: 'As versões atuais do Chrome, Edge, Firefox e Safari, sim. Navegadores muito antigos não, por isso alguns sites mantêm um WebP ou JPG de reserva.',
      },
      {
        q: 'O AVIF mantém a transparência de um WebP?',
        a: 'Sim. O AVIF aceita transparência completa, incluindo bordas semitransparentes.',
      },
    ],
    updated: '2026-12-05',
  },
  'tiff-to-png': {
    title: 'Converter TIFF em PNG — grátis e privado',
    description:
      'Converta digitalizações e gráficos TIFF em PNG sem perdas no navegador. Grátis, sem cadastro, sem upload, aviso de várias páginas e ZIP.',
    answer:
      'Para converter TIFF em PNG, solte os arquivos TIFF no ImgAlchemy e baixe os PNGs. É sem perdas, grátis e roda no seu dispositivo.',
    explainer: [
      'O TIFF é o formato de scanners, faxes, gráficas e imagem profissional. Ele é confiável e sem perdas, mas os navegadores não o exibem, a maioria dos sites o recusa e muitos apps de celular não o abrem.',
      'O PNG mantém a qualidade sem perdas do TIFF e abre em qualquer lugar. Por isso é a escolha certa para documentos digitalizados com texto, diagramas, plantas, capturas de tela e tudo o que tem bordas nítidas, onde os defeitos do JPG apareceriam. Uma eventual transparência do TIFF também é mantida.',
      'Um PNG costuma ser menor que um TIFF sem compressão, mas maior que um JPG. Para fotos que você só quer compartilhar, TIFF em JPG gera arquivos mais leves; para documentos e gráficos que você vai editar de novo, o PNG é o destino melhor.',
      'O ImgAlchemy converte a primeira página de um arquivo TIFF. Quando um TIFF tem várias páginas, como uma digitalização de várias páginas ou um fax, o cartão do arquivo avisa.',
      'Um caso comum é um escritório que digitalizou o arquivo de papel em TIFF anos atrás: em PNG, as páginas abrem em qualquer computador ou celular, vão anexadas num e-mail ou aparecem numa intranet, com o texto ainda perfeitamente legível.',
    ],
    faq: [
      {
        q: 'TIFF para PNG é sem perdas?',
        a: 'Sim. O PNG guarda cada pixel sem perda, então a imagem fica idêntica ao TIFF.',
      },
      {
        q: 'Devo converter minhas digitalizações em PNG ou JPG?',
        a: 'Em PNG para texto, desenhos e documentos que você vai editar; em JPG para fotos que você só quer compartilhar, porque os arquivos ficam bem mais leves.',
      },
      {
        q: 'E os arquivos TIFF com várias páginas?',
        a: 'A primeira página é convertida, e o cartão do arquivo avisa quando o TIFF tem mais páginas.',
      },
      {
        q: 'Por que meu PNG ficou menor que o TIFF?',
        a: 'Muitos TIFFs são salvos sem compressão, enquanto o PNG sempre comprime sem perdas. A imagem é idêntica; só muda a forma de guardá-la.',
      },
    ],
    updated: '2026-12-05',
  },
  'bmp-to-png': {
    title: 'Converter BMP em PNG — grátis e privado',
    description:
      'Converta imagens BMP pesadas em PNG sem perdas no navegador. Grátis, ilimitado, sem upload e com download em ZIP.',
    answer:
      'Para converter BMP em PNG, solte os arquivos BMP no ImgAlchemy e baixe os PNGs. Nada se perde, e a conversão roda no seu dispositivo.',
    explainer: [
      'O BMP é o antigo formato bitmap do Windows. Ele costuma guardar cada pixel como está, sem compressão, por isso os arquivos são enormes para o que mostram. Capturas de sistemas antigos, desenhos do Paint e imagens exportadas por programas industriais ou científicos muitas vezes estão em BMP.',
      'O PNG guarda exatamente os mesmos pixels com compressão sem perdas. A imagem é idêntica, mas o arquivo costuma ser várias vezes menor e abre em qualquer celular, navegador ou site. Para capturas de tela, diagramas, pixel art e tudo o que tem texto, o PNG é melhor que o JPG porque as bordas ficam perfeitamente nítidas.',
      'Se um BMP tem canal alfa, a transparência é mantida no PNG. Você também pode converter centenas de arquivos de uma vez: solte uma pasta inteira e baixe tudo num ZIP.',
      'Um caso típico é um arquivo de capturas antigas ou formulários digitalizados em BMP: em PNG, ele ocupa uma fração do espaço em disco e pode ser compartilhado sem nenhum programa especial.',
    ],
    faq: [
      {
        q: 'Converter BMP em PNG perde qualidade?',
        a: 'Não. O PNG é sem perdas: cada pixel do BMP é mantido exatamente.',
      },
      {
        q: 'Quanto um PNG é menor que um BMP?',
        a: 'Depende da imagem, mas capturas e desenhos costumam ficar de cinco a dez vezes menores; fotos, um pouco menos.',
      },
      {
        q: 'PNG ou JPG para arquivos BMP?',
        a: 'PNG para capturas, desenhos e textos que precisam continuar nítidos; JPG para fotos, onde ele gera arquivos bem mais leves.',
      },
      {
        q: 'Posso converter uma pasta de BMP em PNG?',
        a: 'Sim. Escolha uma pasta ou solte-a na página: todas as imagens são convertidas e podem ser baixadas num ZIP.',
      },
    ],
    updated: '2026-12-05',
  },
  'jpg-to-ico': {
    title: 'Converter JPG em ICO — favicons grátis',
    description:
      'Transforme um logo ou foto JPG num ícone ICO ou favicon com vários tamanhos no navegador: de 16 a 256 px num só arquivo. Grátis.',
    answer:
      'Para converter JPG em ICO, solte um JPG no ImgAlchemy e baixe o arquivo ICO, que contém os tamanhos de 16, 32, 48 e 256 pixels. É grátis e roda no seu navegador.',
    explainer: [
      'Um arquivo ICO é o que o Windows usa para ícones de aplicativos e atalhos, e o que os navegadores procuram como favicon.ico na raiz de um site. Um ICO guarda a mesma imagem em vários tamanhos, então tanto a aba do navegador de 16 pixels quanto o atalho de 256 pixels na área de trabalho recebem uma versão nítida.',
      'O ImgAlchemy monta esse arquivo a partir do seu JPG. Cada tamanho é encaixado num quadrado, com faixas transparentes quando a imagem não é quadrada, e guardado como PNG dentro do ICO, algo que todos os sistemas atuais leem. Por padrão você recebe 16, 32, 48 e 256 pixels, e pode escolher outros tamanhos em Configurações.',
      'O JPG não tem transparência, então o fundo da sua imagem continua visível no ícone. Para um favicon limpo, comece com uma imagem simples e quadrada, com uma forma marcante e poucos detalhes: em 16 pixels, textos finos e elementos pequenos somem. Se o seu logo existe em PNG com fundo transparente, o conversor de PNG em ICO dá um resultado mais bonito.',
      'Usos típicos: o favicon de um site pequeno ou de um blog, o ícone de um atalho na área de trabalho ou um ícone de pasta personalizado no Windows.',
    ],
    faq: [
      {
        q: 'Posso criar um favicon a partir de uma foto JPG?',
        a: 'Sim. Solte a foto aqui e você recebe um favicon.ico com vários tamanhos. Recorte a foto em quadrado antes para um resultado melhor.',
      },
      {
        q: 'Meu ícone feito de um JPG terá fundo transparente?',
        a: 'Não. O JPG não tem transparência, então o fundo da imagem fica no ícone. Comece de um PNG com fundo transparente se precisar.',
      },
      {
        q: 'Quais tamanhos de ícone o ICO contém?',
        a: 'Por padrão 16, 32, 48 e 256 pixels, para abas, atalhos e telas de alta resolução. Você pode mudar a lista em Configurações.',
      },
      {
        q: 'Como coloco o favicon.ico no meu site?',
        a: 'Coloque o arquivo na raiz do site para que ele fique disponível em /favicon.ico, ou aponte para ele no cabeçalho da página com uma tag link rel="icon".',
      },
    ],
    updated: '2026-12-05',
  },
  'jpg-to-pdf': {
    title: 'Converter JPG para PDF — Grátis, sem upload',
    description:
      'Transforme fotos JPG em PDF no navegador, um arquivo por foto ou tudo em um documento. A4, Carta ou tamanho da imagem. Grátis, sem upload.',
    answer:
      'Para converter JPG em PDF, solte suas fotos no ImgAlchemy com PDF selecionado e baixe cada PDF, ou todos juntos em um único documento. É grátis e os arquivos nunca saem do seu dispositivo.',
    explainer: [
      'O PDF é o formato que formulários, repartições e portais online pedem: um RG escaneado, um comprovante para reembolso de despesas, páginas assinadas para um processo ou várias fotos que precisam ir em um único anexo. Um JPG já é uma imagem, mas o PDF fixa o tamanho da página, imprime igual em qualquer lugar e abre em qualquer leitor de PDF, do celular à impressora.',
      'O ImgAlchemy coloca cada foto em uma página e a guarda como JPEG de alta qualidade dentro do PDF, então o documento fica com um tamanho parecido com o do original. Escolha a página nas configurações: o tamanho da própria imagem, A4 ou Carta (EUA), com margem de até 50 mm. Em A4 e Carta, uma foto na horizontal ganha uma página na horizontal, e cada imagem é centralizada sem ser ampliada.',
      'Com duas fotos ou mais, a lista oferece “Baixar em um único PDF”: as páginas seguem a ordem da lista, então adicione os arquivos na ordem que você quer. Tudo acontece no seu navegador, o que faz diferença com documentos de identidade e notas fiscais, e o PDF não leva autor, data nem dados da câmera.',
    ],
    faq: [
      {
        q: 'Como juntar vários JPGs em um único PDF?',
        a: 'Solte todas as fotos de uma vez com PDF selecionado e clique em “Baixar em um único PDF”. As páginas seguem a ordem da lista.',
      },
      {
        q: 'Posso escolher páginas A4 ou Carta?',
        a: 'Sim. Nas configurações, escolha A4 ou Carta em vez do tamanho da imagem e adicione uma margem se o documento for impresso.',
      },
      {
        q: 'O PDF vai ficar maior que meu JPG?',
        a: 'Normalmente fica quase do mesmo tamanho, porque cada foto é guardada dentro como JPEG de alta qualidade. Um JPG muito comprimido pode gerar um PDF um pouco maior.',
      },
      {
        q: 'É seguro transformar documentos de identidade em PDF aqui?',
        a: 'Sim. A conversão acontece no seu navegador e nada é enviado, então digitalizações de passaporte, holerite ou nota fiscal ficam no seu dispositivo.',
      },
    ],
    updated: '2026-12-05',
  },
  'png-to-pdf': {
    title: 'Converter PNG para PDF — Grátis e privado',
    description:
      'Converta capturas de tela e gráficos PNG em PDF no navegador, separados ou em um só. A transparência fica branca. Grátis, sem cadastro.',
    answer:
      'Para converter PNG em PDF, solte os arquivos PNG no ImgAlchemy, escolha PDF e baixe os documentos, separados ou em um único PDF. É grátis e tudo acontece no seu navegador.',
    explainer: [
      'O PNG é o formato comum de capturas de tela, diagramas, páginas salvas por apps de digitalização e gráficos exportados de programas de design. Transformá-los em PDF faz sentido quando você precisa enviar um documento, não uma imagem: um recibo, um slide de reunião, um gráfico para um relatório ou várias capturas que devem ser lidas em uma ordem definida.',
      'No PDF, cada PNG ganha uma página própria. As áreas transparentes são impressas em branco, porque a página de um documento é branca, e o texto e as linhas de uma captura continuam nítidos, já que a imagem mantém a resolução total com compressão de alta qualidade. A página pode ter o tamanho da imagem, A4 ou Carta (EUA), com margem opcional, e uma captura muito larga ganha uma página na horizontal.',
      'Quando a lista tem vários PNGs, “Baixar em um único PDF” junta tudo em um só documento, na ordem da lista, pronto para anexar a um e-mail ou enviar a um portal que aceita apenas um arquivo. Os arquivos são processados no seu dispositivo e nunca são enviados.',
    ],
    faq: [
      {
        q: 'O que acontece com o fundo transparente do meu PNG?',
        a: 'Ele fica branco, como a página de um documento impresso. Tudo o que não é transparente mantém as cores.',
      },
      {
        q: 'Posso juntar várias capturas de tela em um único PDF?',
        a: 'Sim. Adicione na ordem que quiser, escolha PDF e use “Baixar em um único PDF” quando a conversão terminar.',
      },
      {
        q: 'Dá para pesquisar o texto de uma captura no PDF?',
        a: 'Não. O PDF contém a imagem, não o texto; para selecionar ou pesquisar palavras, você precisa de uma ferramenta de OCR separada.',
      },
      {
        q: 'Converter PNG em PDF reduz a qualidade?',
        a: 'Muito pouco. A imagem mantém a resolução total e é guardada com compressão de alta qualidade, então texto e linhas continuam nítidos.',
      },
    ],
    updated: '2026-12-05',
  },
};

import type { LegalContent } from './types.ts';

const pt: LegalContent = {
  privacy: {
    title: 'Política de privacidade',
    description:
      'O que acontece com suas imagens: conversão no seu dispositivo, servidor seguro, exclusão em até 1 hora e cookies de medição só se você aceitar.',
    intro:
      'O ImgAlchemy não tem contas, não pede nenhum e-mail e não vende nada. Esta página explica exatamente o que acontece com suas imagens e com os poucos dados de que o serviço precisa para funcionar. O ImgAlchemy é um projeto de código aberto pessoal, sem fins comerciais; o código é público em {repo}.',
    sections: [
      {
        heading: 'Suas imagens',
        body: [
          'A maioria das conversões acontece inteiramente no seu navegador: o arquivo é lido e convertido no seu dispositivo e nunca é enviado para nós. Para cada arquivo, o conversor mostra se ele fica no seu dispositivo ou se precisa do nosso servidor seguro.',
          'Alguns formatos não podem ser convertidos em um navegador (RAW de câmera, PSD, PDF, saída em JPEG XL…). Nesses casos, pedimos sua autorização antes de enviar qualquer coisa. Se você aceitar, o arquivo vai por uma conexão criptografada até nosso servidor, é convertido na hora e:',
          {
            list: [
              'o arquivo original é excluído assim que a conversão termina;',
              'o arquivo convertido é excluído em no máximo {ttl} minutos, e você pode excluí-lo na hora com o botão de excluir do cartão dele;',
              'os arquivos são guardados com nomes aleatórios, nunca com o nome original, e ninguém olha para eles;',
              'a localização, os dados da câmera e os demais metadados são removidos do arquivo convertido.',
            ],
          },
          'Se você adicionar uma imagem a partir de um link, seu navegador a baixa diretamente do site que a hospeda. Esse site vê a solicitação, com seu endereço IP, como se você tivesse aberto a imagem nele; não enviamos nenhum cookie nem informamos de qual página você veio. Nem o link nem a imagem chegam até nós.',
          'Não reivindicamos nenhum direito sobre suas imagens e nunca as usamos para nada além da conversão que você pediu: nada de análise, treinamento ou compartilhamento.',
        ],
      },
      {
        heading: 'Dados necessários para o serviço',
        body: [
          'Para proteger o servidor contra abusos, seu endereço IP é usado na memória durante um minuto para limitar o número de requisições. O limite gratuito de {quota} conversões por dia no servidor é contado com um hash do seu endereço IP combinado com um segredo que muda todos os dias, então ele não permite chegar até você nem ligar suas visitas de um dia para o outro.',
          'Os registros do nosso servidor guardam erros e eventos técnicos. Eles nunca contêm seus arquivos, os nomes deles, links de download ou seu endereço IP.',
        ],
      },
      {
        heading: 'Cookies e armazenamento no seu navegador',
        body: [
          'O ImgAlchemy usa um cookie funcional, NEXT_LOCALE, só se você escolher um idioma com o botão de idioma; ele guarda essa escolha por um ano. Os cookies do Google Analytics (_ga e _ga_…) só são gravados se você os aceitar no aviso exibido na sua primeira visita, e duram no máximo 13 meses. Recusar é tão fácil quanto aceitar e não muda nada no conversor. Sua resposta fica guardada no seu navegador por seis meses, e você pode mudá-la a qualquer momento em “Gerenciar cookies”, no rodapé de cada página. Não há cookies de publicidade.',
          'Seu navegador também guarda, somente no seu dispositivo, suas configurações de conversão, o último formato escolhido, seu tema claro ou escuro, o texto e o logotipo da ferramenta de marca-d’água, se você a usar, e, durante a sessão, sua autorização para usar o servidor seguro. Você pode apagar esses dados a qualquer momento nas configurações do navegador.',
        ],
      },
      {
        heading: 'Medição de audiência e relatórios de erros',
        body: [
          'Contamos as visitas com o Cloudflare Web Analytics, que não usa cookies, não guarda endereços IP e só nos dá números agregados. Se você aceitar, o Google Analytics também mede como o site é usado: páginas visitadas, de onde vêm os visitantes e alguns eventos: arquivos adicionados e conversões (com os formatos, a duração e o tamanho economizado), erros (com o código), downloads e trocas de idioma. Os indicadores do Google e a personalização de anúncios estão desativados, os dados são mantidos por 14 meses, e o Google pode tratá-los nos Estados Unidos no âmbito do Data Privacy Framework UE–EUA. Suas imagens, os nomes delas e qualquer coisa que possa identificar você nunca são enviados.',
          'Quando o site ou o servidor apresenta um erro, um relatório técnico (o erro, a página, a versão do navegador) pode ser enviado ao nosso serviço de monitoramento de erros para que possamos corrigi-lo. Esses relatórios não contêm arquivos, nomes de arquivos nem endereços IP.',
        ],
      },
      {
        heading: 'Fornecedores',
        body: [
          'Estas empresas tratam dados em nosso nome, apenas para prestar o serviço. A tabela abaixo mostra cada uma com o país onde os dados são tratados.',
        ],
        processors: true,
      },
      {
        heading: 'Base legal e seus direitos',
        body: [
          'Pelo RGPD (e pela LGPD no Brasil), a conversão no nosso servidor se baseia no seu pedido (você inicia e autoriza), o Google Analytics no seu consentimento, que você pode retirar a qualquer momento, e a proteção contra abusos, a contagem de visitas e os relatórios de erros no nosso legítimo interesse em oferecer um serviço confiável.',
          'Como não guardamos contas nem perfis, em geral não temos nenhum dado que identifique você. Mesmo assim, você tem direito de acessar, corrigir e excluir seus dados e de se opor ao tratamento: escreva para {email}. Você também pode apresentar uma reclamação à autoridade de proteção de dados (no Brasil, a ANPD; na França, a CNIL).',
        ],
      },
      {
        heading: 'Alterações',
        body: [
          'Se esta política mudar, a nova versão é publicada aqui com a data. Última atualização: {updated}.',
        ],
      },
    ],
  },
  terms: {
    title: 'Termos de uso',
    description:
      'As regras de uso do ImgAlchemy: um conversor de imagens gratuito e sem conta, seus direitos sobre seus arquivos, uso justo do servidor e nossos limites.',
    intro:
      'O ImgAlchemy é um conversor de imagens gratuito, sem conta e sem assinatura. Ao usá-lo, você aceita estes termos, que fizemos questão de manter simples.',
    sections: [
      {
        heading: 'O serviço',
        body: [
          'O ImgAlchemy converte imagens entre formatos, no seu navegador quando possível e, caso contrário, no nosso servidor seguro. Ele é oferecido de graça, sem cadastro, sem anúncios e sem opções pagas.',
          'As conversões no servidor são limitadas a arquivos de {maxMb} MB e a {quota} conversões por dia por conexão. As conversões feitas no seu navegador não têm limite.',
        ],
      },
      {
        heading: 'Seus arquivos',
        body: [
          'Você mantém todos os direitos sobre os arquivos que converte; não reivindicamos nenhum. É sua responsabilidade ter o direito de usá-los. Os arquivos enviados ao nosso servidor são excluídos como descreve a política de privacidade, em no máximo {ttl} minutos: guarde suas próprias cópias.',
        ],
      },
      {
        heading: 'Uso justo',
        body: [
          'Pedimos que você não:',
          {
            list: [
              'converta conteúdos ilegais ou que violem direitos de outras pessoas;',
              'tente burlar os limites, sobrecarregar o servidor ou automatizar requisições em grande escala;',
              'ataque o serviço, a segurança dele ou os arquivos de outras pessoas.',
            ],
          },
          'Podemos bloquear sem aviso o acesso de uma conexão que desrespeite essas regras.',
        ],
      },
      {
        heading: 'Sem garantia',
        body: [
          'Fazemos o possível para oferecer conversões fiéis e confiáveis, mas o serviço é fornecido como está, sem garantia de disponibilidade nem de resultado. Alguns arquivos podem não ser convertidos, e uma conversão pode mudar a aparência de uma imagem (formatos com perdas, cores, metadados).',
          'Na medida permitida pela lei, não nos responsabilizamos por danos indiretos, perda de dados ou lucros cessantes resultantes do uso do serviço. Nada nestes termos limita os direitos que você tem como consumidor.',
        ],
      },
      {
        heading: 'Código aberto',
        body: [
          'O ImgAlchemy é um projeto de código aberto pessoal, sem fins comerciais, mantido por uma pessoa física e não por uma empresa. O código-fonte é publicado sob a licença MIT em {repo}: qualquer pessoa pode conferir como ele funciona. O nome e o logotipo do ImgAlchemy não estão cobertos por essa licença.',
        ],
      },
      {
        heading: 'Alterações e lei aplicável',
        body: [
          'Estes termos podem mudar; a versão publicada aqui vale a partir da data dela. Última atualização: {updated}. Eles são regidos pela lei francesa. Para qualquer dúvida, escreva para {email}.',
        ],
      },
    ],
  },
  local: {
    privacy: {
      0: [
        'Todas as conversões acontecem inteiramente no seu navegador: o arquivo é lido e convertido no seu dispositivo e nunca é enviado para nós. Não há upload, então não há nada para guardarmos, olharmos ou excluirmos.',
        'A localização, os dados da câmera e os demais metadados são removidos do arquivo convertido por padrão. Nas configurações, você pode manter a data da foto ou todos os dados, menos a localização; ela só é mantida se você marcar uma caixa separada. Isso também acontece no seu dispositivo.',
        'Se você adicionar uma imagem a partir de um link, seu navegador a baixa diretamente do site que a hospeda. Esse site vê a solicitação, com seu endereço IP, como se você tivesse aberto a imagem nele; não enviamos nenhum cookie nem informamos de qual página você veio. Nem o link nem a imagem chegam até nós.',
        'Alguns formatos precisam de mais do que um navegador consegue fazer (RAW de câmera, PSD, PDF, saída em JPEG XL). Eles aparecem como disponíveis em breve e, enquanto isso, nada é enviado para lugar nenhum.',
      ],
      1: [
        'O ImgAlchemy não tem nenhum servidor que receba seus arquivos. Como em qualquer site, as páginas são entregues pela nossa hospedagem e pela rede dela, que tratam dados técnicos como seu endereço IP apenas para exibir as páginas e protegê-las contra ataques.',
      ],
      2: [
        'O ImgAlchemy usa um cookie funcional, NEXT_LOCALE, só se você escolher um idioma com o botão de idioma; ele guarda essa escolha por um ano. Os cookies do Google Analytics (_ga e _ga_…) só são gravados se você os aceitar no aviso exibido na sua primeira visita, e duram no máximo 13 meses. Recusar é tão fácil quanto aceitar e não muda nada no conversor. Sua resposta fica guardada no seu navegador por seis meses, e você pode mudá-la a qualquer momento em “Gerenciar cookies”, no rodapé de cada página. Não há cookies de publicidade.',
        'Seu navegador também guarda, somente no seu dispositivo, suas configurações de conversão, o último formato escolhido e seu tema claro ou escuro. Você pode apagar esses dados a qualquer momento nas configurações do navegador.',
      ],
      5: [
        'Pelo RGPD (e pela LGPD no Brasil), o Google Analytics se baseia no seu consentimento, que você pode retirar a qualquer momento em “Gerenciar cookies”; a contagem de visitas e os relatórios de erros se baseiam no nosso legítimo interesse em oferecer um serviço confiável. Nunca tratamos suas imagens.',
        'Como não guardamos contas nem perfis, não temos nenhum dado que identifique você. Mesmo assim, você tem direito de acessar, corrigir e excluir seus dados e de se opor ao tratamento: escreva para {email}. Você também pode apresentar uma reclamação à autoridade de proteção de dados (no Brasil, a ANPD; na França, a CNIL).',
      ],
    },
    terms: {
      0: [
        'O ImgAlchemy converte imagens entre formatos no seu navegador. Ele é oferecido de graça, sem cadastro, sem anúncios, sem opções pagas e sem limite.',
        'Alguns formatos que precisam de um servidor (RAW de câmera, PSD, PDF, saída em JPEG XL…) chegam em breve.',
      ],
      1: [
        'Você mantém todos os direitos sobre os arquivos que converte; não reivindicamos nenhum. É sua responsabilidade ter o direito de usá-los. Seus arquivos ficam no seu dispositivo: nunca os recebemos.',
      ],
    },
  },
};

export default pt;

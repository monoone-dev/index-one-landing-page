import type { SiteContent } from './types'

const content: SiteContent = {
  meta: {
    home: {
      title: 'IndexOne — notas de reunião privadas com IA no seu Mac',
      description: 'Grave no seu Mac sem bot, transcreva no seu Mac, pergunte à Ivy e confira as notas com a gravação. Para gravar as outras pessoas, ative a captura do áudio do sistema e conceda a permissão do macOS. Grátis no Mac; seus espaços na nuvem abrem em qualquer navegador.',
    },
    features: {
      breadcrumb: 'Recursos',
      title: 'Recursos — transcrição de reuniões, Ivy e notas no Mac',
      description: 'Transcrição em dois canais no Mac (com a captura do áudio do sistema ativada e a permissão do macOS concedida), Ivy durante as chamadas, perguntas sobre todas as reuniões, recibos, projetos, plugins, servidores de IA locais e exportação em Markdown.',
    },
    privacy: {
      breadcrumb: 'Privacidade',
      title: 'Privacidade no IndexOne — IA local e o que sai do seu Mac',
      description: 'Transcrição e IA no dispositivo, notas e transcrições criptografadas, pastas bloqueadas com Touch ID e filtro de mascaramento. Veja o que cada IA envia, e quando.',
    },
    pricing: {
      breadcrumb: 'Preços',
      title: 'Preços do IndexOne — Free, Personal e Team',
      description: 'O IndexOne é gratuito no Mac. Planos na nuvem: Personal 49 PLN por mês, Team 75 PLN líquidos por lugar, ambos com transcrição na nuvem sujeita a limites. Os planos na nuvem estão à venda no app web.',
    },
    changelog: {
      breadcrumb: 'Novidades',
      title: 'Novidades do IndexOne — notas de versão do app para Mac',
      description: 'As notas de cada versão do IndexOne para Mac, da mais recente para a mais antiga: novidades da Ivy, organizações e privacidade, correções e downloads.',
    },
    meetingBot: {
      breadcrumb: "Bot de reuniões",
      title: "Bot de reuniões do IndexOne — informações para participantes",
      description: "O bot do IndexOne está gravando uma reunião da qual você participa. Quem é responsável, o que é gravado e para quê, por quanto tempo fica guardado e como exercer seus direitos.",
    },
    ogImageAlt: 'IndexOne — notas de reunião privadas com IA no seu Mac',
  },
  common: {
    skipToContent: 'Pular para o conteúdo',
    homeAria: 'Página inicial do IndexOne',
    primaryNav: 'Principal',
    footerNav: 'Rodapé',
    language: 'Idioma',
  },
  nav: {
    features: 'Recursos',
    privacy: 'Privacidade',
    pricing: 'Preços',
    faq: 'Perguntas frequentes',
    docs: 'Documentação',
    github: 'GitHub',
    changelog: 'Novidades',
    download: 'Baixar',
    login: 'Entrar',
  },
  theme: {
    label: 'Tema',
    modesGroup: 'Modo',
    modes: { light: 'Claro', dark: 'Escuro', system: 'Sistema' },
  },
  hero: {
    githubAria: 'IndexOne no GitHub',
    title: 'Notas de reunião que você pode rebobinar.',
    sub: 'O IndexOne grava, transcreve e faz as notas no seu Mac sem nenhum bot na chamada.',
    download: 'Baixar para Mac — grátis',
    note: 'Apple Silicon (M1 ou posterior) · macOS 13.4+ · sem conta no Mac',
  },
  home: {
    demo: {
      label: 'Demonstração do IndexOne',
      alt: 'Uma chamada é gravada com legendas ao vivo, a Ivy responde a uma pergunta e depois uma nota pronta se abre, com uma linha que leva à possível origem na transcrição.',
      steps: ['Grave', 'Pergunte à Ivy', 'Leia a nota', 'Confira a origem'],
    },
    motion: { pause: 'Pausar', play: 'Reproduzir', replay: 'Reproduzir de novo' },
    receipts: {
      title: 'Quando dissemos isso?',
      sub: 'Escolha uma linha desta nota de exemplo e veja de que ponto da gravação ela pode ter vindo.',
      written: 'Na nota',
      possible: 'Possível origem',
      timeline: 'Gravação de exemplo, 47 minutos',
      me: 'Eu',
      others: 'Outros',
      rows: [
        {
          claim: 'O Atlas chega ao GA em 30 de maio.',
          said: 'Então vamos registrar como decisão. O Atlas chega ao GA em 30 de maio.',
        },
        {
          claim: 'Reduzir o redesign a onboarding, busca e detalhe da nota.',
          said: 'Sobre o redesign: quero cortar o escopo. Onboarding, busca e a tela de detalhe da nota. O resto fica para depois.',
        },
        {
          claim: 'Dois parceiros de design para o piloto do Sales Engine.',
          said: 'Para o piloto do Sales Engine, temos dois parceiros de design em negociação.',
        },
      ],
      open: {
        claim: 'Mudanças de preço ficam para o terceiro trimestre.',
        said: 'Nenhum momento correspondente encontrado. Confira este ponto na gravação.',
      },
      link: 'Como funcionam os recibos',
    },
    ivy: {
      title: 'Pergunte com a chamada ainda em andamento.',
      body: 'Perdeu um nome ou uma data? Pergunte à Ivy. A gravação continua, e a resposta informa de quais reuniões e notas ela veio.',
      question: 'O que decidimos sobre o redesign do app móvel?',
      answer: 'Limitar o redesign aos três fluxos principais: onboarding, busca e detalhe da nota.',
      sources: 'Fontes',
      meetings: ['Chamada com cliente – Acme Corp', 'Planejamento do roadmap do Q2'],
      link: 'O que a Ivy faz',
    },
    privacy: {
      title: 'Escolha onde suas reuniões ficam.',
      optional: 'Opcional',
      local: {
        title: 'Neste Mac',
        points: [
          'A transcrição e a Ivy neste Mac podem funcionar sem rede depois que os modelos forem baixados.',
          'Notas, transcrições e o índice de busca ficam guardados criptografados.',
          'Pastas bloqueadas só se abrem com o Touch ID ou a senha do seu Mac.',
        ],
      },
      cloud: {
        title: 'Na nuvem',
        points: [
          'Os espaços Pessoal e de organizações abrem em qualquer navegador.',
          'Os servidores do IndexOne ficam na UE (AWS, Suécia).',
          'A Ivy na nuvem envia à Anthropic o texto de que uma tarefa precisa, e a Anthropic pode processá-lo fora do EEE.',
        ],
      },
      note: 'O Claude Code e o Codex ficam desligados até você consentir uma vez, e e-mails, números parecidos com cartões, números de telefone e números de conta bancária são removidos antes de qualquer envio.',
      more: 'Leia o modelo de privacidade',
    },
    pricing: { title: 'Comece grátis no seu Mac.' },
    schema: [
      'Pergunte à Ivy durante a reunião',
      'Transcrição de chamadas no seu Mac',
      'Recibos que apontam o momento provável na gravação',
      'Biblioteca criptografada no seu Mac',
      'Pastas bloqueadas com Touch ID',
      'Exportação em Markdown e servidor MCP local',
    ],
  },
  privacy: {
    hosting: {
      title: 'Servidores e banco de dados',
      body: 'Mantemos os servidores e o banco de dados do IndexOne na União Europeia (AWS, Suécia). No modo padrão da Ivy na nuvem, o texto necessário para a tarefa é enviado à Anthropic, que pode processá-lo fora do EEE. Para Study notes e para perguntas sobre imagens, as imagens ou os quadros de vídeo selecionados também vão para lá. Os detalhes estão na política de privacidade.',
      policyLink: 'Política de privacidade (em inglês)',
    },
    lifecycle: {
      "title": "Ciclo de vida dos dados · planos na nuvem",
      "items": [
        {
          "title": "Durante quanto tempo são guardados os dados?",
          "body": "O áudio na nuvem é mantido por 30 dias por padrão; o Free pode escolher 7, 14 ou 30 dias, e Personal e Team também 90. Notas, transcrições e arquivos comuns permanecem até que o proprietário os exclua, dentro do limite de armazenamento."
        },
        {
          "title": "O que acontece ao mudar para um plano inferior?",
          "body": "O cancelamento entra em vigor no fim do período pago. Leitura, exportação e eliminação continuam disponíveis com permissão de acesso."
        },
        {
          "title": "Quem guarda os dados quando saio da organização?",
          "body": "O conteúdo da organização permanece na organização. Sair ou perder acesso impede a leitura e a exportação."
        }
      ]
    },
    title: 'O que sai do seu Mac?',
    leadHtml: 'No espaço «Neste Mac», a transcrição, a busca e a Ivy neste Mac podem funcionar <b>sem nenhuma rede</b> depois que os modelos de fala forem baixados. As poucas coisas que o IndexOne envia por conta própria não levam nenhum conteúdo de reunião, e cada uma está listada abaixo. Se você escolher o Claude Code ou o Codex, o consentimento e um filtro de mascaramento ficam na frente dessa saída de dados.',
    requirement: 'O app IndexOne para macOS precisa de um Mac com Apple Silicon (M1 ou posterior).',
    cards: {
      'offline': {
        title: 'Suas reuniões ficam no dispositivo',
        body: 'Com a Ivy neste Mac e modelos baixados uma única vez, seus áudios e transcrições nunca tocam a rede. O raciocínio acontece no seu Mac.',
      },
      'at-rest': {
        title: 'Duas camadas de criptografia em repouso',
        body: 'Notas, transcrições e o índice de busca são criptografados com SQLCipher. Por cima, um bloqueio <b>AES-256-GCM</b> por pasta também sela áudios, vídeos e arquivos, com chaves de conteúdo protegidas por uma chave mestra liberada apenas pelo <b>Touch ID</b> ou pela senha do seu Mac.',
      },
      'gated': {
        title: 'Toda leitura passa por um controle',
        body: 'Uma pasta selada e bloqueada não vaza nada — nem no app, nem na busca, no grafo, no MCP ou mesmo no caminho do áudio. Reuniões bloqueadas aparecem simplesmente como <b>Locked</b> (bloqueada).',
      },
      'seals': {
        title: 'Os selos verificam antes de apagar',
        body: 'O IndexOne comprova que o texto cifrado volta a ser decifrado <b>antes</b> de apagar o texto original — o conteúdo nunca se perde, e o bloqueio é totalmente reversível.',
      },
      'screen-share': {
        title: 'Atento ao compartilhamento de tela',
        body: 'Um monitor pode rebloquear automaticamente as pastas seladas e apagar a chave em cache assim que detecta um compartilhamento de tela — para que uma tela compartilhada não exponha notas privadas.',
      },
      'firewall': {
        title: 'Filtro de mascaramento',
        body: 'Se um dia você ativar um resumidor na nuvem, e-mails e números de telefone, cartão e conta bancária são removidos antes, e nada é enviado até você <b>consentir uma vez</b>. Os nomes das pessoas não são removidos: para uma reunião em que os nomes precisam ficar no seu Mac, use a Ivy neste Mac.',
      },
      'update-check': {
        title: 'O que o IndexOne envia sem você pedir',
        body: 'Ao abrir, o IndexOne pergunta ao GitHub se existe uma versão mais nova; a requisição informa qual versão você está usando, e nada mais. Enquanto a verificação de atualizações estiver ligada (ela vem ligada por padrão), ou se alguma conta já tiver sido conectada neste Mac, ele também pergunta ao servidor do IndexOne, ao abrir e a cada hora, se a sua versão ainda tem suporte, sem nenhum conteúdo. Uma vez por dia, ele envia uma pequena mensagem de uso: um ID de instalação aleatório, as versões do app e do macOS, a arquitetura do processador e o idioma e a região do sistema — nada de reuniões, notas, gravações ou nomes. Ela é enviada sem a sua conta. Na primeira vez que você transcreve, ele baixa do Hugging Face dois pequenos modelos de fala, para detecção de voz e separação de falantes. Desligue a verificação de atualizações em <b>Ajustes › Atualizações › Mais</b> e a mensagem de uso em <b>Ajustes › Comunicar um problema</b>. Com a verificação de atualizações desligada, a consulta de versão também para, a menos que alguma conta já tenha sido conectada neste Mac. São as únicas coisas nesta página que acontecem sem você pedir, e é exatamente por isso que elas estão nesta página.',
      },
    },
    tableCaption: 'Onde cada provedor de IA roda e se o texto das reuniões sai do seu Mac',
    tableHeaders: ['Ivy / provedor', 'Onde roda', 'O texto das reuniões sai do seu Mac?'],
    providers: {
      'on-device': { name: 'Ivy neste Mac', note: 'Bielik / Qwen', where: 'Totalmente local' },
      'ivy-web': { name: 'Ivy na web', note: 'Pessoal e organizações', where: 'Nuvem do IndexOne, com modelos Claude da Anthropic', leaves: 'Sim — o próprio espaço fica na web' },
      'claude-code': { name: 'Claude Code', where: 'CLI local → nuvem' },
      'codex': { name: 'Codex', note: 'a CLI da OpenAI, rodando sem ferramentas', where: 'CLI local → nuvem' },
      'local-server': { name: 'Servidor de IA local', note: 'Ollama, LM Studio, oMLX e outros', where: 'Seu Mac ou sua rede', leaves: 'Não com um servidor neste Mac. Para um servidor em outro lugar da sua rede, só depois de você confirmar o endereço; e-mails, números de cartão, de telefone e de conta bancária são removidos antes, os nomes não' },
    },
    leavesYes: 'Só após consentimento, com o filtro de mascaramento aplicado',
    leavesNo: 'Não',
    shotAlt: 'A página de proteção nos ajustes do IndexOne: o bloqueio do app, quando ele volta a bloquear e as pastas que você pode proteger',
    footnote: 'O IndexOne diz, em linguagem simples, exatamente o que sai do seu Mac — e cada chamada de IA na nuvem feita a partir do seu Mac é registrada e mostrada para você. Cada espaço tem uma única escolha de IA: Ivy neste Mac, Ivy na web, Claude Code, Codex ou seu próprio servidor de IA local. No espaço «Neste Mac», as reuniões ficam no seu Mac, a menos que você escolha o Claude Code, o Codex ou um servidor de IA local em outro lugar da sua rede.',
  },
  features: {
    title: 'Da chamada a uma nota que você pode conferir.',
    lead: 'O que o IndexOne faz durante a reunião, depois dela e com tudo o que você gravou e escreveu desde então.',
    items: {
      'workspaces': {
        title: 'Espaços e pastas, organizados do seu jeito',
        body: 'Dê a cada cliente ou projeto um espaço próprio e crie pastas dentro dele. Reuniões, notas e projetos ficam juntos, e o que não tem pasta espera na <b>Caixa de entrada</b>.',
        points: [
          'Arraste um item para arquivá-lo ou use o menu Mover',
          'Descreva a ordem que você quer e a Ivy prepara um plano; nada é movido até você confirmar, e dá para desfazer',
          'Proteja um espaço ou uma pasta com Touch ID ou a senha do Mac',
          'No seu Mac, a Lixeira guarda os itens excluídos por 30 dias ou pelo período que você escolher, até 90 dias',
        ],
        alt: 'Uma pasta no IndexOne com suas reuniões e notas, ao lado da barra lateral com a Caixa de entrada e a lista de espaços',
      },
      'dashboards': {
        title: 'Uma página para cada assunto',
        body: 'Um projeto reúne gravações, notas e documentos sobre um assunto, sem tirá-los das pastas. Os projetos funcionam no app para Mac, no espaço Neste Mac.',
        points: [
          'Adicione pessoas, promessas feitas em reuniões e lembretes como blocos que se preenchem sozinhos',
          'Deixe na página uma pergunta para a Ivy, com a resposta e a data em que foi escrita; atualize quando quiser',
          'Pergunte à Ivy sobre as fontes do próprio projeto',
        ],
        alt: 'A página de um projeto no IndexOne: uma pergunta para a Ivy com a resposta, uma lista de promessas, uma reunião e um documento',
      },
      'imports': {
        title: 'Traga as notas que você já tem',
        body: 'Ajustes › Importar dados lê uma <b>exportação do Notion</b>, um <b>vault do Obsidian</b>, o <b>Apple Notes</b> ou uma pasta de <b>arquivos Markdown</b> no seu Mac. O IndexOne primeiro analisa a origem e mostra o que é novo e o que seria atualizado.',
        points: [
          'Importe uma transcrição de outro app: VTT, SRT, DOCX ou TXT',
          'Carregue uma gravação MP4, MOV ou M4V e crie uma reunião a partir dela',
          'Restaure um backup do IndexOne do mesmo jeito',
        ],
        alt: 'A página de importação nos ajustes do IndexOne, com a origem definida como Notion e o botão que analisa uma exportação',
      },
      'ivy': {
        title: 'Pergunte à Ivy durante a reunião',
        body: 'Digite uma pergunta enquanto grava. A Ivy responde com base na conversa e no que você gravou e escreveu antes, e lista as reuniões que usou. A gravação continua.',
        points: [
          'Adicione a resposta à sua nota com um clique',
          'Ative um aviso para quando algo dito entrar em conflito com suas notas',
          'A Ivy neste Mac usa modelos Qwen ou Bielik que você baixa uma vez; perguntas e respostas ficam no seu Mac',
          'Há também um assistente de voz com frase de ativação, desativado por padrão',
        ],
        alt: 'A Ivy respondendo a uma pergunta durante uma gravação, com as duas reuniões de onde a resposta veio',
      },
      'ask': {
        title: 'Pergunte sobre meses de reuniões',
        body: 'Pergunte sobre tudo o que há em um espaço ou escolha as reuniões, notas, documentos ou o projeto que a Ivy deve ler. Cada resposta lista as fontes, para você abrir e conferir.',
        points: [
          'Pastas bloqueadas ficam fora das respostas até você desbloqueá-las',
          'Volte a conversas anteriores no Histórico',
          'Transforme uma resposta em lembrete ou tarefa',
          'Use a Ivy neste Mac, a Ivy na web, o Claude Code, o Codex ou seu próprio servidor de IA local',
        ],
        alt: 'Uma resposta da Ivy sobre um projeto, com as quatro fontes de onde veio listadas abaixo',
      },
      'transcription': {
        title: 'Grave e transcreva no seu Mac',
        body: 'Permita o áudio do sistema no macOS, e o IndexOne grava seu microfone e os outros participantes em dois canais. No espaço Neste Mac, o Whisper transcreve os dois no seu Mac e os identifica como Eu e Outros.',
        points: [
          'Legendas ao vivo, suas anotações e marcadores enquanto você grava',
          'Uma pequena barra de gravação por cima de qualquer app (⌘⇧R)',
          'Modelos Whisper para diferentes Macs, até o large-v3',
          'Grave também a tela, com o plugin gratuito Gravação de tela (macOS 14 ou posterior)',
        ],
        alt: 'A página de uma reunião com o player e um resumo à esquerda e a transcrição, identificada como Eu e Outros, à direita',
      },
      'memory': {
        title: 'Pessoas e projetos conectados para você',
        body: 'O IndexOne reconhece as pessoas e os projetos das suas reuniões e os conecta em um mapa. Abra uma pessoa para ver os compromissos em aberto dela e as reuniões que a mencionam.',
        points: [
          'Aceite, edite ou rejeite o que a Ivy propõe lembrar neste Mac',
          'Lembretes e resumos periódicos das suas reuniões recentes',
          'Uma revisão que procura contradições e notas desatualizadas',
          'Pastas bloqueadas ficam fora do mapa',
        ],
        alt: 'O mapa de reuniões, notas, documentos e pessoas no IndexOne, com linhas entre os itens relacionados',
      },
      'receipts': {
        title: 'Confira uma linha na gravação',
        body: 'Nas reuniões do espaço Neste Mac, o IndexOne relaciona linhas da nota ao momento de onde provavelmente vieram. Escolha <b>Detalhes, tags e idiomas</b> no menu ⋯ da reunião e selecione um recibo: o player vai para esse momento e a transcrição destaca o trecho.',
        points: [
          'Cada recibo mostra a afirmação, quem a disse e o horário',
          'Um recibo mostra a fonte provável; ele não comprova a afirmação',
          'Linhas sem correspondência não recebem recibo, então você sabe o que conferir por conta própria',
        ],
        alt: 'O cartão Recibos abaixo da nota de uma reunião: três afirmações, cada uma com o rótulo de quem falou e um horário na gravação',
      },
      'markdown': {
        title: 'Suas notas em arquivos Markdown',
        body: 'Salve uma reunião como Markdown ou PDF, ou copie toda a sua biblioteca do espaço Neste Mac para uma pasta de arquivos <code>.md</code> que abrem em qualquer editor de texto.',
        points: [
          'Um servidor MCP somente leitura no seu Mac permite que Claude, Codex, Cursor e outros apps pesquisem suas notas; ele fica desligado até você iniciá-lo',
          'Os espaços Pessoal e de organizações têm um servidor MCP remoto, acessado com um token que você pode revogar',
          'Exporte o áudio ou o vídeo de uma reunião como arquivo',
        ],
        alt: 'A nota de uma reunião no IndexOne com resumo, decisões e tarefas',
      },
      'notes': {
        title: 'Um lugar para as suas outras notas',
        body: 'Escreva nos mesmos espaços onde estão suas reuniões. Selecione um texto e pressione <b>⌘J</b>, e a Ivy pode encurtar, refinar ou traduzir, checar fatos ou seguir a sua própria instrução. Você vê o resultado antes de qualquer coisa ser substituída.',
        points: [
          'Vincule notas com [[ e veja o que aponta de volta',
          'Modelos e estilos para as notas que a Ivy escreve a partir das reuniões',
          'Habilidades que mudam como a Ivy escreve: do IndexOne, suas ou da comunidade',
          'O plugin Notas de estudo transforma uma aula gravada em uma nota com capítulos e perguntas',
        ],
        alt: 'Uma nota aberta no editor com um trecho selecionado e o menu da Ivy: Encurtar, Refinar, Traduzir e Mais',
      },
    },
  },
  offer: {
    web: "Abrir aplicação web",
    trialTitle: "Grátis todo mês",
    trial: "Cada conta gratuita recebe a cada mês civil (UTC) 200.000 unidades Ivy e 2 horas de transcrição na nuvem, sem cartão. Os recursos locais do Mac não têm limite de plano.",
    meterTitle: "Transcrição na nuvem nos planos pagos",
    meter: "Personal e Team incluem transcrição na nuvem. Com uso intenso, novas gravações podem entrar em uma fila mais lenta. Os limites e as regras de uso razoável estão nos Termos de serviço. A transcrição feita no seu Mac não está sujeita às cotas do plano.",
    fairUse: "Personal e Team incluem transcrição na nuvem. Com uso intenso, novas gravações podem entrar em uma fila mais lenta. Os limites e as regras de uso razoável estão nos Termos de serviço. A transcrição feita no seu Mac não está sujeita às cotas do plano.",
    fairUseLink: "Leia os Termos de serviço (em inglês)",
    privacyTitle: "Local e nuvem",
    privacy: "O processamento local do Mac fica no Mac. A nuvem padrão armazena e processa conteúdo em servidores legíveis pelo operador, sem criptografia de ponta a ponta. Mascarar padrões não é anonimização completa. Um plano não concede acesso a espaços privados.",
    detailsTitle: "Detalhes dos planos",
    details: "A cota do Free é renovada no início de cada mês civil (UTC). As cotas de Personal e Team são renovadas no início de cada período de cobrança. As gravações que não cabem na cota rápida restante podem ir para a fila econômica, mais lenta. Quando uma gravação não cabe na cota econômica restante, o serviço não a aceita para transcrição. Você pode enviá-la novamente depois que a cota for renovada. Os Termos de serviço detalham como o uso é contado e o tamanho das cotas. A nuvem padrão da conta não tem criptografia de ponta a ponta: o operador pode ler o conteúdo armazenado e processado. O mascaramento de padrões não é anonimização completa. O processamento local no seu Mac fica no seu Mac. Planos pagos nunca dão acesso a espaços privados.",
    more: "Mais detalhes de cobrança",
    after: "O Free inclui notas básicas, edição, pesquisa comum, sincronização, leitura e exportação até 1 GB, além da cota mensal na nuvem. Os planos pagos acrescentam mais IA, transcrição e armazenamento na nuvem.",
    team: "Personal e cada organização têm assinaturas e saldos separados. Team: 2,25 milhões de unidades Ivy interativas e 250.000 de automação por lugar; automações usam um fundo comum. Armazenamento compartilhado pela organização. Lugares não alteram permissões. Até 2 organizações gratuitas de 5 membros compartilham o armazenamento da conta fundadora.",
    lifecycle: "Áudio na nuvem: padrão de 30 dias; Free 7/14/30, pagos também 90. Lixeira na nuvem: 30 dias, e o app mostra quantos restam. Cancelar não apaga conteúdo; direitos pagos até o fim do período. Exporte áudio antes de expirar.",
    docs: "Planos e cobrança",
    comparison: "Comparar planos",
    feature: "Recurso do plano",
    local: "Ferramentas locais do Mac",
    basics: "Notas e sincronização na nuvem no navegador",
    ivy: "Unidades Ivy na nuvem / mês",
    asr: "Transcrição na nuvem",
    asrBasic: "{hours} / mês",
    asrPaid: "{hours} rápidas, depois fila econômica (uso razoável)",
    hours: { one: "{count} hora", other: "{count} horas" },
    days: { one: "{count} dia", other: "{count} dias" },
    screen: "Gravações de tela na nuvem",
    retention: "Retenção do áudio na nuvem",
    storage: "Armazenamento na nuvem",
    gb: "GB",
    meetBot: "Bot do Google Meet",
    included: "Incluído",
    notIncluded: "Não incluído",
    seat: "por lugar",
    unit: "Unidades Ivy são um orçamento de processamento, não tokens brutos nem um número garantido de respostas. GB = um bilhão de bytes.",
  },
  pricing: {
    title: "Comece grátis. Cresça quando quiser.",
    lead: "As ferramentas locais no Mac são grátis. Escolha um plano na nuvem quando precisar de mais.",
    recommended: "Recomendado",
    currencyLabel: "Moeda",
    note: "O Personal inclui impostos. O Team começa em {seats} lugares: {total} líquidos por mês no total. Os impostos e o preço final aparecem no app web antes da compra.",
    billing: "Cobrado em PLN ({personal} Personal, {team} líquidos por lugar Team); os preços em EUR e USD são aproximados.",
    compareLink: "Comparar todos os detalhes",
    peek: { benefit: "Mais transcrição na nuvem", link: "Ver o plano Personal" },
    plans: {
      free: {
        name: "Free",
        audience: "Suas primeiras notas de reunião.",
        period: "por mês",
        points: [
          "Ferramentas locais no Mac",
          "Notas na nuvem e sincronização",
          "{asr} de transcrição na nuvem por mês",
          "{ivy} unidades Ivy por mês",
          "{storage} GB na nuvem",
        ],
        cta: "Baixar grátis",
        trust: "Sem cartão",
      },
      personal: {
        name: "Personal",
        audience: "Mais espaço para o seu trabalho.",
        period: "por mês, impostos incluídos",
        points: [
          "Tudo do Free",
          "{asr} de transcrição rápida na nuvem, depois uma fila econômica (uso razoável)",
          "{ivy} unidades Ivy por mês",
          "{storage} GB na nuvem",
          "Gravações de tela na nuvem",
        ],
        cta: "Escolher Personal",
        trust: "Cancele quando quiser",
      },
      team: {
        name: "Team",
        audience: "Um espaço compartilhado para sua equipe.",
        period: "líquido por lugar ao mês, a partir de {seats} lugares",
        points: [
          "Notas e espaço de equipe compartilhados",
          "{asr} de transcrição rápida por lugar, depois uma fila econômica (uso razoável)",
          "{ivy} unidades Ivy por lugar ao mês",
          "{storage} GB na nuvem por lugar",
          "Gravações de tela na nuvem",
          "Bot do Google Meet",
        ],
        cta: "Escolher Team",
        trust: "Gerencie o plano no app web",
      },
    },
  },
  faq: {
    title: 'O que as pessoas perguntam primeiro.',
    leadHtml: 'Respostas curtas aqui; a <a href="/pt/docs/">documentação</a> tem os detalhes.',
    items: [
      {
        question: 'O que o Free inclui?',
        answer: 'No Mac, tudo: gravação, transcrição, notas, Ivy neste Mac e exportações, sem conta e sem limite de plano. Uma conta gratuita adiciona notas, edição, busca, sincronização, leitura e exportação na nuvem pelo navegador até 1 GB, além de uma cota mensal de unidades Ivy e de transcrição na nuvem. Os planos pagos adicionam mais transcrição na nuvem, mais unidades Ivy e mais armazenamento. Com uso intenso, novas gravações podem entrar em uma fila mais lenta; os limites e as regras de uso razoável estão nos Termos de serviço.',
      },
      {
        question: 'Meu áudio vai para a nuvem?',
        answer: 'Não no espaço «Neste Mac»: lá a transcrição roda no seu Mac com o Whisper, e seu áudio fica no Mac. O texto pode sair: após o mascaramento, para o Claude Code ou o Codex depois que você consentir, ou com e-mails, números de cartão, de telefone e de conta bancária removidos, para um servidor de IA local na sua rede depois que você confirmar o endereço. Imagens e quadros de vídeo só saem se você permitir: as imagens das notas podem ir para o Claude Code, e as imagens de um vídeo que você importar, para o Claude Code ou o Codex. Os espaços Pessoal e de organizações ficam no IndexOne na web, então as gravações deles são guardadas lá; para Study notes e perguntas sobre imagens, a Ivy na web também envia as imagens ou os quadros de vídeo selecionados ao provedor do modelo de IA.',
      },
      {
        question: 'O que é a Ivy?',
        answer: 'A Ivy é a IA do IndexOne. Pergunte a ela durante uma reunião sem parar a gravação, ou depois, sobre tudo o que você gravou e escreveu. Cada resposta lista as reuniões e notas de onde veio. Cada espaço escolhe uma IA: Ivy neste Mac, Ivy na web para Pessoal e organizações, seu próprio servidor de IA local, ou o Claude Code ou o Codex após consentimento explícito.',
      },
      {
        question: 'Preciso de conexão com a internet?',
        answer: 'Uma vez, para baixar os modelos de fala. Depois disso, gravação, transcrição, busca e a Ivy neste Mac funcionam offline. Os espaços Pessoal e de organizações abrem offline a partir da cópia criptografada e enviam suas edições quando você volta a ficar online. Ivy na web, Claude Code, Codex e conectores precisam de internet.',
      },
      {
        question: 'Preciso do Claude Code?',
        answer: 'Não. Cada espaço tem uma única escolha de IA: Ivy neste Mac, Ivy na web (Pessoal e organizações), Claude Code, Codex ou seu próprio servidor de IA local, como Ollama, LM Studio, oMLX ou llama.cpp.',
      },
      {
        question: 'Quais idiomas são suportados?',
        answer: 'O Whisper transcreve muitos idiomas. Para IA no dispositivo, você pode escolher modelos Qwen3 multilíngues ou modelos Bielik nativos em polonês. O plugin Languages escreve cada nota no idioma que você escolher, pode adicionar um segundo idioma, traduz reuniões depois e mantém um glossário de nomes e termos.',
      },
      {
        question: 'Por que o macOS pede permissão de Gravação de Tela e Áudio do Sistema?',
        answer: 'É com essa permissão que o macOS deixa um app ouvir o áudio de outros apps — as outras pessoas na chamada. O IndexOne salva apenas o áudio delas, a menos que você ative o plugin Screen recording e escolha Voice + screen.',
      },
      {
        question: 'Funciona com fones de ouvido e em Macs Intel?',
        answer: 'Com fones de ouvido, sim: quando a captura do áudio do sistema está ativada e a permissão do macOS concedida, o áudio do outro lado é capturado do sistema, não dos seus alto-falantes. Em Macs Intel, não: o app para Mac precisa de Apple Silicon (M1 ou posterior). Em qualquer outro computador, use o IndexOne no navegador.',
      },
      {
        question: 'Existe um app para iPhone ou Windows?',
        answer: 'Um app para iPhone está a caminho da App Store. No Windows, no Linux ou em um Mac Intel, abra o IndexOne no navegador em app.index-one.io; as gravações feitas lá são transcritas na nuvem e contam para o seu plano.',
      },
      {
        question: 'Como apago minha conta?',
        answer: 'Entre no IndexOne na web, abra Ajustes › Conta e escolha Eliminar a conta. Isso apaga de forma permanente sua conta do IndexOne e seu espaço Pessoal com tudo o que há nele. O que você guarda no espaço «Neste Mac» continua no seu Mac. Se não conseguir entrar, escreva para o endereço de suporte no fim desta página.',
      },
      {
        question: 'O IndexOne é open source?',
        answer: 'Não. O app é gratuito para baixar e usar, mas o código-fonte não é público. As versões 2.8.0 e anteriores foram publicadas originalmente sob a GNU AGPL-3.0, enquanto o código-fonte delas era público.',
      },
    ],
  },
  changelog: {
    title: 'Novidades do IndexOne',
    lead: 'Cada versão do app para macOS, da mais recente para a mais antiga. Baixe a versão mais recente ou veja todas as compilações e checksums no GitHub.',
    download: 'Baixar a mais recente',
    github: 'Todas as versões no GitHub',
    latest: 'Mais recente',
    englishNote: 'As notas de versão são publicadas em inglês.',
    versions: 'Versões',
    filterLabel: 'Mostrar versões',
    filters: { all: 'Todas', features: 'Novidades', fixes: 'Correções' },
    kinds: { major: 'Versão principal', minor: 'Novidades', patch: 'Correções' },
    count: { one: '{count} versão', other: '{count} versões' },
    showOlder: 'Ver versões anteriores',
    empty: 'Nenhuma versão deste tipo.',
  },
  meetingBot: {
    title: "O bot do IndexOne está gravando sua reunião.",
    lead: "Você está aqui porque o bot de notas do IndexOne entrou em uma chamada do Google Meet da qual você participa. Esta página explica quem grava a reunião, o que acontece com a gravação e o que você pode fazer.",
    noticeLabel: "A mensagem que o bot publica no chat da reunião",
    noticeNote: "O bot publica esta mensagem em inglês assim que é admitido na chamada. Ele não grava nada antes de publicá-la.",
    cards: {
      bot: { title: "O que é o bot", body: "Um assistente de notas que entra no Google Meet como participante, por isso aparece na lista de pessoas da chamada. O nome dele é o escolhido pela organização que o enviou, normalmente o nome dessa organização, seguido de “· IndexOne”, por exemplo “Northwind · IndexOne”." },
      controller: { title: "Quem é responsável pelos seus dados", body: "A organização que enviou o bot, a que aparece no nome dele. Ela é a controladora dos seus dados pessoais: decide gravar a reunião, com que finalidade e o que acontece depois com a gravação." },
      processor: { title: "O que o IndexOne faz", body: "O IndexOne é o operador. Ele grava, transcreve e guarda a reunião em nome dessa organização e somente conforme as instruções dela. O fornecedor do IndexOne está indicado na política de privacidade do IndexOne." },
      recorded: { title: "O que é gravado", body: "O som da reunião e uma transcrição escrita feita a partir dele. Tudo o que você diz enquanto o bot está na chamada vai para a gravação e para a transcrição." },
      purpose: { title: "Para que é gravado", body: "Para que a organização tenha notas e resumos da reunião dela. A gravação fica no espaço de trabalho do IndexOne dessa organização, onde as pessoas que ela autorizar podem abri-la." },
      storage: { title: "Por quanto tempo fica guardado", body: "A organização decide por quanto tempo mantém a gravação no espaço de trabalho dela. Por quanto tempo o IndexOne guarda os dados está descrito na política de privacidade do IndexOne." },
    },
    policyLink: "Política de privacidade do IndexOne (em inglês)",
    rights: {
      title: "Você pode se opor, ver seus dados e pedir que sejam apagados.",
      lead: "Esses direitos vêm do RGPD. Exerça-os primeiro junto à organização que enviou o bot, porque é ela que decide sobre a gravação.",
      items: {
        object: { title: "Oposição", body: "Você pode se opor à gravação. Durante a chamada, peça ao anfitrião que remova o bot ou saia da chamada. Depois, diga à organização que você se opõe ao uso da gravação." },
        access: { title: "Acesso", body: "Você pode perguntar à organização se ela tem uma gravação ou transcrição com a sua participação e pedir uma cópia." },
        erasure: { title: "Eliminação", body: "Você pode pedir à organização que apague a gravação ou as partes da transcrição que dizem respeito a você." },
        complaint: { title: "Reclamação", body: "Você pode apresentar uma reclamação a uma autoridade de controle de proteção de dados, por exemplo no país da UE onde você mora ou trabalha. Na Polônia, é o Presidente do Escritório de Proteção de Dados Pessoais (UODO)." },
      },
    },
    steps: {
      title: "Como exercer seus direitos",
      items: [
        { title: "Durante a reunião", body: "Peça ao anfitrião que remova o bot ou saia da chamada. Você não precisa dar um motivo." },
        { title: "Depois da reunião", body: "Escreva para a pessoa que organizou a reunião ou para a organização que aparece no nome do bot. Cabe a ela responder ao seu pedido." },
        { title: "Se não conseguir falar com eles", body: "Escreva para o IndexOne usando os contatos da política de privacidade do IndexOne e diga de qual reunião se trata. O IndexOne encaminhará seu pedido à organização." },
      ],
    },
    note: "Esta página descreve o bot do IndexOne de forma geral. A organização que o enviou pode ter um aviso de privacidade próprio, com mais detalhes; peça a ela.",
  },
  cta: {
    title: 'Experimente na sua próxima chamada.',
    compare: 'Comparar planos',
    brew: 'Prefere o Homebrew?',
    brewCopy: 'Copiar o comando',
    signup: 'Criar uma conta gratuita',
    legacyHtml: 'Usa a versão 2.8.0 ou anterior? A verificação de atualizações dela não consegue mais nos alcançar. Baixe a <a href="{download}">versão mais recente</a> uma vez e arraste para Aplicativos, substituindo a cópia antiga; sua biblioteca, gravações e configurações continuam onde estão. A partir da 2.9.0, o app encontra novas versões sozinho.',
  },
  footer: {
    product: 'Produto',
    resources: 'Recursos',
    legalHtml: '© {year} <a href="{authors}">MonoOne</a> · textos <a href="{license}">CC BY 4.0</a>',
    legalNav: 'Informações legais',
    terms: 'Termos de serviço (EN)',
    privacyPolicy: 'Política de privacidade (EN)',
    withdrawal: 'Direito de arrependimento (EN)',
    dpa: 'Acordo de tratamento de dados (EN)',
    meetingBot: 'Bot de reuniões: informações para participantes',
    contact: 'Contato com a MonoOne',
    support: 'Suporte do IndexOne',
    community: 'Perguntas e respostas',
  },
}

// The FAQ ends with the offer details shown on the pricing page.
content.faq.items.push(
  { question: content.offer.trialTitle, answer: content.offer.trial },
  { question: content.offer.meterTitle, answer: content.offer.meter },
  { question: content.offer.privacyTitle, answer: content.offer.privacy },
  { question: "Quem paga Team?", answer: content.offer.team },
  ...content.privacy.lifecycle.items.map(item => ({ question: item.title, answer: item.body })),
)

export default content

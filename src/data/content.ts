export interface LearningTopic {
  id: number;
  title: string;
  description: string;
  icon:
    | 'brain'
    | 'database'
    | 'zap'
    | 'repeat'
    | 'sparkles'
    | 'layout'
    | 'calendar'
    | 'laptop'
    | 'target'
    | 'compass';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HERO_DIFFERENTIALS = [
  'Métodos científicos',
  'Aprendizagem mais eficiente',
  'Estratégias de memorização',
] as const;

export const PASSIVE_VS_ACTIVE = {
  passive: {
    label: 'Estudo Passivo',
    summary: 'Recebe o conteúdo sem interação cognitiva real.',
    points: [
      'Leitura corrida e releitura mecânica do mesmo texto.',
      'Cópia literal do quadro ou livro sem processamento.',
      'Assistir a aulas sem questionar, sintetizar ou testar.',
      'Sensação falsa de domínio (ilusão de competência) seguida de esquecimento rápido.',
    ],
  },
  active: {
    label: 'Estudo Ativo',
    summary: 'Coloca o estudante como protagonista da construção da memória.',
    points: [
      'Interação direta com o conteúdo por meio de perguntas e síntese própria.',
      'Evocação ativa (Active Recall) e explicação simples (Técnica de Feynman).',
      'Revisões estratégicas distribuídas ao longo do tempo (Repetição Espaçada).',
      'Consolidação na memória de longo prazo e maior capacidade de resolver problemas.',
    ],
  },
} as const;

export const LEARNING_TOPICS: LearningTopic[] = [
  {
    id: 1,
    title: 'Neurociência e aprendizagem',
    description:
      'Como o cérebro processa, organiza e consolida novas informações a partir da plasticidade neural.',
    icon: 'brain',
  },
  {
    id: 2,
    title: 'Funcionamento da memória',
    description:
      'A diferença prática entre memória de trabalho, curta duração e longa duração — e como transferir conteúdo entre elas.',
    icon: 'database',
  },
  {
    id: 3,
    title: 'Técnicas de estudo ativo',
    description:
      'Pré-aula, leitura preparatória, anotação inteligente, estudo reverso, Active Recall e Técnica de Feynman.',
    icon: 'zap',
  },
  {
    id: 4,
    title: 'Repetição espaçada',
    description:
      'Como vencer a Curva do Esquecimento com revisões programadas em intervalos estratégicos.',
    icon: 'repeat',
  },
  {
    id: 5,
    title: 'Técnicas de memorização',
    description:
      'Uso de mnemônicos, associações visuais, mapas mentais, flashcards e carga emocional positiva.',
    icon: 'sparkles',
  },
  {
    id: 6,
    title: 'Método Cornell',
    description:
      'Sistema estruturado em palavras-chave, notas e resumo para transformar anotações em ferramenta de revisão.',
    icon: 'layout',
  },
  {
    id: 7,
    title: 'Organização e planejamento dos estudos',
    description:
      'Estruturação de blocos diários e cronograma semanal equilibrando conteúdo novo, tarefas e revisão.',
    icon: 'calendar',
  },
  {
    id: 8,
    title: 'Aplicativos e ferramentas para potencializar a aprendizagem',
    description:
      'Como utilizar softwares como Anki, RemNote, Notion e anotações digitais a favor da retenção.',
    icon: 'laptop',
  },
  {
    id: 9,
    title: 'Estratégias para estudar com mais eficiência',
    description:
      'Leituras intercaladas (Interleaving), Técnica Pomodoro e pausas estratégicas para manter o foco sem exaustão.',
    icon: 'target',
  },
  {
    id: 10,
    title: 'Plano de desenvolvimento de hábitos de estudo',
    description:
      'Mindset de crescimento, motivação e passos práticos para transformar técnica em rotina consistente.',
    icon: 'compass',
  },
];

export const BENEFITS = [
  {
    number: '01',
    title: 'Estratégias de aprendizagem mais eficientes',
    description:
      'Substitua horas de releitura improdutiva por métodos baseados em como a memória humana realmente consolida conhecimento.',
  },
  {
    number: '02',
    title: 'Melhor organização dos estudos',
    description:
      'Estruture seu tempo com blocos definidos, anotações lógicas e clareza do que revisar em cada etapa da semana.',
  },
  {
    number: '03',
    title: 'Técnicas práticas de memorização',
    description:
      'Aplique Active Recall, flashcards, mapas mentais e repetição espaçada para lembrar do conteúdo quando mais precisar.',
  },
  {
    number: '04',
    title: 'Rotina de aprendizagem consistente',
    description:
      'Construa hábitos sustentáveis, com pausas estratégicas e foco intencional, evitando o esgotamento mental.',
  },
] as const;

export const PURCHASE_FLOW = [
  { step: '1', title: 'Acesso à página', detail: 'Conheça a proposta e os conteúdos do manual.' },
  { step: '2', title: 'Clique em comprar', detail: 'Direcionamento direto para o checkout externo seguro.' },
  { step: '3', title: 'Pagamento confirmado', detail: 'Processamento realizado pela plataforma Eduzz.' },
  { step: '4', title: 'Entrega automática', detail: 'Liberação imediata do arquivo PDF para download.' },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Como recebo meu e-book?',
    answer:
      'Após a confirmação do pagamento na plataforma de checkout (Eduzz), você receberá automaticamente por e-mail as instruções e o link de acesso para baixar o arquivo digital do e-book.',
  },
  {
    question: 'O download é imediato?',
    answer:
      'Para pagamentos aprovados na hora (como cartão de crédito ou Pix), a liberação acontece automaticamente logo após a confirmação. No caso de boleto bancário, o acesso é liberado após a compensação.',
  },
  {
    question: 'Posso ler pelo celular?',
    answer:
      'Sim. O arquivo é entregue em formato PDF padrão, compatível com celulares Android e iPhone, tablets e computadores, utilizando qualquer leitor de PDF comum.',
  },
  {
    question: 'Posso ler no Kindle?',
    answer:
      'Sim, é possível enviar o arquivo PDF para o seu Kindle pelo recurso oficial Send to Kindle (via e-mail ou aplicativo). Por ser um arquivo PDF com diagramação fixa, a visualização respeita as características e eventuais limitações desse formato em telas menores.',
  },
  {
    question: 'Preciso de internet para ler?',
    answer:
      'Não. Você precisa de conexão apenas para realizar o download inicial do arquivo. Depois de salvo no seu dispositivo, a leitura pode ser feita totalmente offline.',
  },
  {
    question: 'O livro pode ser impresso?',
    answer:
      'O arquivo PDF permite leitura e uso pessoal nos seus dispositivos. Caso opte por imprimir uma cópia para uso próprio de estudo, lembre-se de que a reprodução para terceiros ou distribuição não é permitida.',
  },
  {
    question: 'Como funciona a proteção do arquivo?',
    answer:
      'Quando configurado na plataforma de entrega, o PDF utiliza marca d’água individualizada (DRM Social) com os dados do comprador. Esse recurso não impede que você leia em seus dispositivos, mas identifica a origem da cópia para desestimular o compartilhamento indevido.',
  },
  {
    question: 'Posso compartilhar o arquivo com outras pessoas?',
    answer:
      'Não. A aquisição concede direito de uso pessoal e intransferível. A cópia, revenda, publicação ou distribuição não autorizada do material é proibida pela legislação de direitos autorais.',
  },
];

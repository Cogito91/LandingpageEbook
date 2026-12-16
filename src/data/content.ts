export interface LearningTopic {
  id: number;
  title: string;
  description: string;
  highlight: string;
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
    summary: 'Lê e copia sem processar de verdade.',
    points: [
      'Releitura mecânica e cópia literal sem reflexão.',
      'Aulas assistidas sem questionar ou testar o conteúdo.',
      'Ilusão de domínio seguida de esquecimento rápido.',
    ],
  },
  active: {
    label: 'Estudo Ativo',
    summary: 'Transforma estudo em memória duradoura.',
    points: [
      'Evocação ativa (Active Recall) e Técnica de Feynman.',
      'Revisões estratégicas com Repetição Espaçada.',
      'Consolidação na memória de longo prazo.',
    ],
  },
} as const;

export const LEARNING_TOPICS: LearningTopic[] = [
  {
    id: 1,
    title: 'Neurociência e aprendizagem',
    description: 'Como o cérebro filtra e grava o que realmente importa.',
    highlight: 'Quem entende como o cérebro aprende para de estudar no escuro.',
    icon: 'brain',
  },
  {
    id: 2,
    title: 'Funcionamento da memória',
    description: 'O caminho para sair do esquecimento rápido e fixar conteúdos.',
    highlight: 'Memorizar não é força bruta — é enviar o sinal certo para o lugar certo.',
    icon: 'database',
  },
  {
    id: 3,
    title: 'Estudo ativo na prática',
    description: 'Como transformar leitura passiva em raciocínio ativo.',
    highlight: 'Passar o olho cansa; provocar o cérebro transforma leitura em domínio.',
    icon: 'zap',
  },
  {
    id: 4,
    title: 'Ritmo de revisões',
    description: 'O momento certo para revisar antes que o conteúdo apague.',
    highlight: 'Estudar uma vez acende a ideia; revisar no ponto exato torna permanente.',
    icon: 'repeat',
  },
  {
    id: 5,
    title: 'Estratégias de retenção',
    description: 'Gatilhos mentais e associações para lembrar sob pressão.',
    highlight: 'O cérebro lembra do que cria imagem e conexão — nunca de texto solto.',
    icon: 'sparkles',
  },
  {
    id: 6,
    title: 'Anotação estratégica',
    description: 'Um modelo de página que transforma resumos em revisão rápida.',
    highlight: 'Suas anotações devem acelerar a revisão, não virar outro livro para reler.',
    icon: 'layout',
  },
  {
    id: 7,
    title: 'Planejamento semanal',
    description: 'Como distribuir matérias e revisões sem se perder na rotina.',
    highlight: 'Constância vence maratona: um plano leve supera horas sem direção.',
    icon: 'calendar',
  },
  {
    id: 8,
    title: 'Recursos digitais',
    description: 'Ferramentas selecionadas para acelerar sua organização e retenção.',
    highlight: 'Use a tecnologia para automatizar revisões, não para distrair seu foco.',
    icon: 'laptop',
  },
  {
    id: 9,
    title: 'Foco e produtividade',
    description: 'Como render mais em menos tempo sem exaustão mental.',
    highlight: 'Menos horas travado na mesa, mais clareza mental e rendimento real.',
    icon: 'target',
  },
  {
    id: 10,
    title: 'Consistência de hábitos',
    description: 'O passo a passo para manter disciplina até nos dias difíceis.',
    highlight: 'Motivação oscila; um sistema simples mantém você evoluindo todos os dias.',
    icon: 'compass',
  },
];

export const BENEFITS = [
  {
    number: '01',
    title: 'Aprendizagem mais eficiente',
    description: 'Troque horas de releitura por métodos alinhados à memória humana.',
  },
  {
    number: '02',
    title: 'Organização clara',
    description: 'Saiba exatamente o que estudar e quando revisar na semana.',
  },
  {
    number: '03',
    title: 'Memorização prática',
    description: 'Aplique Active Recall, flashcards e repetição espaçada no dia a dia.',
  },
  {
    number: '04',
    title: 'Rotina consistente',
    description: 'Mantenha o foco com pausas estratégicas e sem esgotamento.',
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
      'Após confirmar o pagamento na Eduzz, você recebe automaticamente por e-mail o link para baixar o PDF.',
  },
  {
    question: 'O download é imediato?',
    answer:
      'Sim para Pix e cartão de crédito. No boleto, a liberação ocorre após a compensação bancária.',
  },
  {
    question: 'Posso ler pelo celular?',
    answer:
      'Sim. O PDF abre normalmente em celulares Android, iPhone, tablets e computadores.',
  },
  {
    question: 'Posso ler no Kindle?',
    answer:
      'Sim, enviando o PDF pelo recurso Send to Kindle (considerando o formato fixo do PDF em telas menores).',
  },
  {
    question: 'Preciso de internet para ler?',
    answer:
      'Não. Só é necessário internet para o download inicial; depois você lê offline.',
  },
  {
    question: 'O livro pode ser impresso?',
    answer:
      'Sim, para uso pessoal de estudo. A reprodução ou distribuição para terceiros não é permitida.',
  },
  {
    question: 'Como funciona a proteção do arquivo?',
    answer:
      'Quando ativo na entrega, o PDF recebe marca d’água individualizada (DRM Social) com os dados do comprador.',
  },
  {
    question: 'Posso compartilhar o arquivo com outras pessoas?',
    answer:
      'Não. A licença é pessoal e intransferível, protegida por direitos autorais.',
  },
];

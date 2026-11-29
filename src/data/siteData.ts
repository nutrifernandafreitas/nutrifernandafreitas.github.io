import heroImage from '../assets/images/hero_viver_bem_1795928544718.jpg';
import methodImage from '../assets/images/metodo_acolhimento_editorial_1795928545946.jpg';
import onlineImage from '../assets/images/atendimento_online_espaco_1795928545605.jpg';

export type PlanId = 'prata' | 'ouro' | 'diamante';

export interface MethodStage {
  id: 1 | 2 | 3;
  number: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  objective: string;
  highlights: string[];
}

export interface MethodExpectation {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  focusLabel: string;
  planContext: string;
  quote: string;
}

export interface PlanItem {
  id: PlanId;
  name: string;
  subtitle: string;
  priceCash: string;
  priceInstallment?: string;
  valueNote?: string;
  highlighted?: boolean;
  highlightNote?: string;
  features: string[];
  excludedFeatures?: string[];
}

export interface OnlineStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const NUTRITIONIST_PROFILE = {
  brandName: 'Nutricionista Fernanda Freitas',
  methodName: 'Método Viver Bem',
  professionalTitle: 'Nutricionista',
  name: 'Fernanda Freitas',
  crn: 'CRN-3 96784/P',
  location: 'São Paulo/SP · Atendimento 100% Online',
  specialty: 'Saúde da Mulher · Comportamento Alimentar · Sem dietas restritivas',
  whatsappNumber: '5511930578208',
  whatsappFormatted: '(11) 93057-8208',
  instagramHandle: '@fernandafreitass_nutri',
  instagramUrl: 'https://www.instagram.com/fernandafreitass_nutri/',
  signatureText: 'Será um prazer ser sua nutri definitiva',
  aboutParagraphs: [
    'Olá! Meu nome é Fernanda Freitas e sou nutricionista. Tenho descoberto a cada atendimento o quanto é especial fazer parte da história de cada paciente e contribuir para uma relação mais leve com a alimentação.',
    'Minha maior motivação é te mostrar que você não precisa viver de dieta, mas construir uma relação de equilíbrio, respeito e leveza com a comida e com o seu corpo.',
    'Acredito que a nutrição vai além da ciência: ela também é afeto, acolhimento e cuidado. Por isso, você nunca me verá sendo punitiva ou incentivando restrições, mas sim ensinando o equilíbrio, respeitando sua rotina, suas preferências e os momentos que também fazem parte da vida.',
    'No meu acompanhamento, você é parte ativa do processo. Te ouvir, acolher sua individualidade e caminhar ao seu lado são essenciais para mim.',
  ],
};

export const WHATSAPP_CONVERSATION_MESSAGE =
  'Olá, Fernanda! Gostaria de conversar sobre como funciona o Método Viver Bem antes de decidir se vou escolher algum plano.';

export const WHATSAPP_CONVERSATION_URL = `https://wa.me/${NUTRITIONIST_PROFILE.whatsappNumber}?text=${encodeURIComponent(
  WHATSAPP_CONVERSATION_MESSAGE
)}`;

export const SITE_IMAGES = {
  hero: heroImage,
  about: `${import.meta.env.BASE_URL}assets/aistudio/1000349908_ede1a641.jpg`,
  method: methodImage,
  online: onlineImage,
};

export const METHOD_INTRO =
  'Eu não vou fazer você viver de mais uma dieta, nem se prender a protocolos rígidos. Meu atendimento é 100% online e flexível para caminharmos conforme for melhor para você, ensinando a viver melhor consigo mesma e com a sua alimentação.';

export const METHOD_STAGES: MethodStage[] = [
  {
    id: 1,
    number: '01',
    title: 'Conhecimento',
    subtitle: 'Escuta profunda sobre você, sua rotina e sua história alimentar',
    paragraphs: [
      'A primeira fase é dedicada a conhecer você e sua história. Antes da nossa primeira consulta, você receberá um questionário pré-consulta para que eu possa entender suas principais demandas, hábitos e dificuldades.',
      'No nosso primeiro atendimento online, vamos aprofundar esse conhecimento, explorando sua história alimentar, sua relação com a comida, seus comportamentos, sua rotina e seu histórico de saúde. Também analisaremos seus exames, caso tenha, e utilizaremos fotografias registradas diretamente no aplicativo para complementar nossa avaliação.',
    ],
    objective:
      'O objetivo é entender você além do que come, identificando os fatores que influenciam sua relação com a comida.',
    highlights: [
      'Questionário pré-consulta individualizado',
      'Análise de exames laboratoriais',
      'Registro fotográfico no aplicativo',
      'Mapeamento da rotina e história alimentar',
    ],
  },
  {
    id: 2,
    number: '02',
    title: 'Acolhimento',
    subtitle: 'Construção de uma alimentação consciente, flexível e possível',
    paragraphs: [
      'Nesta fase, vamos trabalhar juntos os desafios, dificuldades e comportamentos que influenciam sua relação com a comida. O foco é desenvolver uma alimentação mais consciente, flexível e possível dentro da sua realidade.',
      'Ao longo dos nossos encontros, vou te orientar e oferecer ferramentas para reconhecer seus padrões alimentares, compreender seus gatilhos e construir novas estratégias, sem culpa, cobranças ou dietas restritivas.',
    ],
    objective:
      'O objetivo é que você desenvolva autonomia e confiança para fazer escolhas alimentares mais conscientes e sustentáveis.',
    highlights: [
      'Reconhecimento de gatilhos e padrões',
      'Estratégias gentis para a vida real',
      'Zero culpa e zero dietas restritivas',
      'Ferramentas práticas de comportamento',
    ],
  },
  {
    id: 3,
    number: '03',
    title: 'Ação',
    subtitle: 'Atitude prática, consolidação de hábitos e liberdade a longo prazo',
    paragraphs: [
      'Nesta fase, vamos colocar em prática tudo o que foi construído ao longo do acompanhamento. O foco é fortalecer sua autonomia, consolidar novos hábitos e desenvolver segurança para lidar com diferentes situações do dia a dia.',
      'Vamos acompanhar sua evolução, ajustar o que for necessário e trabalhar para que as mudanças façam sentido na sua rotina e sejam sustentáveis a longo prazo.',
    ],
    objective:
      'O objetivo é que você se sinta confiante para manter uma boa relação com a comida, sem depender de dietas ou regras rígidas.',
    highlights: [
      'Consolidação na rotina real',
      'Ajustes contínuos conforme evolução',
      'Segurança em eventos e imprevistos',
      'Autonomia alimentar definitiva',
    ],
  },
];

export const METHOD_EXPECTATIONS: MethodExpectation[] = [
  {
    number: '01',
    title: 'Plano Alimentar personalizado e didático',
    description:
      'Em todas as consultas montamos juntas um plano alimentar que te dê direção, 100% de acordo com sua rotina, hábitos e preferências, conversando também sobre as exceções e o equilíbrio.',
  },
  {
    number: '02',
    title: 'Avaliação Nutricional Completa',
    description:
      'Acompanhamento cuidadoso da sua evolução física, hábitos, exames laboratoriais e análise detalhada dos seus sinais e sintomas (como saúde intestinal, gástrica, energia e ciclo).',
  },
  {
    number: '03',
    title: 'Suplementação individualizada',
    description:
      'Junto com o seu plano alimentar, quando necessário, prescrevo uma suplementação direcionada para prevenção, cuidado de deficiências ou otimização dos seus resultados.',
  },
  {
    number: '04',
    title: 'Follow-up a cada 15 dias',
    description:
      'A cada 15 dias você recebe um questionário de acompanhamento para que eu entenda como está se sentindo e possa ajustar estratégias caso encontre qualquer dificuldade.',
  },
];

export const ONLINE_STEPS: OnlineStep[] = [
  {
    number: '01',
    title: 'Pré-consulta personalizada',
    description:
      'Antes do encontro, você preenche um questionário cuidadoso para chegarmos à consulta com foco total no que importa para você.',
  },
  {
    number: '02',
    title: 'Consulta por vídeo no conforto de casa',
    description:
      'Atendimento 100% online com tempo dedicado para ouvir sua história, avaliar seus exames e alinhar metas possíveis.',
  },
  {
    number: '03',
    title: 'Aplicativo e materiais de apoio',
    description:
      'Acesso ao seu plano alimentar individualizado, registro fotográfico de refeições e materiais educativos conforme o plano escolhido.',
  },
  {
    number: '04',
    title: 'Follow-up quinzenal e suporte no WhatsApp',
    description:
      'Você não caminha sozinha entre as consultas: seguimos em contato pelo WhatsApp e com check-ins quinzenais para celebrar avanços e ajustar a rota.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'massa-muscular',
    patientName: 'Paciente do Plano Ouro',
    focusLabel: 'Ganho de massa muscular',
    planContext: 'Acompanhamento Plano Ouro',
    quote:
      'Buscava ganhar massa muscular e, com o Plano Ouro, consegui alcançar o meu objetivo com leveza e constância, sem abrir mão da minha rotina.',
  },
  {
    id: 'obesidade',
    patientName: 'Paciente semestral',
    focusLabel: 'Saída da obesidade e relação com a comida',
    planContext: 'Acompanhamento Semestral',
    quote:
      'Queria sair da obesidade e, durante o acompanhamento semestral, conquistei esse objetivo e também transformei a minha relação com a comida.',
  },
  {
    id: 'compulsao',
    patientName: 'Paciente em acompanhamento',
    focusLabel: 'Compulsão alimentar',
    planContext: 'Comportamento Alimentar · -4 kg',
    quote:
      'Buscava vencer a compulsão alimentar e conquistei avanços importantes, além de eliminar 4 kg durante o processo.',
  },
  {
    id: 'recuperacao',
    patientName: 'Paciente do Método Viver Bem',
    focusLabel: 'Recuperação da relação com a comida',
    planContext: 'Cuidado em comportamento restritivo',
    quote:
      'Queria compreender por que não conseguia me desvencilhar da anorexia e dos comportamentos restritivos. Com o Método Viver Bem, encontrei um caminho de cuidado e recuperação.',
  },
];

export const TESTIMONIALS_DISCLAIMER =
  'Cada processo é único. Resultados individuais não representam garantias de resultados futuros.';

export const PLAN_MOMENT_GUIDE = {
  question: 'Qual plano é melhor para o meu momento: Prata, Ouro ou Diamante?',
  answer:
    'O Plano Prata é ideal para uma primeira avaliação e direcionamento inicial. Já os planos Ouro (3 consultas) e Diamante (6 consultas com diário alimentar no app, kit de boas-vindas e bate-papo próximo) permitem atravessar as três etapas do Método Viver Bem com acompanhamento contínuo.',
};

export const PLANS: PlanItem[] = [
  {
    id: 'prata',
    name: 'Plano Prata',
    subtitle: 'Ideal para uma primeira avaliação e direcionamento inicial',
    priceCash: 'R$ 400,00',
    valueNote: 'Atendimento pontual · Sem acompanhamento contínuo',
    features: [
      'Avaliação nutricional',
      '1 consulta online individual',
      '1 plano alimentar personalizado',
      'Orientação de suplementação',
      'Suporte pontual no WhatsApp',
    ],
    excludedFeatures: [
      'Sem acompanhamento contínuo das 3 etapas',
      'Sem ebook de receitas e guias práticos',
      'Sem comunidade e vídeos educativos',
    ],
  },
  {
    id: 'ouro',
    name: 'Plano Ouro',
    subtitle: '3 consultas para atravessar as três etapas do Método Viver Bem com acompanhamento contínuo',
    priceCash: 'R$ 1.000,00',
    priceInstallment: '3x de R$ 340,00',
    valueNote: 'Equivale a R$ 333,33 por consulta + materiais completos',
    highlighted: true,
    highlightNote: 'Mais procurado',
    features: [
      '3 consultas online',
      '3 planos alimentares atualizados',
      'Ebook de receitas',
      'Guia de medidas caseiras',
      'Guia de Suplementação',
      'Suporte no WhatsApp',
      'Vídeos educativos',
      'Comunidade no WhatsApp',
    ],
  },
  {
    id: 'diamante',
    name: 'Plano Diamante',
    subtitle: '6 consultas com diário alimentar no app, kit de boas-vindas e bate-papo próximo nas três etapas',
    priceCash: 'R$ 1.600,00',
    priceInstallment: '6x de R$ 275,00',
    valueNote: 'Equivale a R$ 266,67 por consulta · Melhor custo-benefício',
    highlighted: true,
    highlightNote: 'Mais completo',
    features: [
      '6 consultas online',
      '4 planos alimentares atualizados',
      'Ebook de receitas',
      'Guia de medidas caseiras',
      'Orientação de Suplementação',
      'Suporte no WhatsApp',
      'Vídeos educativos',
      'Comunidade no WhatsApp',
      'App de diário alimentar',
      'Kit de boas-vindas',
      'Bate-papo com a nutri',
    ],
  },
];

export interface PlanComparisonRow {
  label: string;
  prata: string | boolean;
  ouro: string | boolean;
  diamante: string | boolean;
}

export const PLAN_COMPARISON_ROWS: PlanComparisonRow[] = [
  { label: 'Consultas online individuais', prata: '1 consulta', ouro: '3 consultas', diamante: '6 consultas' },
  { label: 'Planos alimentares personalizados', prata: '1 plano', ouro: '3 planos', diamante: '4 planos' },
  { label: 'Avaliação nutricional completa', prata: true, ouro: true, diamante: true },
  { label: 'Suplementação individualizada', prata: 'Orientação', ouro: 'Guia completo', diamante: 'Orientação' },
  { label: 'Suporte no WhatsApp', prata: true, ouro: true, diamante: true },
  { label: 'Ebook de receitas', prata: false, ouro: true, diamante: true },
  { label: 'Guia de medidas caseiras', prata: false, ouro: true, diamante: true },
  { label: 'Vídeos educativos', prata: false, ouro: true, diamante: true },
  { label: 'Comunidade no WhatsApp', prata: false, ouro: true, diamante: true },
  { label: 'App de diário alimentar', prata: false, ouro: false, diamante: true },
  { label: 'Kit de boas-vindas', prata: false, ouro: false, diamante: true },
  { label: 'Bate-papo com a nutri', prata: false, ouro: false, diamante: true },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Como funciona o atendimento 100% online na prática?',
    answer:
      'Após confirmar seu horário pelo WhatsApp, você recebe o questionário pré-consulta e o link da sala de vídeo. No dia combinado, conversamos com calma sobre sua rotina, comportamento alimentar e exames, e todo o seu material fica disponível digitalmente.',
  },
  {
    question: 'Você passa dietas restritivas ou corta grupos alimentares?',
    answer:
      'Não. Meu trabalho é fundamentado no comportamento alimentar e na saúde da mulher sem dietas restritivas. Trabalhamos flexibilidade, autonomia e prazer ao comer, respeitando sua realidade e objetivos clínicos.',
  },
  {
    question: 'E se eu não tiver exames recentes antes da primeira consulta?',
    answer:
      'Não há problema. Caso já possua exames realizados nos últimos meses, avaliamos juntos logo no início. Se for necessário solicitar ou atualizar algum marcador, fazemos essa orientação durante a consulta.',
  },
  {
    question: 'Como funcionam as fotografias registradas no aplicativo?',
    answer:
      'As fotos das refeições no aplicativo servem como ferramenta gentil de autoconhecimento, e não para julgamento ou contagem rígida de calorias. Elas ajudam a observar sinais de fome, saciedade, horários e contexto emocional.',
  },
  {
    question: 'Qual plano é melhor para o meu momento: Prata, Ouro ou Diamante?',
    answer:
      'O Plano Prata é ideal para uma primeira avaliação e direcionamento inicial. Já os planos Ouro (3 consultas) e Diamante (6 consultas com diário alimentar no app, kit de boas-vindas e bate-papo próximo) permitem atravessar as três etapas do Método Viver Bem com acompanhamento contínuo.',
  },
  {
    question: 'Preciso já ter escolhido um plano para falar com você no WhatsApp?',
    answer:
      'Não! Se ainda estiver em dúvida ou quiser entender melhor o Método Viver Bem antes de decidir se vai aderir ou não, basta clicar em conversar pelo WhatsApp ((11) 93057-8208) ou escolher a opção de conversa no formulário abaixo.',
  },
];

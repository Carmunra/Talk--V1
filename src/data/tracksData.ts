import { LearningGoal, ProficiencyLevel } from '../domain/types';
import type { LandingScenario } from '../context/LandingIntentContext';

export type TrackSlug = 'carreira-tech' | 'viagens' | 'conversacao' | 'do-zero' | 'kids';

export interface TrackModule {
  number: string;
  title: string;
  focus: string;
  topics: string[];
}

export interface TrackChallenge {
  promptEn: string;
  promptPt: string;
  options: { text: string; feedback: string; upgrade: string }[];
}

export interface TrackDefinition {
  slug: TrackSlug;
  label: string;
  shortLabel: string;
  badge: string;
  goal: LearningGoal;
  scenario: LandingScenario;
  targetLevel: ProficiencyLevel;
  levelRange: string;
  recommendedPlanName: string;
  recommendedLessons: number;
  headline: string;
  subheadline: string;
  description: string;
  heroImage: string;
  heroCaption: string;
  mascotImage: string;
  cardBg: string;
  galleryImages: { src: string; caption: string }[];
  bullets: string[];
  whoIsItFor: string[];
  modules: TrackModule[];
  challenge: TrackChallenge;
  faqs: { q: string; a: string }[];
}

export const TRACKS_DATA: TrackDefinition[] = [
  {
    slug: 'carreira-tech',
    label: 'Carreira & Tech',
    shortLabel: 'Carreira & Tech',
    badge: 'Executive & Tech English',
    goal: LearningGoal.Business,
    scenario: 'career',
    targetLevel: ProficiencyLevel.B2_Upper_Intermediate,
    levelRange: 'A2 a C2',
    recommendedPlanName: 'Constância',
    recommendedLessons: 8,
    headline: 'Inglês para reuniões globais, entrevistas técnicas e liderança internacional',
    subheadline:
      'Pare de recusar vagas ou ficar quieto em calls internacionais. Treine cenários reais da sua área 1:1 com professores especializados.',
    description:
      'Em vez de apostilas genéricas, você pratica apresentações, dailies, negociações e vocabulário real da sua área de atuação.',
    heroImage: '/media/lessons/lesson-tech-gaming.png',
    heroCaption: 'Material real: Level Up Your English — Tech, Games & Apps',
    mascotImage: '/media/mascots/mascot-career.png',
    cardBg: 'bg-[#dbeeff]',
    galleryImages: [
      { src: '/media/lessons/lesson-tech-gaming.png', caption: 'Leitura e debate de tecnologia' },
      { src: '/media/lessons/lesson-work-study.png', caption: 'Work & Study — Simple x Continuous' },
    ],
    bullets: [
      'Simulações de entrevistas e reuniões 1:1',
      'Vocabulário corporativo e de tecnologia atualizado',
      'Correção de pronúncia e clareza na fala executiva',
    ],
    whoIsItFor: [
      'Profissionais de tecnologia, produto, design e negócios trabalhando ou mirando vagas globais',
      'Quem lê documentação e e-mails bem, mas trava ao explicar ideias ao vivo em reuniões',
      'Quem tem entrevista internacional marcada e precisa treinar respostas estruturadas',
      'Líderes que precisam conduzir apresentações, negociações e feedbacks com clareza',
    ],
    modules: [
      {
        number: '01',
        title: 'Dailies, status updates & comunicação objetiva',
        focus: 'Clareza e concisão em reuniões rápidas',
        topics: [
          'Reportar progresso, bloqueios e próximos passos sem enrolação',
          'Expressões nativas de times ágeis e remotos',
          'Como pedir esclarecimentos educadamente sem perder autoridade',
        ],
      },
      {
        number: '02',
        title: 'Entrevistas técnicas e comportamentais (STAR)',
        focus: 'Confiança sob pressão em processos seletivos',
        topics: [
          'Estruturar cases de impacto, liderança e resolução de problemas',
          'Pitch pessoal de 2 minutos natural e convincente',
          'Simulações cronometradas com feedback detalhado de fala',
        ],
      },
      {
        number: '03',
        title: 'Apresentações, demos & defesa de ideias',
        focus: 'Persuasão e naturalidade executiva',
        topics: [
          'Conectivos para guiar stakeholders por dados e gráficos',
          'Responder perguntas difíceis de improviso (Q&A)',
          'Entonação e ritmo para soar seguro em vídeo',
        ],
      },
      {
        number: '04',
        title: 'Negociação, feedbacks & networking global',
        focus: 'Tom diplomático e vocabulário avançado',
        topics: [
          'Discordar com elegância e alinhar expectativas de prazo',
          'Small talk natural antes e depois das reuniões',
          'Revisão de e-mails e mensagens estratégicas',
        ],
      },
    ],
    challenge: {
      promptEn: "We're seeing a slight delay on the API integration. How should we communicate this to the client?",
      promptPt: 'Estamos vendo um pequeno atraso na integração da API. Como devemos comunicar isso ao cliente?',
      options: [
        {
          text: "Let's be transparent early and share an updated timeline with clear next steps.",
          feedback: 'Postura executiva impecável e inglês claro e natural.',
          upgrade: "Let's get ahead of it — we can share a revised ETA and our mitigation plan today.",
        },
        {
          text: 'I think we tell them tomorrow when we know more.',
          feedback: 'Compreensível, mas dá para deixar o tom mais colaborativo e profissional.',
          upgrade: "How about we flag it now and follow up tomorrow once we've confirmed the fix?",
        },
      ],
    },
    faqs: [
      {
        q: 'Posso trazer apresentações ou entrevistas reais da minha empresa para treinar?',
        a: 'Sim! Esse é um dos maiores diferenciais das aulas 1:1 da Talkê: seu professor adapta a aula ao seu roteiro, deck ou vaga específica.',
      },
      {
        q: 'Qual o ritmo recomendado para evoluir rápido no trabalho?',
        a: 'O plano Constância (8 aulas/mês — 2x por semana) ou Intensivo (12 aulas/mês) entrega o melhor equilíbrio entre prática e assimilação.',
      },
    ],
  },
  {
    slug: 'viagens',
    label: 'Viagens & Exterior',
    shortLabel: 'Viagens',
    badge: 'Autonomia Global',
    goal: LearningGoal.Travel,
    scenario: 'travel',
    targetLevel: ProficiencyLevel.A2_Elementary,
    levelRange: 'A1 a B2',
    recommendedPlanName: 'Evolução',
    recommendedLessons: 6,
    headline: 'Viaje pelo mundo e converse com liberdade, sem depender de tradutor',
    subheadline:
      'Do embarque e imigração ao café na Europa: pratique diálogos reais de viagem e aproveite cada destino com tranquilidade.',
    description:
      'Domine situações reais de aeroporto, imigração, hotel, restaurantes, compras e imprevistos com prática guiada.',
    heroImage: '/media/lessons/lesson-travel-cover.png',
    heroCaption: 'Material real: Lesson 6 — Travel, Daily Life & Buying & Selling',
    mascotImage: '/media/mascots/mascot-travel.png',
    cardBg: 'bg-[#dcf5f7]',
    galleryImages: [
      { src: '/media/lessons/lesson-travel-cover.png', caption: 'Capa da aula real de Viagens' },
      { src: '/media/lessons/lesson-travel-goals.png', caption: 'Objetivos práticos de aeroporto, hotel e compras' },
    ],
    bullets: [
      'Diálogos práticos de embarque, hotel e compras',
      'Listening com sotaques variados do dia a dia',
      'Roteiro sob medida para a data da sua viagem',
    ],
    whoIsItFor: [
      'Quem tem viagem internacional marcada e quer chegar falando o essencial com segurança',
      'Quem já passou aperto na imigração, hotel ou restaurante e não quer repetir a experiência',
      'Viajantes que querem fazer amizades e conversar naturalmente fora do roteiro turístico',
      'Quem planeja intercâmbio ou temporada morando fora do Brasil',
    ],
    modules: [
      {
        number: '01',
        title: 'Aeroporto, conexões & imigração sem tensão',
        focus: 'Respostas rápidas e seguras na chegada',
        topics: [
          'Check-in, despacho de bagagem e assentos',
          'Perguntas reais de agentes de imigração e alfândega',
          'Como resolver voo atrasado ou mala extraviada',
        ],
      },
      {
        number: '02',
        title: 'Hotel, transporte & direções na cidade',
        focus: 'Mobilidade e autonomia total',
        topics: [
          'Check-in, pedidos especiais e resolução de problemas no quarto',
          'Metrô, táxi, aplicativos e compra de passagens',
          'Pedir e entender direções com naturalidade',
        ],
      },
      {
        number: '03',
        title: 'Restaurantes, cafés & compras',
        focus: 'Aproveitar a cultura local sem travar',
        topics: [
          'Fazer pedidos, restrições alimentares e conta',
          'Tamanhos, trocas, preços e negociação em lojas',
          'Expressões educadas que fazem toda diferença no atendimento',
        ],
      },
      {
        number: '04',
        title: 'Imprevistos, saúde & conversas espontâneas',
        focus: 'Segurança em qualquer situação',
        topics: [
          'Farmácia, seguro viagem e emergências simples',
          'Puxar assunto em passeios, eventos e cafés',
          'Simulado completo da sua próxima viagem',
        ],
      },
    ],
    challenge: {
      promptEn: 'Good evening! Welcome to the hotel. Do you have a reservation under your name?',
      promptPt: 'Boa noite! Bem-vindo ao hotel. Você tem uma reserva no seu nome?',
      options: [
        {
          text: "Yes, I booked a double room for three nights — here's my passport.",
          feedback: 'Excelente! Frase completa, educada e natural.',
          upgrade: "Hi! Yes, I have a reservation for three nights under my name. Here's my passport.",
        },
        {
          text: 'Yes, my name is Daniel, three days.',
          feedback: 'Funciona bem! Na aula expandimos para você lidar com perguntas extras do recepcionista.',
          upgrade: "Yes, it's under Daniel — checking in for three nights.",
        },
      ],
    },
    faqs: [
      {
        q: 'Minha viagem é daqui a 2 meses. Dá tempo de evoluir?',
        a: 'Com certeza! Montamos um roteiro intensivo focado exatamente nos cenários da sua viagem (destino, voos, hotel e passeios).',
      },
      {
        q: 'Preciso já saber inglês para fazer a trilha de Viagens?',
        a: 'Não! Atendemos do zero absoluto (A1) até quem já tem base e quer ganhar fluência nas conversas fora do Brasil.',
      },
    ],
  },
  {
    slug: 'conversacao',
    label: 'Destravar Conversação',
    shortLabel: 'Conversação',
    badge: 'Fluência Ativa',
    goal: LearningGoal.Conversation,
    scenario: 'conversation',
    targetLevel: ProficiencyLevel.B1_Intermediate,
    levelRange: 'A2 a C2',
    recommendedPlanName: 'Constância',
    recommendedLessons: 8,
    headline: 'Destrave a fala e pense em inglês sem traduzir tudo na cabeça',
    subheadline:
      '50 minutos inteiros de prática real com seu professor — sem dividir o tempo com uma turma e com correção gentil no momento certo.',
    description:
      'Ideal para quem já fez cursos tradicionais, lê bem, mas ainda trava ou traduz na cabeça na hora de responder.',
    heroImage: '/media/lessons/lesson-work-study.png',
    heroCaption: 'Material real: Lesson 13 — Work & Study',
    mascotImage: '/media/mascots/mascot-conversation.png',
    cardBg: 'bg-[#ffeadc]',
    galleryImages: [
      { src: '/media/lessons/lesson-work-study.png', caption: 'Prática guiada de estruturas naturais' },
      { src: '/media/lessons/lesson-present-continuous.png', caption: 'Diálogos situacionais e vocabulário' },
    ],
    bullets: [
      '50 minutos inteiros falando ao vivo com seu professor',
      'Phrasal verbs, conectivos e expressões naturais',
      'Feedback gentil sem quebrar seu raciocínio',
    ],
    whoIsItFor: [
      'Quem já estudou em escolas tradicionais, entende séries, mas trava na hora de falar',
      'Quem quer eliminar a vergonha de errar em um ambiente 1:1 acolhedor',
      'Quem quer manter o inglês afiado toda semana falando de temas interessantes',
      'Quem busca soar mais natural usando phrasal verbs e expressões reais',
    ],
    modules: [
      {
        number: '01',
        title: 'Quebrando a tradução mental',
        focus: 'Agilidade para responder sem travar',
        topics: [
          'Estruturas prontas (chunks) para ganhar tempo enquanto pensa',
          'Como contornar palavras esquecidas sem voltar ao português',
          'Temas leves do seu cotidiano para criar ritmo de fala',
        ],
      },
      {
        number: '02',
        title: 'Inglês real: phrasal verbs & conectivos',
        focus: 'Sair do inglês de livro didático',
        topics: [
          'Os 40 phrasal verbs mais usados em conversas reais',
          'Conectar ideias com fluidez (actually, by the way, turns out)',
          'Corrigir falsos cognatos clássicos de brasileiros',
        ],
      },
      {
        number: '03',
        title: 'Pronúncia, ritmo & entonação',
        focus: 'Falar com clareza e confiança',
        topics: [
          'Sons que mais geram confusão (TH, R, vogais curtas/longas)',
          'Connected speech para entender nativos falando rápido',
          'Feedback prático sem interromper sua linha de raciocínio',
        ],
      },
      {
        number: '04',
        title: 'Debates, histórias & opinião',
        focus: 'Conversas longas e espontâneas',
        topics: [
          'Contar histórias com naturalidade usando tempos verbais corretos',
          'Defender pontos de vista sobre cultura, carreira e atualidades',
          'Evolução contínua com troca livre de professores para novos sotaques',
        ],
      },
    ],
    challenge: {
      promptEn: 'What makes a movie or series really worth watching for you?',
      promptPt: 'O que faz um filme ou série realmente valer a pena assistir para você?',
      options: [
        {
          text: "I'm really into great storytelling and characters that actually feel real.",
          feedback: 'Super natural! "I’m really into..." e "actually feel real" dão ritmo de fluente.',
          upgrade: "For me, it's all about compelling storytelling and characters I can actually relate to.",
        },
        {
          text: 'I like when the story is good and surprises me in the end.',
          feedback: 'Muito claro! Vamos trocar "surprises me in the end" por expressões mais vivas.',
          upgrade: 'I love a gripping plot with a solid plot twist at the end.',
        },
      ],
    },
    faqs: [
      {
        q: 'Vou ficar com vergonha se travar no meio da frase?',
        a: 'De forma alguma. Como a aula é 100% individual, você tem um espaço seguro para testar, errar e tentar de novo no seu ritmo.',
      },
      {
        q: 'Posso escolher os assuntos das aulas de conversação?',
        a: 'Sim! Séries, tecnologia, finanças, esportes, viagens ou trabalho — o professor traz materiais sobre o que realmente te interessa.',
      },
    ],
  },
  {
    slug: 'do-zero',
    label: 'Começando do Zero',
    shortLabel: 'Do Zero',
    badge: 'Base A1–A2',
    goal: LearningGoal.BeginnerFoundation,
    scenario: 'conversation',
    targetLevel: ProficiencyLevel.A1_Beginner,
    levelRange: 'Iniciante absoluto (A1–A2)',
    recommendedPlanName: 'Evolução',
    recommendedLessons: 6,
    headline: 'Comece inglês do zero com acolhimento e fale já nas primeiras aulas',
    subheadline:
      'Sem pressão de turma correndo na sua frente. Um passo de cada vez, com material visual super limpo e atenção 100% voltada para você.',
    description:
      'Acompanhamento individual e acolhedor para você falar suas primeiras frases úteis já na semana 1.',
    heroImage: '/media/lessons/lesson-basic-places.png',
    heroCaption: 'Material real: Basic Course — Lesson 9 (To Go & Places)',
    mascotImage: '/media/mascots/mascot-beginner.png',
    cardBg: 'bg-[#dcf7e3]',
    galleryImages: [
      { src: '/media/lessons/lesson-basic-places.png', caption: 'Basic Course — Lesson 9' },
      { src: '/media/lessons/lesson-present-continuous.png', caption: 'Basic Course — Lesson 12' },
    ],
    bullets: [
      'Ritmo 100% adaptado à sua velocidade (sem turma correndo)',
      'Material visual limpo, intuitivo e fácil de revisar',
      'Progresso registrado a cada aula concluída',
    ],
    whoIsItFor: [
      'Quem nunca estudou inglês ou sente que esqueceu tudo o que viu na escola',
      'Quem tem receio de entrar em uma turma presencial e não acompanhar o ritmo',
      'Quem quer entender a lógica do idioma sem listas infinitas de regras gramaticais',
      'Quem precisa construir base segura para evoluir para viagens ou trabalho',
    ],
    modules: [
      {
        number: '01',
        title: 'Primeiras conversas & apresentações',
        focus: 'Perder o medo desde o dia 1',
        topics: [
          'Cumprimentos, apresentações e falar sobre você',
          'Verbo To Be na prática real (sem tabelas chatas)',
          'Pronúncia essencial para ser entendido com clareza',
        ],
      },
      {
        number: '02',
        title: 'Rotina, lugares & dia a dia',
        focus: 'Construir frases úteis com autonomia',
        topics: [
          'Verbos de rotina (to go, to live, to work, to buy)',
          'Falar sobre horários, família, gostos e cidade',
          'Perguntas simples para manter diálogos básicos',
        ],
      },
      {
        number: '03',
        title: 'Falando sobre o que está acontecendo & planos',
        focus: 'Present Continuous e futuro descomplicado',
        topics: [
          'Diferença prática entre rotina e momento atual',
          'Falar sobre viagens, compras e planos da semana',
          'Listening guiado com áudios claros e progressivos',
        ],
      },
      {
        number: '04',
        title: 'Passado & transição para autonomia (A2→B1)',
        focus: 'Contar experiências e histórias curtas',
        topics: [
          'Verbos regulares e irregulares mais usados no dia a dia',
          'Diálogos completos de situações cotidianas',
          'Revisão personalizada pronta para avançar ao intermediário',
        ],
      },
    ],
    challenge: {
      promptEn: 'Hi! Nice to meet you. Where do you live and what do you do?',
      promptPt: 'Oi! Prazer em conhecer você. Onde você mora e o que você faz?',
      options: [
        {
          text: 'Nice to meet you! I live in São Paulo and I work in marketing.',
          feedback: 'Perfeito! Claro, natural e direto ao ponto.',
          upgrade: 'Great to meet you too! I live in São Paulo and work in marketing.',
        },
        {
          text: 'Hello! I live in Brazil, I am student.',
          feedback: 'Ótimo começo! Em inglês sempre usamos "a/an" antes de profissões: "I am a student".',
          upgrade: "Hello! I'm from Brazil and I'm a student.",
        },
      ],
    },
    faqs: [
      {
        q: 'O professor fala português se eu não entender algo no começo?',
        a: 'Sim! Nos níveis iniciais o professor usa apoio estratégico em português para você nunca se sentir perdido, aumentando o inglês gradualmente.',
      },
      {
        q: 'Vou receber o material depois da aula para revisar?',
        a: 'Sim, os slides oficiais da Talkê ficam organizados para você revisar vocabulário, exemplos e exercícios no seu tempo.',
      },
    ],
  },
  {
    slug: 'kids',
    label: 'Kids & Teens',
    shortLabel: 'Kids & Teens',
    badge: 'Talkê Kids',
    goal: LearningGoal.BeginnerFoundation,
    scenario: 'conversation',
    targetLevel: ProficiencyLevel.A1_Beginner,
    levelRange: 'Crianças e jovens',
    recommendedPlanName: 'Constância',
    recommendedLessons: 8,
    headline: 'Inglês leve, ilustrado e envolvente para crianças e adolescentes',
    subheadline:
      'Aulas individuais de 50 minutos com material visual exclusivo, jogos de vocabulário e acompanhamento próximo junto aos responsáveis.',
    description:
      'Cartões ilustrados, histórias e prática leve no ritmo certo para cada idade, com acompanhamento próximo.',
    heroImage: '/media/lessons/lesson-kids.png',
    heroCaption: 'Material real: Talkê English Kids — School, Teaching & Kids',
    mascotImage: '/media/mascots/mascot-kids.png',
    cardBg: 'bg-[#fff3c4]',
    galleryImages: [
      { src: '/media/lessons/lesson-kids.png', caption: 'Talkê Kids — Cartões ilustrados e prática' },
      { src: '/media/lessons/lesson-tech-gaming.png', caption: 'Teens — Inglês com games, apps e tecnologia' },
    ],
    bullets: [
      'Material ilustrado exclusivo para o universo jovem',
      'Atenção 100% individual durante os 50 minutos',
      'Atendimento dedicado para responsáveis pelo WhatsApp',
    ],
    whoIsItFor: [
      'Pais que querem que os filhos aprendam inglês de verdade sem perder tempo no trânsito',
      'Crianças que se distraem fácil em turmas grandes e rendem muito mais no 1:1',
      'Adolescentes apaixonados por games, séries, música e tecnologia',
      'Famílias que buscam acompanhamento transparente da evolução pedagógica',
    ],
    modules: [
      {
        number: '01',
        title: 'Vocabulário visual & escola (Kids)',
        focus: 'Associação natural sem tradução chata',
        topics: [
          'Cartões ilustrados sobre escola, família, cores e hobbies',
          'Frases curtas praticadas em voz alta com leveza',
          'Jogos rápidos de memória e pronúncia',
        ],
      },
      {
        number: '02',
        title: 'Rotina, histórias & criatividade',
        focus: 'Construir confiança para falar em inglês',
        topics: [
          'Contar sobre o dia, animais, comidas e passeios',
          'Pequenas histórias interativas com perguntas guiadas',
          'Estímulo positivo para falar sem timidez',
        ],
      },
      {
        number: '03',
        title: 'Universo Teens: games, apps & cultura pop',
        focus: 'Engajamento real com temas que eles amam',
        topics: [
          'Leitura e conversa sobre jogos, tecnologia, vídeos e viagens',
          'Expressões modernas usadas no mundo real',
          'Reforço natural para o inglês da escola',
        ],
      },
      {
        number: '04',
        title: 'Acompanhamento com a família',
        focus: 'Transparência e evolução contínua',
        topics: [
          'Feedback claro sobre o progresso do aluno',
          'Materiais visuais organizados para revisão leve',
          'Atendimento próximo para responsáveis',
        ],
      },
    ],
    challenge: {
      promptEn: 'What is your favorite thing to do after school?',
      promptPt: 'Qual é a sua coisa favorita para fazer depois da escola?',
      options: [
        {
          text: 'I like playing video games and riding my bike with my friends!',
          feedback: 'Mandou super bem! Estrutura natural e cheia de vocabulário real.',
          upgrade: 'I love playing video games and hanging out with my friends after school!',
        },
        {
          text: 'I play games and watch YouTube.',
          feedback: 'Muito bom! Na aula expandimos as frases de forma divertida e natural.',
          upgrade: 'I usually play games and watch my favorite YouTube channels.',
        },
      ],
    },
    faqs: [
      {
        q: 'Como funciona o cadastro de menores na Talkê?',
        a: 'O atendimento para crianças e adolescentes é feito com acompanhamento do responsável. Fale com nossa equipe pelo WhatsApp para agendar a aula experimental.',
      },
      {
        q: 'As aulas são muito longas para crianças?',
        a: 'Os 50 minutos são divididos em blocos dinâmicos com slides ilustrados, conversas rápidas e atividades visuais para manter o foco o tempo todo.',
      },
    ],
  },
];

export function getTrackBySlug(slug: string | null | undefined): TrackDefinition | undefined {
  if (!slug) return undefined;
  return TRACKS_DATA.find((t) => t.slug === slug);
}

export function extractTrackSlugFromPath(pathname: string): TrackSlug | null {
  const match = pathname.match(/^\/trilhas\/([a-z0-9-]+)\/?$/i);
  if (!match) return null;
  const found = getTrackBySlug(match[1].toLowerCase());
  return found ? found.slug : null;
}

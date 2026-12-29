import { useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  Film,
  Layers,
  Pause,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { useLandingIntentOptional } from '../context/LandingIntentContext';

interface LessonInsight {
  label: string;
  note: string;
}

interface LessonSlide {
  id: string;
  category: 'Viagens' | 'Tech & Games' | 'Trabalho' | 'Fundamentos' | 'Kids';
  level: string;
  title: string;
  subtitle: string;
  image: string;
  insights: LessonInsight[];
}

const LESSON_SLIDES: LessonSlide[] = [
  {
    id: 'travel-cover',
    category: 'Viagens',
    level: 'A1–A2 · Viagens',
    title: 'Travel, Daily Life & Buying & Selling',
    subtitle: 'Vocabulário de aeroporto, hotel, compras e conversas reais de viagem.',
    image: '/media/lessons/lesson-travel-cover.png',
    insights: [
      {
        label: 'Foco prático imediato',
        note: 'Situações reais de embarque, hotel e compras praticadas em voz alta desde o minuto 1.',
      },
      {
        label: 'Associação visual',
        note: 'Estímulo visual limpo para você pensar direto em inglês, sem traduzir palavra por palavra.',
      },
      {
        label: 'Revisão guiada',
        note: 'Material salvo com vocabulário-chave e homework curto para fixar entre as aulas.',
      },
    ],
  },
  {
    id: 'travel-goals',
    category: 'Viagens',
    level: 'A1–A2 · Mapa da Aula',
    title: 'Metas claras em cada aula',
    subtitle: 'Todo material abre mostrando exatamente o que você vai dominar nos 50 minutos.',
    image: '/media/lessons/lesson-travel-goals.png',
    insights: [
      {
        label: 'Roteiro transparente',
        note: 'Você sabe exatamente quais situações e estruturas vai dominar ao final dos 50 minutos.',
      },
      {
        label: 'Speaking + Listening',
        note: 'Combinação de diálogos reais, escuta ativa e repetição guiada de pronúncia.',
      },
      {
        label: 'Homework sob medida',
        note: 'Mini-exercício de 10 minutos para manter o idioma vivo até o próximo encontro.',
      },
    ],
  },
  {
    id: 'tech-gaming',
    category: 'Tech & Games',
    level: 'A2–B1 · Personalizada',
    title: 'Level Up Your English — Tech, Games & Apps',
    subtitle: 'Exemplo real de aula criada sob medida para alunos de tecnologia e jogos.',
    image: '/media/lessons/lesson-tech-gaming.png',
    insights: [
      {
        label: 'Anotações reais em aula',
        note: 'O professor destaca palavras-chave e registra pronúncia e exemplos ao vivo no seu material.',
      },
      {
        label: 'Debate "What if...?"',
        note: 'Perguntas abertas para você criar argumentos reais em inglês sobre apps, jogos e carreira tech.',
      },
      {
        label: 'Vocabulário do seu mundo',
        note: 'Conteúdo alinhado ao que você realmente consome e usa no trabalho.',
      },
    ],
  },
  {
    id: 'work-study',
    category: 'Trabalho',
    level: 'Basic · Lesson 13',
    title: 'Work & Study — Simple x Continuous',
    subtitle: 'Comunicação prática para rotina profissional, e-mails e estudos.',
    image: '/media/lessons/lesson-work-study.png',
    insights: [
      {
        label: 'Simple x Continuous real',
        note: 'Diferença prática entre rotina ("I work on...") e projeto atual ("I’m working on...").',
      },
      {
        label: 'Diálogo no trabalho',
        note: 'Roleplay de situações reais de escritório e reuniões para ganhar velocidade na fala.',
      },
      {
        label: 'Drilling e pronúncia',
        note: 'Treino direcionado para eliminar vícios comuns de brasileiros.',
      },
    ],
  },
  {
    id: 'present-continuous',
    category: 'Fundamentos',
    level: 'Basic · Lesson 12',
    title: 'Places & Travel — Present Continuous',
    subtitle: 'Estrutura visual limpa com ícones, diálogos na estação e prática ativa.',
    image: '/media/lessons/lesson-present-continuous.png',
    insights: [
      {
        label: 'Vocabulário com ícones',
        note: 'Design limpo que facilita memorizar verbos essenciais (buy, drive, sell) sem decoreba.',
      },
      {
        label: 'Diálogo na estação',
        note: 'Prática guiada de deslocamento, passagens e conversas reais de viagem.',
      },
      {
        label: 'Evolução passo a passo',
        note: 'Material organizado por lição com registro do seu progresso.',
      },
    ],
  },
  {
    id: 'basic-places',
    category: 'Fundamentos',
    level: 'Basic · Lesson 9',
    title: 'Basic Course — To Go & Places',
    subtitle: 'Construção natural de frases do cotidiano para destravar desde o básico.',
    image: '/media/lessons/lesson-basic-places.png',
    insights: [
      {
        label: 'Go vs Goes sem decoreba',
        note: 'Uso natural de "go to the park" vs "go home" treinado em voz alta com exemplos do seu dia.',
      },
      {
        label: 'Didática acolhedora',
        note: 'Perfeito para quem está começando do zero ou retomando os estudos.',
      },
      {
        label: 'Pronto para revisar',
        note: 'Layout claro em alta resolução para consultar no computador ou celular.',
      },
    ],
  },
  {
    id: 'kids',
    category: 'Kids',
    level: 'Talkê Kids',
    title: 'School, Teaching & Kids',
    subtitle: 'Material ilustrado, lúdico e envolvente desenhado especialmente para jovens e crianças.',
    image: '/media/lessons/lesson-kids.png',
    insights: [
      {
        label: 'Cartões ilustrados',
        note: 'Associação visual lúdica que mantém a atenção e acelera a memorização.',
      },
      {
        label: 'Frases em contexto',
        note: 'Prática leve em voz alta conectada à rotina escolar da criança.',
      },
      {
        label: 'Atenção 100% individual',
        note: 'Ritmo respeitado do início ao fim dos 50 minutos.',
      },
    ],
  },
];

const VIDEO_CHAPTERS = [
  { label: 'Sala 1:1', time: 0 },
  { label: 'Viagens', time: 2.8 },
  { label: 'Tech & Games', time: 5.3 },
  { label: 'Trabalho', time: 7.8 },
  { label: 'Fundamentos', time: 10.3 },
];

const CATEGORIES = ['Todas', 'Viagens', 'Tech & Games', 'Trabalho', 'Fundamentos', 'Kids'] as const;

export function PersonalizedLessonsShowcase() {
  const ctx = useLandingIntentOptional();
  const [stageMode, setStageMode] = useState<'slides' | 'video'>('slides');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('Todas');
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [activeChapter, setActiveChapter] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const filtered =
    category === 'Todas'
      ? LESSON_SLIDES
      : LESSON_SLIDES.filter((slide) => slide.category === category);

  const safeIdx = Math.min(activeIdx, filtered.length - 1);
  const current = filtered[safeIdx] || LESSON_SLIDES[0];

  const whatsappUrl = ctx
    ? ctx.buildWhatsappUrl(
        `Olá! Vi o material real "${current.title}" no site da Talkê e quero agendar minha aula experimental gratuita.`,
      )
    : 'https://wa.me/5511965802237';

  const toggleVideo = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setVideoPlaying(true);
    } else {
      el.pause();
      setVideoPlaying(false);
    }
  };

  const jumpToChapter = (idx: number, seconds: number) => {
    setStageMode('video');
    setActiveChapter(idx);
    window.setTimeout(() => {
      const el = videoRef.current;
      if (!el) return;
      el.currentTime = seconds;
      void el.play();
      setVideoPlaying(true);
    }, 30);
  };

  const prevSlide = () => {
    setStageMode('slides');
    setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
  };

  const nextSlide = () => {
    setStageMode('slides');
    setActiveIdx((i) => (i + 1) % filtered.length);
  };

  return (
    <section
      id="materiais"
      aria-label="Aulas personalizadas da Talkê"
      className="relative overflow-hidden border-y border-slate-800 bg-[#0c2340] py-20 text-white sm:py-24"
    >
      {/* Glow sutil de fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-[#0066F6]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#FB923C]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho + Seletor de Modo (Slides Reais vs Vídeo Tour) */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-1.5 text-xs font-extrabold text-sky-300">
              <Sparkles size={14} /> Materiais reais da Talkê
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Aulas personalizadas criadas para o seu mundo
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Explore os slides reais usados nas aulas 1:1 da Talkê — sem apostila genérica e já
              inclusos no seu plano.
            </p>
          </div>

          {/* Toggle limpo: Slides Reais | Vídeo Tour HD */}
          <div className="inline-flex self-start rounded-2xl border border-white/15 bg-white/[0.06] p-1.5 lg:self-auto">
            <button
              type="button"
              onClick={() => setStageMode('slides')}
              className={`inline-flex items-center gap-2 rounded-xl border-0 px-4 py-2 text-xs font-extrabold transition-all ${
                stageMode === 'slides'
                  ? 'bg-gradient-to-r from-[#0066F6] to-[#0098DB] text-white shadow-md'
                  : 'bg-transparent text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Layers size={14} /> Slides reais ({LESSON_SLIDES.length})
            </button>
            <button
              type="button"
              onClick={() => setStageMode('video')}
              className={`inline-flex items-center gap-2 rounded-xl border-0 px-4 py-2 text-xs font-extrabold transition-all ${
                stageMode === 'video'
                  ? 'bg-gradient-to-r from-[#F43F5E] to-[#FB923C] text-white shadow-md'
                  : 'bg-transparent text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Film size={14} /> Tour em vídeo HD
            </button>
          </div>
        </div>

        {/* Filtros de categoria (quando no modo Slides) */}
        {stageMode === 'slides' && (
          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setActiveIdx(0);
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition-all ${
                    active
                      ? 'border-0 bg-white text-[#0c2340] shadow-sm'
                      : 'border border-white/15 bg-white/[0.06] text-slate-200 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Palco Unificado 8 + 4 colunas (zero espaço vazio, zero texto obstruído) */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Esquerda (8 cols): Palco limpo do Slide ou Vídeo HD */}
          <div className="flex flex-col justify-between rounded-[2rem] border border-white/15 bg-[#08172b] p-4 shadow-2xl sm:p-5 lg:col-span-8">
            {stageMode === 'slides' ? (
              <>
                {/* Barra superior do palco (fora da imagem para não tampar nada!) */}
                <div className="mb-3 flex items-center justify-between gap-3 px-1">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-full bg-blue-600 px-3 py-1 text-[11px] font-extrabold text-white">
                      {current.level}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      Slide {safeIdx + 1} de {filtered.length}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20"
                  >
                    <Expand size={13} /> Ampliar tela cheia
                  </button>
                </div>

                {/* Imagem 100% limpa e nítida, sem pontos em cima do título */}
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#05101f]">
                  <img
                    src={current.image}
                    alt={`Material real da Talkê: ${current.title}`}
                    className="aspect-[16/10] w-full object-contain"
                  />
                </div>

                {/* Controles + Miniaturas limpas (sem barra de rolagem feia) */}
                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Slide anterior"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 p-0 text-white hover:bg-blue-600"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <div className="flex flex-1 gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {filtered.map((slide, idx) => {
                      const active = idx === safeIdx;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => setActiveIdx(idx)}
                          aria-label={`Ver slide ${slide.title}`}
                          className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-xl border-2 p-0 transition-all ${
                            active
                              ? 'border-sky-400 opacity-100 shadow-md shadow-sky-500/20'
                              : 'border-white/10 opacity-50 hover:opacity-90'
                          }`}
                        >
                          <img
                            src={slide.image}
                            alt={slide.title}
                            className="h-full w-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Próximo slide"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 p-0 text-white hover:bg-blue-600"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="mb-3 flex items-center justify-between gap-3 px-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/90 px-3 py-1 text-[11px] font-extrabold text-white">
                    <Film size={12} /> Tour visual em HD
                  </span>
                  <button
                    type="button"
                    onClick={toggleVideo}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20"
                  >
                    {videoPlaying ? <Pause size={13} /> : <Play size={13} />}
                    <span>{videoPlaying ? 'Pausar' : 'Reproduzir'}</span>
                  </button>
                </div>

                <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <video
                    ref={videoRef}
                    src="/media/talke-lessons-reel.mp4"
                    poster="/media/talke-hero-lesson.jpg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>

                {/* Capítulos clicáveis limpos */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                    Capítulos:
                  </span>
                  {VIDEO_CHAPTERS.map((chap, idx) => (
                    <button
                      key={chap.label}
                      type="button"
                      onClick={() => jumpToChapter(idx, chap.time)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                        activeChapter === idx
                          ? 'border-0 bg-sky-500 text-white'
                          : 'border border-white/15 bg-white/[0.06] text-slate-200 hover:bg-white/15'
                      }`}
                    >
                      {chap.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Direita (4 cols): Painel Editorial de Detalhes + Atalho para o Vídeo */}
          <div className="flex flex-col justify-between gap-5 rounded-[2rem] border border-white/15 bg-white/[0.05] p-6 backdrop-blur-xs lg:col-span-4">
            <div className="space-y-4">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300">
                  {stageMode === 'slides' ? `Categoria · ${current.category}` : 'Experiência Talkê'}
                </p>
                <h3 className="mt-1.5 text-xl font-extrabold leading-snug text-white">
                  {stageMode === 'slides' ? current.title : 'Por dentro das aulas 1:1 da Talkê'}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {stageMode === 'slides'
                    ? current.subtitle
                    : 'Veja como nossas aulas combinam conversa ao vivo no Google Meet com slides visuais desenhados para o seu objetivo.'}
                </p>
              </div>

              {/* Lista limpa de diferenciais pedagógicos do material */}
              <div className="space-y-3 border-t border-white/10 pt-4">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  Como o professor conduz este material:
                </p>
                {current.insights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5"
                  >
                    <p className="flex items-center gap-2 text-xs font-extrabold text-white">
                      <CheckCircle2 size={14} className="shrink-0 text-emerald-400" />
                      <span>{item.label}</span>
                    </p>
                    <p className="mt-1 pl-5 text-[11px] leading-relaxed text-slate-300">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 border-t border-white/10 pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-extrabold text-[#0c2340] no-underline shadow-md hover:bg-blue-50"
              >
                Quero uma aula assim <ArrowRight size={14} />
              </a>
              <button
                type="button"
                onClick={() => setStageMode(stageMode === 'slides' ? 'video' : 'slides')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-bold text-sky-200 hover:bg-white/15 hover:text-white"
              >
                {stageMode === 'slides' ? (
                  <>
                    <Play size={13} /> Assistir tour em vídeo HD
                  </>
                ) : (
                  <>
                    <Layers size={13} /> Voltar para os slides reais
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox em tela cheia */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${current.title}`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/20 bg-[#0c2340] p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between gap-4 px-2">
              <div>
                <span className="text-xs font-bold text-sky-300">{current.level}</span>
                <h3 className="text-base font-extrabold text-white">{current.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Fechar visualização"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 p-0 text-white hover:bg-white/20"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={current.image}
              alt={current.title}
              className="max-h-[75vh] w-full rounded-2xl bg-[#08172b] object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}

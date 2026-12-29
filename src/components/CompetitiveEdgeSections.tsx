import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Headphones,
  MessageCircle,
  PenTool,
} from 'lucide-react';
import { useLandingIntentOptional } from '../context/LandingIntentContext';
import { TRACKS_DATA, type TrackSlug } from '../data/tracksData';

/* ============================================================================
   1. NAVEGUE POR TRILHA — CARDS PASTÉIS COM PERSONAGENS 3D ORIGINAIS DA TALKÊ
   ============================================================================ */

export function ProfileTracksSection({
  minorsEnabled,
  onOpenTrack,
}: {
  minorsEnabled: boolean;
  onOpenTrack?: (slug: TrackSlug) => void;
}) {
  const ctx = useLandingIntentOptional();

  const handleOpen = (track: (typeof TRACKS_DATA)[number]) => {
    ctx?.setTrack(track.goal, track.label, track.scenario);
    ctx?.setPlan(track.recommendedPlanName, track.recommendedLessons);
    if (onOpenTrack) {
      onOpenTrack(track.slug);
    } else {
      window.location.href = `/trilhas/${track.slug}`;
    }
  };

  return (
    <section
      id="trilhas"
      aria-label="Navegue por trilha"
      className="border-b border-slate-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#1e265c] sm:text-4xl">
            Navegue por Trilha
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Encontre o que você procura e clique para explorar a página completa de cada trilha.
          </p>
        </div>

        {/* Grid de 5 cards pastéis com mascotes 3D saindo pelo topo */}
        <div className="mt-20 grid grid-cols-1 gap-x-5 gap-y-20 sm:grid-cols-2 lg:grid-cols-5">
          {TRACKS_DATA.map((track) => (
            <button
              key={track.slug}
              type="button"
              onClick={() => handleOpen(track)}
              className={`group relative flex flex-col justify-between rounded-[2rem] border-0 p-6 pt-28 text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-950/[0.08] ${track.cardBg}`}
            >
              {/* Personagem 3D original da Talkê saindo pelo topo do card */}
              <div className="pointer-events-none absolute -top-20 left-1/2 w-44 -translate-x-1/2">
                <img
                  src={track.mascotImage}
                  alt={`Personagem Talkê da trilha ${track.label}`}
                  className="h-44 w-44 object-contain drop-shadow-[0_14px_18px_rgba(12,35,64,0.16)] transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-105"
                />
              </div>

              {/* Botão circular branco com seta diagonal no canto superior direito */}
              <span
                aria-hidden="true"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1e265c] shadow-sm transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#0c2340] group-hover:text-white"
              >
                <ArrowUpRight size={18} />
              </span>

              <div>
                <h3 className="text-lg font-extrabold leading-snug text-[#1e265c]">
                  {track.label}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                  {track.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between pt-2 text-[11px] font-extrabold text-[#1e265c]/80">
                <span>{track.levelRange}</span>
                {track.slug === 'kids' && !minorsEnabled ? (
                  <span className="rounded-full bg-white/75 px-2 py-0.5 text-[10px]">
                    Via atendimento
                  </span>
                ) : (
                  <span className="underline decoration-[#1e265c]/30 group-hover:text-blue-700">
                    Ver trilha
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   2. AS 4 HABILIDADES NA PRÁTICA (SOLIDEZ PEDAGÓGICA + INTERAÇÃO)
   ============================================================================ */

const SKILLS_4 = [
  {
    id: 'speaking',
    name: 'Speaking',
    pt: 'Conversação',
    weight: '50% da aula',
    icon: MessageCircle,
    accent: 'text-blue-600 bg-blue-50',
    desc: 'Você fala desde o primeiro encontro em diálogos reais, entrevistas e simulações — sem dividir o microfone com uma turma.',
  },
  {
    id: 'listening',
    name: 'Listening',
    pt: 'Compreensão auditiva',
    weight: '25% da aula',
    icon: Headphones,
    accent: 'text-sky-600 bg-sky-50',
    desc: 'Treino de escuta com ritmo natural, expressões do cotidiano e diferentes sotaques para entender reuniões, séries e viagens.',
  },
  {
    id: 'reading',
    name: 'Reading',
    pt: 'Leitura aplicada',
    weight: '15% da aula',
    icon: BookOpen,
    accent: 'text-rose-600 bg-rose-50',
    desc: 'Artigos, scripts e textos curtos ligados à sua profissão e interesses para expandir vocabulário em contexto real.',
  },
  {
    id: 'writing',
    name: 'Writing',
    pt: 'Escrita prática',
    weight: '10% + homework',
    icon: PenTool,
    accent: 'text-emerald-600 bg-emerald-50',
    desc: 'E-mails, mensagens profissionais e resumos curtos corrigidos pelo seu professor para consolidar estruturas sem decoreba.',
  },
];

export function FourSkillsStrip() {
  const [selected, setSelected] = useState<string>('speaking');

  return (
    <div className="mt-10 rounded-[2rem] border border-slate-200/80 bg-[#f6fafe] p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Método completo
          </p>
          <h3 className="mt-1 text-2xl font-extrabold text-[#0c2340]">
            As 4 habilidades integradas em torno da sua fala
          </h3>
        </div>
        <span className="text-xs font-semibold text-slate-500">
          Clique em cada habilidade para ver como ela entra na aula
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SKILLS_4.map((skill) => {
          const Icon = skill.icon;
          const active = selected === skill.id;
          return (
            <button
              key={skill.id}
              type="button"
              onClick={() => setSelected(skill.id)}
              aria-pressed={active}
              className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                active
                  ? 'border-blue-500 bg-white shadow-lg shadow-blue-900/[0.06] ring-1 ring-blue-500/20'
                  : 'border-slate-200/80 bg-white/75 hover:border-blue-300 hover:bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className={`inline-flex rounded-xl p-2.5 ${skill.accent}`}>
                    <Icon size={18} />
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-600">
                    {skill.weight}
                  </span>
                </div>
                <p className="mt-4 text-base font-extrabold text-[#0c2340]">
                  {skill.name}{' '}
                  <span className="text-xs font-semibold text-slate-400">· {skill.pt}</span>
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{skill.desc}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   3. COMPARATIVO EDITORIAL: TALKÊ VS. ESCOLAS TRADICIONAIS DE FRANQUIA
   ============================================================================ */

const COMPARISON_ROWS = [
  {
    topic: 'Tempo real de fala',
    talke: '50 minutos 100% individuais (1:1) ao vivo no Google Meet — o foco inteiro é você.',
    traditional: 'Turmas com 8 a 15 alunos dividindo poucos minutos de fala ou vídeos gravados.',
  },
  {
    topic: 'Material didático',
    talke: 'Personalizado para o seu objetivo (Tech, Viagens, Trabalho, Kids) e já incluso.',
    traditional: 'Apostilas padronizadas iguais para todos, frequentemente cobradas à parte.',
  },
  {
    topic: 'Preço e matrícula',
    talke: 'Planos mensais transparentes na tela e zero taxa de matrícula.',
    traditional: 'Valores presenciais sob consulta, taxa de matrícula e contratos longos.',
  },
  {
    topic: 'Imprevistos na agenda',
    talke: 'Cancele até 24h antes sem perder o crédito; aulas não usadas acumulam por +1 ciclo.',
    traditional: 'Faltou no horário fixo da turma, perdeu a aula ou depende de reposição limitada.',
  },
  {
    topic: 'Escolha de professor',
    talke: 'Liberdade para testar e alternar professores verificados dentro do mesmo plano.',
    traditional: 'Professor fixo definido pela unidade, sem opção de troca por objetivo.',
  },
];

export function TalkeVsTraditionalSection() {
  const ctx = useLandingIntentOptional();
  const whatsappUrl = ctx
    ? ctx.buildWhatsappUrl(
        'Olá! Quero experimentar o formato 1:1 da Talkê com uma aula experimental gratuita.',
      )
    : 'https://wa.me/5511965802237';

  return (
    <section
      aria-label="Diferenciais da Talkê frente a escolas tradicionais"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
              Comparativo transparente
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0c2340] sm:text-4xl">
              Por que alunos migram de escolas tradicionais para a Talkê
            </h2>
            <p className="mt-3 text-base text-slate-600">
              A solidez pedagógica que você espera de uma escola séria, sem a burocracia das
              franquias nem o tempo perdido em turma lotada.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0c2340] px-5 py-3 text-xs font-extrabold text-white no-underline hover:bg-slate-800"
          >
            Testar na prática (grátis) <ArrowRight size={14} />
          </a>
        </div>

        <div className="mt-10 overflow-hidden rounded-[2rem] border border-slate-200/90 bg-white shadow-sm">
          {/* Cabeçalho desktop */}
          <div className="hidden grid-cols-12 border-b border-slate-200 bg-slate-50/90 px-6 py-4 text-xs font-extrabold uppercase tracking-wider md:grid">
            <div className="col-span-3 text-slate-500">Critério</div>
            <div className="col-span-5 text-blue-700">Talkê (1:1 Online)</div>
            <div className="col-span-4 text-slate-500">Escolas Tradicionais / Franquias</div>
          </div>

          <div className="divide-y divide-slate-100">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.topic}
                className="grid gap-3 px-6 py-5 transition-colors hover:bg-blue-50/20 md:grid-cols-12 md:items-center md:gap-6"
              >
                <div className="text-sm font-extrabold text-[#0c2340] md:col-span-3">
                  {row.topic}
                </div>
                <div className="flex items-start gap-2.5 rounded-2xl bg-blue-50/60 p-3.5 text-xs font-semibold leading-relaxed text-[#0c2340] md:col-span-5 md:bg-transparent md:p-0">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-500" />
                  <span>{row.talke}</span>
                </div>
                <div className="text-xs leading-relaxed text-slate-500 md:col-span-4">
                  <span className="mb-1 block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 md:hidden">
                    Escolas tradicionais:
                  </span>
                  {row.traditional}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

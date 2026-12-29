import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  GraduationCap,
  Sparkles,
  Star,
  UserCheck,
  Video,
} from 'lucide-react';
import { useLandingIntentOptional } from '../context/LandingIntentContext';

type ProfileTab = 'student' | 'teacher';

const INITIAL_HOMEWORK = [
  { id: 'hw1', label: 'Revisar 5 phrasal verbs da aula de reunião (wrap up, circle back...)', done: true },
  { id: 'hw2', label: 'Gravar áudio de 1 min apresentando o projeto atual', done: false },
  { id: 'hw3', label: 'Ler o slide "Work & Study — Lesson 13" antes de quarta-feira', done: false },
];

const INITIAL_SLOTS = [
  { id: 's1', day: 'Ter', time: '08:00', status: 'booked' as const, student: 'Rafael Costa' },
  { id: 's2', day: 'Ter', time: '19:00', status: 'open' as const, student: '' },
  { id: 's3', day: 'Qua', time: '19:00', status: 'booked' as const, student: 'Ana Paula' },
  { id: 's4', day: 'Qui', time: '09:00', status: 'open' as const, student: '' },
  { id: 's5', day: 'Sex', time: '12:00', status: 'open' as const, student: '' },
];

export function PlatformProfilesShowcase({
  onLogin,
  onOpenPlatform,
}: {
  onLogin: () => void;
  onOpenPlatform?: () => void;
}) {
  const ctx = useLandingIntentOptional();
  const [tab, setTab] = useState<ProfileTab>('student');
  const [homework, setHomework] = useState(INITIAL_HOMEWORK);
  const [slots, setSlots] = useState(INITIAL_SLOTS);

  const toggleHomework = (id: string) => {
    setHomework((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    );
  };

  const toggleSlot = (id: string) => {
    setSlots((prev) =>
      prev.map((slot) => {
        if (slot.id !== id || slot.status === 'booked') return slot;
        return { ...slot, status: slot.status === 'open' ? ('open' as const) : ('open' as const) };
      }),
    );
  };

  const [pausedSlots, setPausedSlots] = useState<Record<string, boolean>>({});
  const toggleOpenSlot = (id: string) => {
    setPausedSlots((prev) => ({ ...prev, [id]: !prev[id] }));
    toggleSlot(id);
  };

  const whatsappTeacherUrl =
    'https://wa.me/5511965802237?text=Ol%C3%A1!%20Sou%20professor(a)%20de%20ingl%C3%AAs%20e%20quero%20saber%20como%20ensinar%20na%20Talk%C3%AA.';
  const whatsappStudentUrl = ctx
    ? ctx.buildWhatsappUrl(
        'Olá! Vi a prévia do perfil do aluno na Talkê e quero agendar minha aula experimental gratuita.',
      )
    : 'https://wa.me/5511965802237';

  return (
    <section
      id="perfis"
      aria-label="Perfil do Aluno e do Professor na Talkê"
      className="border-y border-slate-200/80 bg-[#f6fafe] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho + Seletor de Aba (Aluno | Professor) */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
              Por dentro da plataforma
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0c2340] sm:text-4xl">
              Conheça o perfil do Aluno e do Professor
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Alterne entre as abas abaixo para explorar como funciona a rotina real dentro da
              Talkê — tudo organizado em um só lugar.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Alternar entre perfil do aluno e perfil do professor"
            className="inline-flex self-start rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'student'}
              onClick={() => setTab('student')}
              className={`inline-flex items-center gap-2 rounded-xl border-0 px-5 py-2.5 text-xs font-extrabold transition-all sm:text-sm ${
                tab === 'student'
                  ? 'bg-[#0c2340] text-white shadow-sm'
                  : 'bg-transparent text-slate-600 hover:bg-blue-50 hover:text-blue-700'
              }`}
            >
              <GraduationCap size={16} /> Perfil do Aluno
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'teacher'}
              onClick={() => setTab('teacher')}
              className={`inline-flex items-center gap-2 rounded-xl border-0 px-5 py-2.5 text-xs font-extrabold transition-all sm:text-sm ${
                tab === 'teacher'
                  ? 'bg-gradient-to-r from-[#0066F6] to-[#0284C7] text-white shadow-sm'
                  : 'bg-transparent text-slate-600 hover:bg-blue-50 hover:text-blue-700'
              }`}
            >
              <UserCheck size={16} /> Perfil do Professor
            </button>
          </div>
        </div>

        {/* ABA 1: PERFIL DO ALUNO */}
        {tab === 'student' && (
          <div className="mt-10 animate-talke-enter rounded-[2rem] border border-blue-200/80 bg-white p-6 shadow-xl shadow-blue-950/[0.05] sm:p-8">
            {/* Barra do Perfil do Aluno */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0066F6] to-[#0098DB] text-lg font-extrabold text-white shadow-md">
                  AP
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-extrabold text-[#0c2340]">Ana Paula Mendes</h3>
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-extrabold text-blue-700">
                      Nível {ctx?.intent.level || 'B1–B2'}
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700">
                      Plano {ctx?.intent.planName || 'Constância'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Objetivo ativo: {ctx?.intent.trackLabel || 'Carreira & Tech'} · 14 aulas
                    concluídas
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {onOpenPlatform && (
                  <button
                    type="button"
                    onClick={onOpenPlatform}
                    className="rounded-xl border-0 bg-[#0c2340] px-4 py-2 text-xs font-extrabold text-white hover:bg-slate-800"
                  >
                    Abrir Plataforma Completa
                  </button>
                )}
                <button
                  type="button"
                  onClick={onLogin}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-blue-300 hover:text-blue-700"
                >
                  Acessar minha conta
                </button>
                <a
                  href={whatsappStudentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0066F6] to-[#0284C7] px-4 py-2 text-xs font-extrabold text-white no-underline hover:from-blue-700 hover:to-sky-700"
                >
                  Começar como aluno <ArrowRight size={14} />
                </a>
              </div>
            </div>

            {/* Grid principal do Aluno */}
            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              {/* Próxima aula + Saldo */}
              <div className="space-y-5 lg:col-span-5">
                <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-[#eaf4fd] via-white to-white p-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-blue-700">
                      <Calendar size={14} /> Próxima aula ao vivo
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-800">
                      Confirmada
                    </span>
                  </div>
                  <p className="mt-3 text-xl font-extrabold text-[#0c2340]">
                    Quarta-feira · 19:00
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    Com Marina Duarte · 50 minutos · Google Meet exclusivo
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white">
                      <Video size={14} /> Link abre 10 min antes
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600">
                      <Clock size={13} /> Cancelamento grátis até 24h
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0c2340]">
                      <CreditCard size={14} className="text-blue-600" /> Saldo de aulas do ciclo
                    </span>
                    <span className="text-xs font-bold text-blue-700">Acúmulo +1 ciclo</span>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <strong className="text-3xl font-extrabold text-[#0c2340]">6</strong>
                    <span className="text-xs font-semibold text-slate-500">
                      de {ctx?.intent.planLessons || 8} aulas disponíveis neste mês
                    </span>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#0066F6] to-[#0098DB]" />
                  </div>
                </div>
              </div>

              {/* Evolução Pedagógica + Checklist Interativo + Materiais */}
              <div className="space-y-5 lg:col-span-7">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-600">
                      <Sparkles size={14} /> Plano de ação pós-aula (interativo)
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      Clique para marcar como feito
                    </span>
                  </div>
                  <div className="mt-3 space-y-2">
                    {homework.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleHomework(item.id)}
                        className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left text-xs font-semibold transition-all ${
                          item.done
                            ? 'border-emerald-200 bg-emerald-50/60 text-emerald-900 line-through'
                            : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-blue-300'
                        }`}
                      >
                        <CheckCircle2
                          size={16}
                          className={item.done ? 'shrink-0 text-emerald-600' : 'shrink-0 text-slate-300'}
                        />
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-[#f6fafe] p-5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0c2340]">
                    <BookOpen size={14} className="text-blue-600" /> Materiais salvos da aluna
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {[
                      {
                        img: '/media/lessons/lesson-work-study.png',
                        title: 'Lesson 13 — Work & Study',
                        note: 'Feedback: ótimo uso de Present Continuous',
                      },
                      {
                        img: '/media/lessons/lesson-tech-gaming.png',
                        title: 'Level Up Your English — Tech',
                        note: 'Vocabulário de reuniões e apps salvo',
                      },
                    ].map((mat) => (
                      <div
                        key={mat.title}
                        className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white p-2.5"
                      >
                        <img
                          src={mat.img}
                          alt={mat.title}
                          className="h-12 w-16 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-extrabold text-[#0c2340]">
                            {mat.title}
                          </p>
                          <p className="truncate text-[11px] text-slate-500">{mat.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ABA 2: PERFIL DO PROFESSOR */}
        {tab === 'teacher' && (
          <div className="mt-10 animate-talke-enter rounded-[2rem] border border-blue-200/80 bg-white p-6 shadow-xl shadow-blue-950/[0.05] sm:p-8">
            {/* Barra do Perfil do Professor */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0c2340] text-lg font-extrabold text-white shadow-md">
                  MD
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-extrabold text-[#0c2340]">Marina Duarte</h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700">
                      <Award size={12} /> Professora Verificada
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-600">
                      <Star size={13} className="fill-amber-400 text-amber-500" /> 4.96 (48 avaliações)
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    CELTA Cambridge · Business & Tech English · 412 aulas concluídas na Talkê
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={onLogin}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-blue-300 hover:text-blue-700"
                >
                  Entrar como professor
                </button>
                <a
                  href={whatsappTeacherUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0c2340] px-4 py-2 text-xs font-extrabold text-white no-underline hover:bg-slate-800"
                >
                  Quero ensinar na Talkê <ArrowRight size={14} />
                </a>
              </div>
            </div>

            {/* Grid principal do Professor */}
            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              {/* Repasses transparentes + Registro pedagógico */}
              <div className="space-y-5 lg:col-span-5">
                <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/70 via-white to-white p-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-emerald-800">
                      <CreditCard size={14} /> Repasses do mês
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-800">
                      Cadastro verificado
                    </span>
                  </div>
                  <p className="mt-3 text-3xl font-extrabold text-[#0c2340]">R$ 1.920</p>
                  <p className="mt-1 text-xs font-semibold text-slate-600">
                    48 aulas concluídas e confirmadas · <strong>R$ 40 fixo por aula</strong>
                  </p>
                  <p className="mt-3 rounded-xl bg-white px-3 py-2 text-[11px] text-slate-500 border border-emerald-100">
                    Controle transparente: cada aula confirmada pelo aluno entra automaticamente na
                    fila de repasse.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0c2340]">
                    <FileText size={14} className="text-blue-600" /> Sala & registro em 1 clique
                  </p>
                  <ul className="mt-3 space-y-2 text-xs text-slate-600">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="shrink-0 text-blue-600" />
                      <span>Link exclusivo do Google Meet vinculado à aula paga</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="shrink-0 text-blue-600" />
                      <span>Histórico de nível CEFR e metas de cada aluno sempre visível</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={14} className="shrink-0 text-blue-600" />
                      <span>Biblioteca pronta de slides oficiais da Talkê para usar</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Agenda Semanal Interativa do Professor */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-600">
                      <Calendar size={14} /> Agenda da semana (interativa)
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Clique em horários livres para abrir ou pausar sua disponibilidade:
                    </p>
                  </div>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-blue-700">
                    Horário de Brasília
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {slots.map((slot) => {
                    const isBooked = slot.status === 'booked';
                    const isPaused = Boolean(pausedSlots[slot.id]);
                    return (
                      <div
                        key={slot.id}
                        className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 transition-all ${
                          isBooked
                            ? 'border-blue-200 bg-blue-50/50'
                            : isPaused
                              ? 'border-slate-200 bg-slate-100/70 opacity-70'
                              : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="rounded-lg bg-[#0c2340] px-2.5 py-1 text-xs font-extrabold text-white">
                            {slot.day} · {slot.time}
                          </span>
                          <div>
                            <p className="text-xs font-extrabold text-[#0c2340]">
                              {isBooked
                                ? `Aula confirmada · ${slot.student}`
                                : isPaused
                                  ? 'Horário pausado'
                                  : 'Disponível para reservas'}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {isBooked
                                ? '50 min · Google Meet pronto'
                                : 'Visível no catálogo para alunos'}
                            </p>
                          </div>
                        </div>

                        {isBooked ? (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 px-2.5 py-1 text-[11px] font-extrabold text-emerald-800">
                            <Video size={12} /> Confirmada
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => toggleOpenSlot(slot.id)}
                            className={`rounded-lg px-3 py-1.5 text-[11px] font-extrabold ${
                              isPaused
                                ? 'border-blue-200 bg-blue-50 text-blue-700'
                                : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                            }`}
                          >
                            {isPaused ? 'Reabrir horário' : 'Pausar horário'}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

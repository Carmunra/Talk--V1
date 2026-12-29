import { useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  Expand,
  FileText,
  Flame,
  GraduationCap,
  Home,
  Layers,
  Play,
  Plus,
  RotateCw,
  Search,
  Sparkles,
  Star,
  UserCheck,
  Video,
  X,
} from 'lucide-react';
import { TalkeLogo } from './TalkeLogo';
import { TRACKS_DATA } from '../data/tracksData';
import { useLocalState } from '../lib/useLocalState';
import { PlatformDrills } from './PlatformDrills';

type RoleView = 'student' | 'teacher';
type StudentTab = 'home' | 'tracks' | 'practice' | 'materials' | 'schedule';
type TeacherTab = 'dashboard' | 'agenda' | 'students';

interface Flashcard {
  id: string;
  en: string;
  pt: string;
  pron: string;
  example: string;
  category: string;
}

const FLASHCARDS: Flashcard[] = [
  {
    id: 'fc1',
    en: 'On track to ship',
    pt: 'No prazo para entregar / lançar',
    pron: 'ón trék tu xíp',
    example: "We're on track to ship the new release on Friday.",
    category: 'Carreira & Tech',
  },
  {
    id: 'fc2',
    en: 'Take a rain check',
    pt: 'Deixar para uma próxima vez',
    pron: 'teik a rein tchek',
    example: 'Something came up — can I take a rain check on coffee?',
    category: 'Conversação',
  },
  {
    id: 'fc3',
    en: 'Window or aisle seat?',
    pt: 'Assento na janela ou no corredor?',
    pron: 'uín-dou or ail sít',
    example: "I'd prefer a window seat if one is available.",
    category: 'Viagens',
  },
  {
    id: 'fc4',
    en: 'Wrap it up',
    pt: 'Encerrar / finalizar algo',
    pron: 'rép it âp',
    example: "Let's wrap up this meeting and circle back tomorrow.",
    category: 'Carreira & Tech',
  },
  {
    id: 'fc5',
    en: 'Hang out with friends',
    pt: 'Sair / passar tempo com amigos',
    pron: 'héng aut uith fréndz',
    example: 'On weekends I love to hang out with friends.',
    category: 'Conversação',
  },
];

const LIBRARY_SLIDES = [
  { id: 's1', title: 'Lesson 6 — Travel & Daily Life', cat: 'Viagens', img: '/media/lessons/lesson-travel-cover.png' },
  { id: 's2', title: 'Lesson 6 — Objetivos de Viagem', cat: 'Viagens', img: '/media/lessons/lesson-travel-goals.png' },
  { id: 's3', title: 'Level Up Your English — Tech', cat: 'Tech & Games', img: '/media/lessons/lesson-tech-gaming.png' },
  { id: 's4', title: 'Lesson 13 — Work & Study', cat: 'Trabalho', img: '/media/lessons/lesson-work-study.png' },
  { id: 's5', title: 'Lesson 12 — Present Continuous', cat: 'Fundamentos', img: '/media/lessons/lesson-present-continuous.png' },
  { id: 's6', title: 'Lesson 9 — Basic Course', cat: 'Fundamentos', img: '/media/lessons/lesson-basic-places.png' },
  { id: 's7', title: 'Talkê Kids — School & Vocabulary', cat: 'Kids', img: '/media/lessons/lesson-kids.png' },
];

export function TalkePlatformApp({
  onBackSite,
  onLogin,
}: {
  onBackSite: () => void;
  onLogin: () => void;
}) {
  const [roleView, setRoleView] = useState<RoleView>('student');
  const [studentTab, setStudentTab] = useState<StudentTab>('home');
  const [teacherTab, setTeacherTab] = useState<TeacherTab>('dashboard');

  // Shared live state persisted in localStorage between Student and Teacher views
  const [xp, setXp] = useLocalState('talke_demo_xp', 420);
  const [streak] = useState(7);
  const [credits, setCredits] = useLocalState('talke_demo_credits', 6);
  const [homework, setHomework] = useLocalState('talke_demo_homework', [
    { id: 'h1', text: 'Assistir à mini-aula de Numbers (1–10) com o ursinho Talkê', done: false },
    { id: 'h2', text: 'Praticar 5 flashcards de Carreira & Tech', done: false },
    { id: 'h3', text: 'Revisar o slide Lesson 13 — Work & Study', done: true },
  ]);
  const [teacherNotes, setTeacherNotes] = useLocalState('talke_demo_notes', [
    {
      id: 'n1',
      date: '26/12',
      teacher: 'Marina Duarte',
      note: 'Ótima evolução no uso de Present Continuous em reuniões! Foco da próxima aula: phrasal verbs de status update.',
    },
  ]);

  // Flashcards state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [practiceMode, setPracticeMode] = useState<'flashcards' | 'drills'>('flashcards');
  const [masteredIds, setMasteredIds] = useLocalState<string[]>('talke_demo_mastered', []);

  // Materials lightbox + notes + search/filter
  const [lightbox, setLightbox] = useState<{ title: string; img: string } | null>(null);
  const [matCategory, setMatCategory] = useState<string>('Todas');
  const [matQuery, setMatQuery] = useState<string>('');
  const [slideNotes, setSlideNotes] = useLocalState<Record<string, string>>(
    'talke_demo_slide_notes',
    {},
  );

  // Schedule & Meet link state
  const [meetLink, setMeetLink] = useState('https://meet.google.com/talke-aula-101');
  const [bookedToast, setBookedToast] = useState('');
  const [teacherSlots, setTeacherSlots] = useState([
    { id: 'ts1', day: 'Ter', time: '08:00', open: true, bookedBy: 'Ana Paula' },
    { id: 'ts2', day: 'Ter', time: '19:00', open: true, bookedBy: '' },
    { id: 'ts3', day: 'Qua', time: '19:00', open: true, bookedBy: 'Ana Paula' },
    { id: 'ts4', day: 'Qui', time: '09:00', open: true, bookedBy: '' },
    { id: 'ts5', day: 'Sex', time: '12:00', open: false, bookedBy: '' },
    { id: 'ts6', day: 'Sáb', time: '10:00', open: true, bookedBy: '' },
  ]);
  const [newNoteText, setNewNoteText] = useState('');
  const [newHwText, setNewHwText] = useState('');

  const currentCard = FLASHCARDS[cardIdx];

  const handleMasterCard = () => {
    if (!masteredIds.includes(currentCard.id)) {
      setMasteredIds((prev) => [...prev, currentCard.id]);
      setXp((v) => v + 15);
    }
    setFlipped(false);
    setCardIdx((i) => (i + 1) % FLASHCARDS.length);
  };

  const toggleHw = (id: string) => {
    setHomework((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        if (!h.done) setXp((v) => v + 20);
        return { ...h, done: !h.done };
      }),
    );
  };

  const handleBookSlot = (slotId: string) => {
    if (credits <= 0) {
      setBookedToast('Sem créditos disponíveis no ciclo atual.');
      return;
    }
    setTeacherSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, bookedBy: 'Ana Paula' } : s)),
    );
    setCredits((c) => Math.max(0, c - 1));
    setBookedToast('Aula reservada com sucesso! Link do Google Meet vinculado.');
    window.setTimeout(() => setBookedToast(''), 4000);
  };

  const handleAddTeacherFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (newNoteText.trim()) {
      setTeacherNotes((prev) => [
        { id: String(Date.now()), date: 'Hoje', teacher: 'Marina Duarte', note: newNoteText.trim() },
        ...prev,
      ]);
      setNewNoteText('');
    }
    if (newHwText.trim()) {
      setHomework((prev) => [
        { id: String(Date.now() + 1), text: newHwText.trim(), done: false },
        ...prev,
      ]);
      setNewHwText('');
    }
    setBookedToast('Registro salvo! Já aparece imediatamente na Visão do Aluno.');
    window.setTimeout(() => setBookedToast(''), 4000);
  };

  return (
    <div className="min-h-screen bg-[#f4f8fc] text-slate-800 lg:flex">
      {/* SIDEBAR DA PLATAFORMA */}
      <aside className="flex w-full flex-col justify-between border-b border-slate-200/80 bg-[#0c2340] p-5 text-white lg:min-h-screen lg:w-72 lg:shrink-0 lg:border-b-0 lg:border-r">
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex rounded-2xl bg-white px-3 py-1.5 shadow-xs">
              <TalkeLogo size="xs" showSubtitle={false} />
            </div>
            <button
              type="button"
              onClick={onBackSite}
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-slate-200 hover:bg-white/20 hover:text-white"
            >
              <ArrowLeft size={13} /> Site
            </button>
          </div>

          {/* Alternador de Visão: Aluno vs Professor */}
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.06] p-1.5">
            <div className="grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => setRoleView('student')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border-0 py-2 text-xs font-extrabold transition-all ${
                  roleView === 'student'
                    ? 'bg-gradient-to-r from-[#0066F6] to-[#0098DB] text-white shadow-sm'
                    : 'bg-transparent text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <GraduationCap size={14} /> Aluno
              </button>
              <button
                type="button"
                onClick={() => setRoleView('teacher')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border-0 py-2 text-xs font-extrabold transition-all ${
                  roleView === 'teacher'
                    ? 'bg-gradient-to-r from-[#F43F5E] to-[#FB923C] text-white shadow-sm'
                    : 'bg-transparent text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <UserCheck size={14} /> Professor
              </button>
            </div>
          </div>

          {/* Menu lateral */}
          <nav aria-label="Menu da plataforma Talkê" className="mt-6 space-y-1.5">
            {roleView === 'student' ? (
              <>
                {[
                  { id: 'home', label: 'Início', icon: Home },
                  { id: 'tracks', label: 'Trilhas & Vídeos', icon: Play },
                  { id: 'practice', label: 'Prática & Flashcards', icon: Sparkles },
                  { id: 'materials', label: 'Materiais Reais', icon: BookOpen },
                  { id: 'schedule', label: 'Agendar Aula 1:1', icon: Calendar },
                ].map(({ id, label, icon: Icon }) => {
                  const active = studentTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setStudentTab(id as StudentTab)}
                      className={`flex w-full items-center gap-3 rounded-xl border-0 px-3.5 py-2.5 text-left text-sm font-bold transition-all ${
                        active
                          ? 'bg-white text-[#0c2340] shadow-md'
                          : 'bg-transparent text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <Icon size={17} className={active ? 'text-blue-600' : 'text-sky-300'} />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </>
            ) : (
              <>
                {[
                  { id: 'dashboard', label: 'Painel & Repasses', icon: Home },
                  { id: 'agenda', label: 'Minha Agenda', icon: Calendar },
                  { id: 'students', label: 'Alunos & Registro', icon: FileText },
                ].map(({ id, label, icon: Icon }) => {
                  const active = teacherTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setTeacherTab(id as TeacherTab)}
                      className={`flex w-full items-center gap-3 rounded-xl border-0 px-3.5 py-2.5 text-left text-sm font-bold transition-all ${
                        active
                          ? 'bg-white text-[#0c2340] shadow-md'
                          : 'bg-transparent text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <Icon size={17} className={active ? 'text-rose-500' : 'text-orange-300'} />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </>
            )}
          </nav>
        </div>

        {/* Rodapé da sidebar: Login real Firebase */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300">
            Ambiente interativo
          </p>
          <p className="mt-1 text-xs text-slate-300">
            Quer salvar seu progresso real e agendar aulas?
          </p>
          <button
            type="button"
            onClick={onLogin}
            className="mt-3 w-full rounded-xl border-0 bg-white py-2 text-xs font-extrabold text-[#0c2340] hover:bg-blue-50"
          >
            Entrar com Google
          </button>
        </div>
      </aside>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10">
        <div className="mx-auto max-w-6xl space-y-6">
          {/* Topbar do App */}
          <header className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                {roleView === 'student' ? 'Portal do Aluno · Talkê' : 'Portal do Professor · Talkê'}
              </p>
              <h1 className="mt-0.5 text-2xl font-extrabold text-[#0c2340]">
                {roleView === 'student' ? 'Olá, Ana Paula!' : 'Olá, Prof. Marina Duarte!'}
              </h1>
            </div>

            {roleView === 'student' ? (
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1.5 text-xs font-extrabold text-amber-700 border border-amber-200">
                  <Flame size={14} className="text-orange-500" /> {streak} dias seguidos
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-extrabold text-blue-700 border border-blue-200">
                  <Sparkles size={14} /> {xp} XP
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-extrabold text-emerald-700 border border-emerald-200">
                  <CreditCard size={14} /> {credits} aulas disponíveis
                </span>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-extrabold text-emerald-700 border border-emerald-200">
                  <Award size={14} /> Verificada
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1.5 text-xs font-extrabold text-amber-700 border border-amber-200">
                  <Star size={14} className="fill-amber-400 text-amber-500" /> 4.96
                </span>
              </div>
            )}
          </header>

          {bookedToast && (
            <div
              role="status"
              className="animate-talke-enter rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3.5 text-xs font-extrabold text-emerald-900"
            >
              ✓ {bookedToast}
            </div>
          )}

          {/* ==================== VISÃO DO ALUNO ==================== */}
          {roleView === 'student' && studentTab === 'home' && (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-8">
                {/* Próxima Aula ao Vivo */}
                <div className="rounded-3xl border border-blue-200/80 bg-gradient-to-br from-[#0c2340] via-[#154275] to-[#0284C7] p-6 text-white shadow-lg">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold text-sky-200">
                      <Video size={13} /> Próxima aula 1:1 ao vivo
                    </span>
                    <span className="rounded-full bg-emerald-500/25 px-3 py-1 text-[11px] font-extrabold text-emerald-200">
                      Confirmada
                    </span>
                  </div>
                  <h2 className="mt-4 text-2xl font-extrabold">Quarta-feira às 19:00</h2>
                  <p className="mt-1 text-sm text-blue-100">
                    Com Marina Duarte · 50 min · Trilha Carreira & Tech
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={meetLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-extrabold text-[#0c2340] no-underline hover:bg-blue-50"
                    >
                      <Video size={15} /> Abrir sala Google Meet
                    </a>
                    <button
                      type="button"
                      onClick={() => setStudentTab('tracks')}
                      className="rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20"
                    >
                      Assistir mini-aula preparatória
                    </button>
                  </div>
                </div>

                {/* Homework Interativo */}
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-extrabold text-[#0c2340]">
                      Seu plano de estudos (clique para ganhar +20 XP)
                    </h3>
                    <span className="text-xs font-bold text-blue-600">
                      {homework.filter((h) => h.done).length}/{homework.length} concluídas
                    </span>
                  </div>
                  <div className="mt-4 space-y-2.5">
                    {homework.map((h) => (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => toggleHw(h.id)}
                        className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left text-sm font-semibold transition-all ${
                          h.done
                            ? 'border-emerald-200 bg-emerald-50/60 text-emerald-900 line-through'
                            : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-blue-300'
                        }`}
                      >
                        <CheckCircle2
                          size={18}
                          className={h.done ? 'shrink-0 text-emerald-600' : 'shrink-0 text-slate-300'}
                        />
                        <span>{h.text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Coluna Direita: Feedback do Professor + Atalho Flashcards */}
              <div className="space-y-6 lg:col-span-4">
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                    Feedback pedagógico recente
                  </p>
                  <div className="mt-4 space-y-3">
                    {teacherNotes.map((n) => (
                      <div
                        key={n.id}
                        className="rounded-2xl border border-blue-100 bg-[#f6fafe] p-4"
                      >
                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                          <span>{n.teacher}</span>
                          <span>{n.date}</span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-slate-700">{n.note}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-orange-200 bg-[#ffeadc] p-6">
                  <div className="flex items-center gap-3">
                    <img
                      src="/media/mascots/mascot-conversation.png"
                      alt="Mascote Talkê"
                      className="h-16 w-16 object-contain"
                    />
                    <div>
                      <h3 className="text-base font-extrabold text-[#1e265c]">
                        Mini-aula: Numbers
                      </h3>
                      <p className="text-xs text-slate-700">20 segundos com áudio em inglês</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStudentTab('tracks')}
                    className="mt-4 w-full rounded-xl border-0 bg-[#0c2340] py-2.5 text-xs font-extrabold text-white hover:bg-slate-800"
                  >
                    Assistir agora ▶
                  </button>
                </div>
              </div>
            </div>
          )}

          {roleView === 'student' && studentTab === 'tracks' && (
            <div className="space-y-6">
              {/* Player da Mini-Aula do Ursinho (MP4 de 20s) */}
              <div className="grid gap-6 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <video
                    src="/media/talke-ursinho-numeros-20s.mp4"
                    controls
                    playsInline
                    className="aspect-video w-full rounded-2xl border border-slate-200 bg-black shadow-md"
                  />
                </div>
                <div className="space-y-3 lg:col-span-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold text-orange-700 border border-orange-200">
                    <Play size={12} /> Mini-aula em vídeo · 20s
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#0c2340]">
                    Numbers 1 to 10 com o Ursinho Talkê
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Treine pronúncia e contagem rápida com narração em inglês. Depois, pratique nos
                    flashcards interativos para somar XP!
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setXp((v) => v + 25);
                      setBookedToast('Mini-aula concluída! +25 XP adicionados ao seu perfil.');
                      window.setTimeout(() => setBookedToast(''), 3500);
                    }}
                    className="rounded-xl border-0 bg-gradient-to-r from-[#0066F6] to-[#0284C7] px-5 py-2.5 text-xs font-extrabold text-white"
                  >
                    Marcar aula como assistida (+25 XP)
                  </button>
                </div>
              </div>

              {/* As 5 Trilhas com Mascotes */}
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                {TRACKS_DATA.map((t, idx) => (
                  <div
                    key={t.slug}
                    className={`rounded-3xl p-5 ${t.cardBg} flex flex-col justify-between`}
                  >
                    <div>
                      <img
                        src={t.mascotImage}
                        alt={t.label}
                        className="mx-auto h-28 w-28 object-contain"
                      />
                      <h3 className="mt-3 text-base font-extrabold text-[#1e265c]">{t.label}</h3>
                      <p className="mt-1 text-xs text-slate-700">{t.levelRange}</p>
                    </div>
                    <div className="mt-4">
                      <div className="flex justify-between text-[11px] font-bold text-[#1e265c]">
                        <span>Progresso</span>
                        <span>{[65, 40, 80, 25, 10][idx]}%</span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/70">
                        <div
                          className="h-full rounded-full bg-[#0c2340]"
                          style={{ width: `${[65, 40, 80, 25, 10][idx]}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {roleView === 'student' && studentTab === 'practice' && (
            <div className="mx-auto max-w-2xl space-y-5">
              <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setPracticeMode('flashcards')}
                  className={`rounded-xl border-0 px-4 py-2 text-xs font-extrabold transition-all ${
                    practiceMode === 'flashcards'
                      ? 'bg-[#0c2340] text-white'
                      : 'bg-transparent text-slate-600 hover:bg-blue-50'
                  }`}
                >
                  Flashcards ({FLASHCARDS.length})
                </button>
                <button
                  type="button"
                  onClick={() => setPracticeMode('drills')}
                  className={`rounded-xl border-0 px-4 py-2 text-xs font-extrabold transition-all ${
                    practiceMode === 'drills'
                      ? 'bg-gradient-to-r from-[#0066F6] to-[#0284C7] text-white'
                      : 'bg-transparent text-slate-600 hover:bg-blue-50'
                  }`}
                >
                  Desafio de Frases (Drills)
                </button>
              </div>

              {practiceMode === 'drills' ? (
                <PlatformDrills
                  onEarnXp={(amount, msg) => {
                    setXp((v) => v + amount);
                    setBookedToast(msg);
                    window.setTimeout(() => setBookedToast(''), 3000);
                  }}
                />
              ) : (
                <div className="rounded-3xl border border-blue-200/80 bg-white p-8 shadow-sm">
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
                      {currentCard.category}
                    </span>
                    <span className="text-slate-400">
                      Card {cardIdx + 1} de {FLASHCARDS.length} · {masteredIds.length} dominados
                    </span>
                  </div>

                  {/* Card clicável para virar */}
                  <button
                    type="button"
                    onClick={() => setFlipped((f) => !f)}
                    className="mt-6 flex min-h-56 w-full flex-col items-center justify-center rounded-3xl border-2 border-dashed border-blue-200 bg-gradient-to-br from-[#f0f7fd] via-white to-sky-50/50 p-8 text-center transition-all hover:border-blue-400"
                  >
                    {!flipped ? (
                      <>
                        <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                          Inglês · Clique para virar
                        </span>
                        <p className="mt-3 text-3xl font-extrabold text-[#0c2340]">
                          {currentCard.en}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-slate-400">
                          <RotateCw size={14} /> Revelar tradução e exemplo
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                          Português & Pronúncia
                        </span>
                        <p className="mt-2 text-2xl font-extrabold text-[#0c2340]">
                          {currentCard.pt}
                        </p>
                        <p className="mt-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                          Pronúncia: {currentCard.pron}
                        </p>
                        <p className="mt-4 text-sm italic text-slate-600">“{currentCard.example}”</p>
                      </>
                    )}
                  </button>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setFlipped(false);
                        setCardIdx((i) => (i + 1) % FLASHCARDS.length);
                      }}
                      className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Revisar depois
                    </button>
                    <button
                      type="button"
                      onClick={handleMasterCard}
                      className="rounded-xl border-0 bg-emerald-600 px-6 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700"
                    >
                      Dominei essa expressão! (+15 XP)
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {roleView === 'student' && studentTab === 'materials' && (
            <div className="space-y-5">
              <div className="flex flex-col gap-3 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {['Todas', 'Viagens', 'Tech & Games', 'Trabalho', 'Fundamentos', 'Kids'].map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setMatCategory(cat)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                          matCategory === cat
                            ? 'border-0 bg-[#0c2340] text-white'
                            : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300'
                        }`}
                      >
                        {cat}
                      </button>
                    ),
                  )}
                </div>
                <div className="relative w-full sm:w-64">
                  <Search size={14} className="absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Buscar material..."
                    value={matQuery}
                    onChange={(e) => setMatQuery(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {LIBRARY_SLIDES.filter((s) => {
                  if (matCategory !== 'Todas' && s.cat !== matCategory) return false;
                  if (
                    matQuery.trim() &&
                    !s.title.toLowerCase().includes(matQuery.toLowerCase()) &&
                    !s.cat.toLowerCase().includes(matQuery.toLowerCase())
                  )
                    return false;
                  return true;
                }).map((s) => (
                  <div
                    key={s.id}
                    className="flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs"
                  >
                    <div className="relative bg-[#08172b]">
                      <img
                        src={s.img}
                        alt={s.title}
                        className="aspect-[16/10] w-full object-contain"
                      />
                      <div className="absolute right-3 top-3 flex gap-1.5">
                        <a
                          href={s.img}
                          download={`${s.id}.png`}
                          aria-label={`Baixar ${s.title}`}
                          className="inline-flex items-center gap-1 rounded-xl border border-white/20 bg-black/60 px-2.5 py-1 text-[11px] font-bold text-white no-underline hover:bg-emerald-600"
                        >
                          <Download size={12} />
                        </a>
                        <button
                          type="button"
                          onClick={() => setLightbox({ title: s.title, img: s.img })}
                          className="inline-flex items-center gap-1 rounded-xl border border-white/20 bg-black/60 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-blue-600"
                        >
                          <Expand size={12} /> Ampliar
                        </button>
                      </div>
                    </div>
                    <div className="p-4 space-y-2.5">
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-extrabold text-blue-700">
                        {s.cat}
                      </span>
                      <h3 className="text-sm font-extrabold text-[#0c2340]">{s.title}</h3>
                      <input
                        type="text"
                        placeholder="Adicionar anotação pessoal neste slide..."
                        value={slideNotes[s.id] || ''}
                        onChange={(e) =>
                          setSlideNotes((prev) => ({ ...prev, [s.id]: e.target.value }))
                        }
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {roleView === 'student' && studentTab === 'schedule' && (
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-xl font-extrabold text-[#0c2340]">
                    Reservar próxima aula com Marina Duarte
                  </h2>
                  <p className="text-xs text-slate-500">
                    Cada reserva consome 1 crédito do seu plano ({credits} disponíveis). Cancelamento
                    grátis até 24h antes.
                  </p>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {teacherSlots
                  .filter((s) => s.open)
                  .map((slot) => (
                    <div
                      key={slot.id}
                      className="flex items-center justify-between rounded-2xl border border-slate-200 p-4"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-[#0c2340]">
                          {slot.day} · {slot.time}
                        </p>
                        <p className="text-xs text-slate-500">50 min · Google Meet</p>
                      </div>
                      {slot.bookedBy ? (
                        <span className="rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-extrabold text-emerald-700">
                          Reservado
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleBookSlot(slot.id)}
                          className="rounded-xl border-0 bg-blue-600 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-blue-700"
                        >
                          Agendar
                        </button>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* ==================== VISÃO DO PROFESSOR ==================== */}
          {roleView === 'teacher' && teacherTab === 'dashboard' && (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4">
                  <h2 className="text-lg font-extrabold text-[#0c2340]">
                    Link exclusivo do Google Meet (próxima aula)
                  </h2>
                  <p className="text-xs text-slate-500">
                    O link abaixo fica visível para a aluna Ana Paula 10 minutos antes da aula.
                  </p>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      type="url"
                      value={meetLink}
                      onChange={(e) => setMeetLink(e.target.value)}
                      className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-semibold"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setBookedToast('Link do Google Meet atualizado para a próxima aula!');
                        window.setTimeout(() => setBookedToast(''), 3500);
                      }}
                      className="rounded-xl border-0 bg-blue-600 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-blue-700"
                    >
                      Salvar link
                    </button>
                  </div>
                </div>

                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
                  <h3 className="text-base font-extrabold text-[#0c2340]">Aulas confirmadas</h3>
                  <div className="mt-4 space-y-2.5">
                    {teacherSlots
                      .filter((s) => s.bookedBy)
                      .map((s) => (
                        <div
                          key={s.id}
                          className="flex items-center justify-between rounded-2xl border border-blue-100 bg-blue-50/40 p-4"
                        >
                          <div>
                            <p className="text-sm font-extrabold text-[#0c2340]">
                              {s.day} às {s.time} · {s.bookedBy}
                            </p>
                            <p className="text-xs text-slate-500">50 min · Carreira & Tech</p>
                          </div>
                          <span className="rounded-xl bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
                            R$ 40,00
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-white p-6 shadow-xs space-y-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                    <CreditCard size={14} /> Repasses transparentes
                  </span>
                  <p className="text-4xl font-extrabold text-[#0c2340]">R$ 1.920,00</p>
                  <p className="text-xs text-slate-600">
                    48 aulas concluídas e confirmadas neste mês · <strong>R$ 40 fixo / aula</strong>
                  </p>
                  <div className="rounded-2xl border border-emerald-100 bg-white p-4 text-xs text-slate-600">
                    <p className="font-bold text-[#0c2340]">Status da conta de recebimento</p>
                    <p className="mt-1">Cadastro verificado e pronto para transferências.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {roleView === 'teacher' && teacherTab === 'agenda' && (
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-extrabold text-[#0c2340]">
                  Disponibilidade semanal (clique para abrir ou bloquear)
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500">
                  <Clock size={14} /> Horário de Brasília
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {teacherSlots.map((slot) => (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={Boolean(slot.bookedBy)}
                    onClick={() =>
                      setTeacherSlots((prev) =>
                        prev.map((s) => (s.id === slot.id ? { ...s, open: !s.open } : s)),
                      )
                    }
                    className={`flex items-center justify-between rounded-2xl border p-4 text-left transition-all ${
                      slot.bookedBy
                        ? 'border-blue-200 bg-blue-50/60'
                        : slot.open
                          ? 'border-emerald-200 bg-emerald-50/40 hover:border-emerald-400'
                          : 'border-slate-200 bg-slate-100/70 opacity-75'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-extrabold text-[#0c2340]">
                        {slot.day} · {slot.time}
                      </p>
                      <p className="text-xs text-slate-500">
                        {slot.bookedBy
                          ? `Reservado (${slot.bookedBy})`
                          : slot.open
                            ? 'Aberto no catálogo'
                            : 'Bloqueado'}
                      </p>
                    </div>
                    <Layers size={16} className="text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {roleView === 'teacher' && teacherTab === 'students' && (
            <form
              onSubmit={handleAddTeacherFeedback}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4 max-w-2xl"
            >
              <h2 className="text-xl font-extrabold text-[#0c2340]">
                Registrar feedback & homework para Ana Paula
              </h2>
              <p className="text-xs text-slate-500">
                Tudo o que você salvar aqui aparece instantaneamente quando você trocar para a{' '}
                <strong>Visão do Aluno</strong> na barra lateral!
              </p>
              <label>
                Feedback pedagógico da aula
                <textarea
                  placeholder="Ex.: Excelente pronúncia hoje! Vamos reforçar preposições na próxima aula."
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                />
              </label>
              <label>
                Nova tarefa de homework (opcional)
                <input
                  type="text"
                  placeholder="Ex.: Ouvir 5 min de podcast em inglês e anotar 3 expressões novas"
                  value={newHwText}
                  onChange={(e) => setNewHwText(e.target.value)}
                />
              </label>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl border-0 bg-[#0c2340] px-5 py-3 text-xs font-extrabold text-white hover:bg-slate-800"
              >
                <Plus size={15} /> Salvar no perfil da aluna
              </button>
            </form>
          )}
        </div>
      </main>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl rounded-3xl border border-white/20 bg-[#0c2340] p-4"
          >
            <div className="mb-3 flex items-center justify-between px-2">
              <h3 className="text-sm font-extrabold text-white">{lightbox.title}</h3>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Fechar"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 p-0 text-white"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={lightbox.img}
              alt={lightbox.title}
              className="max-h-[75vh] w-full rounded-2xl bg-[#08172b] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mic,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Square,
  Video,
  Wand2,
} from 'lucide-react';
import {
  useLandingIntentOptional,
  type LandingLevelBand,
  type LandingScenario,
} from '../context/LandingIntentContext';

/* ============================================================================
   1. HERO: ESTÚDIO INTERATIVO 1:1 (1-TAP + GRAVAÇÃO PRIVADA LOCAL COM CANVAS)
   ============================================================================ */

interface RoleplayOption {
  text: string;
  tag: string;
  score: number;
  feedback: string;
  nativeUpgrade: string;
}

const SCENARIOS: Record<
  LandingScenario,
  {
    label: string;
    teacherName: string;
    teacherRole: string;
    promptEn: string;
    promptPt: string;
    options: RoleplayOption[];
  }
> = {
  career: {
    label: 'Reunião de Trabalho',
    teacherName: 'Marina Duarte',
    teacherRole: 'Business & Tech English',
    promptEn: "Welcome to the standup! How's the new release coming along?",
    promptPt: 'Bem-vindo à daily! Como está indo o novo lançamento?',
    options: [
      {
        text: "It's going well, we're on track to ship on Friday.",
        tag: 'Natural & executivo',
        score: 98,
        feedback: 'Excelente! "On track to ship" soa natural e seguro em times globais.',
        nativeUpgrade: "We're right on track to ship by Friday — no blockers so far.",
      },
      {
        text: 'We have a small delay, I want to explain why.',
        tag: 'Claro e direto',
        score: 86,
        feedback: 'Muito bom! Na aula, refinamos o tom para soar mais proativo em reuniões.',
        nativeUpgrade: 'We hit a minor snag, so let me walk you through our plan.',
      },
      {
        text: 'I am working on it, almost finishing.',
        tag: 'Em evolução',
        score: 74,
        feedback: 'Totalmente compreensível! Trocamos "almost finishing" por uma estrutura nativa.',
        nativeUpgrade: "I'm wrapping it up now — should be ready later today.",
      },
    ],
  },
  travel: {
    label: 'Viagem & Exterior',
    teacherName: 'Lucas Mendes',
    teacherRole: 'Conversação & Viagens',
    promptEn: 'Hi there! Would you prefer a window seat or an aisle seat today?',
    promptPt: 'Olá! Você prefere assento na janela ou no corredor hoje?',
    options: [
      {
        text: 'A window seat, please, if you still have one available.',
        tag: 'Educado & fluente',
        score: 97,
        feedback: 'Perfeito! Tom polido e estrutura natural de falante fluente.',
        nativeUpgrade: "I'd love a window seat if there's still one available, please.",
      },
      {
        text: 'Aisle seat, please. I like to walk during the flight.',
        tag: 'Natural',
        score: 91,
        feedback: 'Ótima resposta! Fácil de entender e super espontânea.',
        nativeUpgrade: 'An aisle seat, please — I like being able to stretch my legs.',
      },
      {
        text: 'Window, please. Thank you.',
        tag: 'Objetivo',
        score: 78,
        feedback: 'Funciona bem! Na Talkê praticamos variações para conversar sem travar.',
        nativeUpgrade: 'Could I get a window seat, please? Thanks so much!',
      },
    ],
  },
  conversation: {
    label: 'Conversação Real',
    teacherName: 'Camila Ferreira',
    teacherRole: 'Fluência & Pronúncia',
    promptEn: "So, what's something you've been really into lately?",
    promptPt: 'E aí, o que você tem curtido fazer ultimamente?',
    options: [
      {
        text: "I've been getting into cooking — trying new recipes every weekend.",
        tag: 'Fluente & natural',
        score: 99,
        feedback: 'Incrível! Uso natural de Present Perfect Continuous + phrasal verb.',
        nativeUpgrade: "I've really been getting into cooking lately — experimenting every weekend.",
      },
      {
        text: 'I watch a lot of series to practice my listening.',
        tag: 'Bom ritmo',
        score: 85,
        feedback: 'Muito bom! Na aula trabalhamos conectivos para soar ainda mais fluido.',
        nativeUpgrade: "I've been binge-watching shows in English to sharpen my listening.",
      },
      {
        text: 'I like to go to the gym and stay with my friends.',
        tag: 'Tradução literal',
        score: 72,
        feedback: 'Ótimo ponto de partida! "Stay with friends" vira "hang out with friends".',
        nativeUpgrade: "I've been hitting the gym and hanging out with friends a lot.",
      },
    ],
  },
};

export function InteractiveClassroomHero({ onLogin }: { onLogin: () => void }) {
  const ctx = useLandingIntentOptional();
  const [localScenario, setLocalScenario] = useState<LandingScenario>('career');
  const scenario = ctx ? ctx.intent.scenario : localScenario;
  const setScenario = (s: LandingScenario) => {
    setLocalScenario(s);
    ctx?.setScenario(s);
  };

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [showTranslation, setShowTranslation] = useState(false);

  // Opt-in local voice rehearsal (MediaRecorder + AnalyserNode canvas, 100% private in browser)
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);

  const current = SCENARIOS[scenario];
  const picked = selectedIdx !== null ? current.options[selectedIdx] : null;
  const whatsappUrl = ctx
    ? ctx.buildWhatsappUrl(
        `Olá! Testei o cenário "${current.label}" no site da Talkê e quero agendar minha aula experimental gratuita.`,
      )
    : 'https://wa.me/5511965802237';

  useEffect(() => {
    setSelectedIdx(null);
    setShowTranslation(false);
  }, [scenario]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
      audioCtxRef.current?.close().catch(() => {});
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const stopRecording = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    audioCtxRef.current?.close().catch(() => {});
    audioCtxRef.current = null;
    setRecording(false);
  };

  const startRecording = async () => {
    setMicError(null);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setMicError('Seu navegador não suporta gravação local. Use as respostas de 1 toque acima.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const chunks: BlobPart[] = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
        setAudioUrl(URL.createObjectURL(blob));
      };

      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioCtxRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);

      const draw = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const c = canvas.getContext('2d');
        if (!c) return;
        analyser.getByteFrequencyData(data);
        c.clearRect(0, 0, canvas.width, canvas.height);
        const barWidth = canvas.width / data.length;
        for (let i = 0; i < data.length; i++) {
          const v = data[i] / 255;
          const h = Math.max(4, v * canvas.height);
          c.fillStyle = i % 2 === 0 ? '#38bdf8' : '#0066F6';
          c.fillRect(i * barWidth + 1, (canvas.height - h) / 2, Math.max(2, barWidth - 3), h);
        }
        rafRef.current = requestAnimationFrame(draw);
      };

      recorder.start();
      setRecording(true);
      draw();
      window.setTimeout(() => {
        if (mediaRecorderRef.current?.state === 'recording') stopRecording();
      }, 8000);
    } catch {
      setMicError('Microfone não autorizado — sem problemas, clique em uma resposta acima.');
    }
  };

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[2.25rem] bg-gradient-to-tr from-[#0066F6]/15 via-sky-300/15 to-[#FB923C]/15 blur-2xl"
      />

      <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-200/90 bg-white text-slate-800 shadow-2xl shadow-blue-950/[0.08]">
        {/* Top bar limpa estilo estúdio 1:1 */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/80 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs font-extrabold text-[#0c2340]">
              Simule 1 minuto de aula 1:1
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
            <Video size={13} className="text-blue-600" />
            <span>Google Meet · 50 min</span>
          </div>
        </div>

        {/* Seletor de Cenário */}
        <div className="flex flex-wrap gap-1.5 border-b border-slate-100 px-5 py-3">
          {(Object.keys(SCENARIOS) as LandingScenario[]).map((id) => {
            const active = scenario === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setScenario(id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                  active
                    ? 'border-0 bg-[#0c2340] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700'
                }`}
              >
                {SCENARIOS[id].label}
              </button>
            );
          })}
        </div>

        {/* Corpo da simulação */}
        <div className="space-y-4 p-5 sm:p-6">
          {/* Pergunta do Professor */}
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-[#f0f7fd] via-white to-sky-50/40 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0066F6] to-[#0098DB] text-xs font-extrabold text-white shadow-sm">
                  {current.teacherName
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#0c2340]">{current.teacherName}</p>
                  <p className="text-[11px] font-semibold text-blue-600">{current.teacherRole}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowTranslation((v) => !v)}
                className="border-0 bg-transparent px-2 py-1 text-[11px] font-bold text-slate-500 hover:bg-blue-50 hover:text-blue-700"
              >
                {showTranslation ? 'Ocultar PT' : 'Traduzir'}
              </button>
            </div>

            <p className="mt-3 text-base font-extrabold leading-snug text-[#0c2340]">
              “{current.promptEn}”
            </p>
            {showTranslation && (
              <p className="mt-2 rounded-xl bg-white/90 px-3 py-2 text-xs text-slate-600 border border-blue-100">
                {current.promptPt}
              </p>
            )}
          </div>

          {/* Respostas de 1 toque */}
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              Toque em como você responderia:
            </p>
            <div className="mt-2 space-y-2">
              {current.options.map((opt, idx) => {
                const isPicked = selectedIdx === idx;
                return (
                  <button
                    key={opt.text}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full rounded-2xl border p-3.5 text-left transition-all ${
                      isPicked
                        ? 'border-blue-600 bg-blue-50/70 text-[#0c2340] shadow-xs ring-1 ring-blue-600/20'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-slate-50/80'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-semibold leading-relaxed sm:text-[13px]">
                        “{opt.text}”
                      </span>
                      {isPicked && (
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-blue-600" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback imediato + CTA contextual WhatsApp */}
          {picked && (
            <div className="animate-talke-enter rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-800">
                  <Sparkles size={14} className="text-emerald-600" /> {picked.tag}
                </span>
                <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                  {picked.score}% natural
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-700">{picked.feedback}</p>
              <div className="rounded-xl border border-emerald-200/70 bg-white px-3.5 py-2.5">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600">
                  Sugestão nativa da aula:
                </p>
                <p className="mt-0.5 text-xs font-extrabold text-[#0c2340]">
                  “{picked.nativeUpgrade}”
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0066F6] to-[#0284C7] px-4 py-2 text-xs font-extrabold text-white no-underline shadow-sm hover:from-blue-700 hover:to-sky-700"
                >
                  Treinar esse cenário ao vivo <ArrowRight size={14} />
                </a>
                <button
                  type="button"
                  onClick={onLogin}
                  className="border-0 bg-transparent px-2 py-1 text-xs font-bold text-slate-600 hover:text-blue-700"
                >
                  Entrar com Google
                </button>
              </div>
            </div>
          )}

          {/* Ensaio de voz opt-in 100% local (MediaRecorder + AnalyserNode canvas) */}
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <ShieldCheck size={14} className="text-blue-600" />
                <span>Praticar minha voz (100% local no navegador)</span>
              </div>
              {!recording ? (
                <button
                  type="button"
                  onClick={() => void startRecording()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-white px-3 py-1.5 text-xs font-extrabold text-blue-700 hover:bg-blue-50"
                >
                  <Mic size={13} /> Gravar teste
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopRecording}
                  className="inline-flex items-center gap-1.5 rounded-xl border-0 bg-rose-600 px-3 py-1.5 text-xs font-extrabold text-white hover:bg-rose-700"
                >
                  <Square size={12} /> Parar
                </button>
              )}
            </div>

            {recording && (
              <canvas
                ref={canvasRef}
                width={320}
                height={36}
                aria-label="Onda de áudio da sua gravação local"
                className="mt-2.5 h-9 w-full rounded-xl bg-white border border-blue-100"
              />
            )}

            {audioUrl && !recording && (
              <div className="mt-2.5 flex items-center gap-2">
                <Play size={14} className="shrink-0 text-blue-600" />
                <audio controls src={audioUrl} className="h-8 w-full" />
              </div>
            )}

            {micError && <p className="mt-2 text-[11px] text-slate-500">{micError}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   2. BENTO INTERATIVO (SUPERFÍCIE CLARA RESPIRÁVEL): LITERAL VS NATURAL + 50 MIN
   ============================================================================ */

const PHRASE_UPGRADES = [
  {
    br: '“I have 28 years.”',
    native: "“I'm 28.”",
    why: 'Em inglês, idade usa o verbo TO BE — nunca HAVE.',
  },
  {
    br: '“I am with a doubt.”',
    native: '“I have a quick question.”',
    why: '“Doubt” soa como desconfiança; em reuniões, use “question”.',
  },
  {
    br: '“Let’s make a party!”',
    native: '“Let’s throw a party!”',
    why: 'Collocations naturais fazem você soar fluente na hora.',
  },
  {
    br: '“I will travel tomorrow.”',
    native: "“I'm heading out tomorrow.”",
    why: 'O futuro planejado no dia a dia usa Present Continuous.',
  },
];

const LESSON_SEGMENTS = [
  {
    id: 'warmup',
    minutes: '10 min',
    pct: 20,
    title: 'Warm-up real',
    color: 'from-[#0066F6] to-[#0284C7]',
    desc: 'Conversa leve sobre sua semana e temas do seu interesse para destravar o cérebro em inglês.',
  },
  {
    id: 'speaking',
    minutes: '25 min',
    pct: 50,
    title: 'Prática guiada & roleplay',
    color: 'from-[#0284C7] to-[#0098DB]',
    desc: 'Simulações reais de trabalho, viagens ou debates com vocabulário personalizado para a sua meta.',
  },
  {
    id: 'polish',
    minutes: '10 min',
    pct: 20,
    title: 'Pronúncia & refinamento',
    color: 'from-[#F43F5E] to-[#FB923C]',
    desc: 'Correção gentil dos pontos que mais fazem diferença na sua naturalidade, sem interromper sua fala.',
  },
  {
    id: 'plan',
    minutes: '5 min',
    pct: 10,
    title: 'Resumo & próximo passo',
    color: 'from-emerald-500 to-teal-500',
    desc: 'Registro de progresso na plataforma e mini-desafio prático até a próxima aula.',
  },
];

export function InteractiveMethodologyBento() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [showNative, setShowNative] = useState(true);
  const [segmentIdx, setSegmentIdx] = useState(1);

  const phrase = PHRASE_UPGRADES[phraseIdx];
  const segment = LESSON_SEGMENTS[segmentIdx];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Card 1: Superfície clara respirável — Do literal ao natural */}
      <div className="flex flex-col justify-between rounded-[2rem] border border-blue-200/80 bg-gradient-to-br from-[#f0f7fd] via-white to-white p-7 shadow-sm lg:col-span-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-blue-700">
              <Wand2 size={13} /> Do literal ao natural
            </span>
            <div className="flex gap-1.5">
              {PHRASE_UPGRADES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Exemplo ${idx + 1}`}
                  onClick={() => {
                    setPhraseIdx(idx);
                    setShowNative(true);
                  }}
                  className={`h-2 rounded-full border-0 p-0 transition-all ${
                    phraseIdx === idx ? 'w-7 bg-blue-600' : 'w-2 bg-slate-200 hover:bg-blue-300'
                  }`}
                />
              ))}
            </div>
          </div>

          <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-[#0c2340]">
            Chega de traduzir na cabeça antes de falar.
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Alterne abaixo para ver como transformamos frases comuns de brasileiros em inglês real:
          </p>

          <div className="mt-6 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
            <div className="inline-flex rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setShowNative(false)}
                className={`rounded-lg border-0 px-3.5 py-1.5 text-xs font-bold transition-all ${
                  !showNative
                    ? 'bg-rose-500 text-white shadow-sm'
                    : 'bg-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                Tradução literal
              </button>
              <button
                type="button"
                onClick={() => setShowNative(true)}
                className={`rounded-lg border-0 px-3.5 py-1.5 text-xs font-bold transition-all ${
                  showNative
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                Inglês natural Talkê
              </button>
            </div>

            <p className="mt-4 text-xl font-extrabold tracking-tight text-[#0c2340] sm:text-2xl">
              {showNative ? phrase.native : phrase.br}
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-600">{phrase.why}</p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between pt-2">
          <span className="text-xs font-semibold text-slate-400">
            Exemplo {phraseIdx + 1} de {PHRASE_UPGRADES.length}
          </span>
          <button
            type="button"
            onClick={() => {
              setPhraseIdx((i) => (i + 1) % PHRASE_UPGRADES.length);
              setShowNative(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-2 text-xs font-extrabold text-blue-700 hover:bg-blue-100"
          >
            Próximo exemplo <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Card 2: Anatomia interativa dos 50 minutos */}
      <div className="flex flex-col justify-between rounded-[2rem] border border-slate-200/90 bg-white p-7 shadow-sm lg:col-span-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-blue-700">
            <Clock size={13} /> Raio-X dos 50 minutos
          </span>
          <h3 className="mt-4 text-xl font-extrabold text-[#0c2340]">
            Como cada minuto da sua aula rende mais
          </h3>
          <p className="mt-1.5 text-xs text-slate-500">
            Clique nos blocos da barra para explorar cada momento:
          </p>

          <div className="mt-5 flex h-12 w-full gap-1.5 rounded-2xl bg-slate-100 p-1.5">
            {LESSON_SEGMENTS.map((seg, idx) => {
              const active = segmentIdx === idx;
              return (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => setSegmentIdx(idx)}
                  style={{ width: `${seg.pct}%` }}
                  aria-label={`${seg.title} (${seg.minutes})`}
                  className={`flex items-center justify-center rounded-xl border-0 px-1 text-[11px] font-extrabold text-white transition-all bg-gradient-to-r ${seg.color} ${
                    active
                      ? 'scale-[1.03] shadow-md ring-2 ring-[#0c2340]/20'
                      : 'opacity-65 hover:opacity-95'
                  }`}
                >
                  {seg.minutes.replace(' min', 'm')}
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-2xl border border-blue-100 bg-[#f6fafe] p-5">
            <div className="flex items-center justify-between">
              <strong className="text-base font-extrabold text-[#0c2340]">{segment.title}</strong>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-extrabold text-blue-700 shadow-2xs">
                {segment.minutes}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{segment.desc}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 pt-2">
          {LESSON_SEGMENTS.map((seg, idx) => (
            <button
              key={seg.id}
              type="button"
              onClick={() => setSegmentIdx(idx)}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                segmentIdx === idx
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300'
              }`}
            >
              {seg.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   3. TESTE DE NÍVEL COMPLETO (8 PERGUNTAS) + TRILHA CEFR INTEGRADA
   ============================================================================ */

const QUIZ_QUESTIONS = [
  {
    skill: 'Conversação',
    q: 'Como você se sente quando precisa falar inglês de improviso?',
    options: [
      { label: 'Ainda estou aprendendo frases básicas e palavras soltas', points: 1 },
      { label: 'Entendo bem, mas travo ou penso muito antes de responder', points: 2 },
      { label: 'Consigo conversar com fluidez, quero soar mais natural e preciso', points: 3 },
    ],
  },
  {
    skill: 'Vocabulário natural',
    q: 'Qual frase soa mais natural para remarcar um café com um amigo?',
    options: [
      { label: '“Sorry, I can’t go today. Another day?”', points: 1 },
      { label: '“I’m so sorry, something came up — can we reschedule?”', points: 2 },
      { label: '“Hate to bail last minute, can I take a rain check?”', points: 3 },
    ],
  },
  {
    skill: 'Listening',
    q: 'Ao assistir uma reunião, podcast ou série em inglês sem legenda:',
    options: [
      { label: 'Pego apenas palavras isoladas e preciso de legenda em português', points: 1 },
      { label: 'Entendo a ideia geral, mas perco expressões rápidas ou sotaques', points: 2 },
      { label: 'Acompanho quase tudo, inclusive humor, ironia e nuances', points: 3 },
    ],
  },
  {
    skill: 'Gramática em contexto',
    q: 'Complete com a opção mais correta: “She ___ in London for three years before moving to Madrid.”',
    options: [
      { label: 'live / is living', points: 1 },
      { label: 'lived / has lived', points: 2 },
      { label: 'had been living / had lived', points: 3 },
    ],
  },
  {
    skill: 'Phrasal Verbs',
    q: 'Em uma reunião, seu colega diz: “Let’s wrap this up and circle back on Friday.” O que isso significa?',
    options: [
      { label: 'Não tenho certeza do significado dessas expressões', points: 1 },
      { label: 'Acho que é algo sobre encerrar o assunto e voltar depois', points: 2 },
      { label: '“Vamos finalizar por aqui e retomar esse ponto na sexta-feira.”', points: 3 },
    ],
  },
  {
    skill: 'Viagens & Cotidiano',
    q: 'Se seu voo atrasar no exterior e você precisar remarcar no balcão da companhia aérea:',
    options: [
      { label: 'Usaria um aplicativo tradutor ou pediria ajuda em português', points: 1 },
      { label: 'Conseguiria explicar o problema com frases simples, mesmo nervoso', points: 2 },
      { label: 'Negociaria novo voo, assento e voucher de hotel com tranquilidade', points: 3 },
    ],
  },
  {
    skill: 'Trabalho & Escrita',
    q: 'Como você escreve e-mails, mensagens ou apresentações em inglês hoje?',
    options: [
      { label: 'Escrevo tudo em português e traduzo do zero em ferramentas', points: 1 },
      { label: 'Escrevo direto em inglês, mas reviso bastante para evitar erros', points: 2 },
      { label: 'Escrevo com naturalidade adaptando o tom (formal ou descontraído)', points: 3 },
    ],
  },
  {
    skill: 'Pronúncia & Clareza',
    q: 'Quando estrangeiros ou colegas ouvem você falar inglês:',
    options: [
      { label: 'Ainda evito falar em voz alta por insegurança na pronúncia', points: 1 },
      { label: 'Eles me entendem, mas às vezes preciso repetir palavras específicas', points: 2 },
      { label: 'A comunicação flui bem; quero refinar ritmo, entonação e naturalidade', points: 3 },
    ],
  },
];

const LEVEL_OUTCOMES: Record<
  LandingLevelBand,
  {
    badge: string;
    title: string;
    planName: string;
    planLessons: number;
    desc: string;
    outcomes: string[];
  }
> = {
  'A1-A2': {
    badge: 'A1–A2 · Fundamentos',
    title: 'Do primeiro contato à segurança nas conversas essenciais',
    planName: 'Evolução',
    planLessons: 6,
    desc: 'Base sólida sem decoreba: você pratica frases úteis, pronúncia e escuta em contextos reais desde a primeira aula.',
    outcomes: [
      'Apresentar-se e manter diálogos cotidianos com clareza',
      'Entender perguntas comuns em viagens e atendimento',
      'Perder o medo de falar com acompanhamento individual',
    ],
  },
  'B1-B2': {
    badge: 'B1–B2 · Autonomia',
    title: 'Destrave a fluência para reuniões, viagens e conversas sem tradução mental',
    planName: 'Constância',
    planLessons: 8,
    desc: 'Transforme o inglês que você já entende em fala espontânea, com repertório natural e correção gentil.',
    outcomes: [
      'Participar de reuniões e conversas longas com fluidez',
      'Expandir expressões naturais e phrasal verbs do dia a dia',
      'Corrigir vícios comuns de brasileiros no inglês',
    ],
  },
  'C1-C2': {
    badge: 'C1–C2 · Alta Performance',
    title: 'Refinamento, naturalidade e domínio em contextos exigentes',
    planName: 'Intensivo',
    planLessons: 12,
    desc: 'Aprimore nuances, argumentação, liderança e ritmo de fala para entrevistas executivas ou vida no exterior.',
    outcomes: [
      'Negociar, apresentar e argumentar com naturalidade',
      'Refinar entonação, precisão lexical e estilo',
      'Manter o inglês afiado com prática de alto nível',
    ],
  },
};

export function InteractiveLevelQuiz() {
  const ctx = useLandingIntentOptional();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [manualBand, setManualBand] = useState<LandingLevelBand | null>(null);

  const finished = answers.length === QUIZ_QUESTIONS.length || manualBand !== null;
  const total = answers.reduce((a, b) => a + b, 0);
  const scoreToBand = (sum: number): LandingLevelBand =>
    sum <= 13 ? 'A1-A2' : sum <= 19 ? 'B1-B2' : 'C1-C2';
  const computedBand: LandingLevelBand = manualBand || scoreToBand(total);
  const info = LEVEL_OUTCOMES[computedBand];

  const applyBand = (band: LandingLevelBand, fromQuiz: boolean) => {
    ctx?.setLevel(band, fromQuiz);
    const rec = LEVEL_OUTCOMES[band];
    ctx?.setPlan(rec.planName, rec.planLessons);
  };

  const handleAnswer = (points: number) => {
    const next = [...answers.slice(0, step), points];
    setAnswers(next);
    if (next.length < QUIZ_QUESTIONS.length) {
      setStep(next.length);
    } else {
      const sum = next.reduce((a, b) => a + b, 0);
      applyBand(scoreToBand(sum), true);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
      setAnswers((prev) => prev.slice(0, step - 1));
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setManualBand(null);
  };

  return (
    <div className="rounded-[2rem] border border-blue-200/80 bg-white p-6 shadow-lg shadow-blue-950/[0.04] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-1 text-xs font-extrabold text-blue-700">
          <Sparkles size={13} /> Teste de nível ({QUIZ_QUESTIONS.length} perguntas · 2 min)
        </span>

        {/* Atalho para inspecionar níveis diretamente */}
        <div className="flex items-center gap-1.5">
          <span className="hidden text-[11px] font-semibold text-slate-400 sm:inline">
            Ou já sabe seu nível?
          </span>
          {(['A1-A2', 'B1-B2', 'C1-C2'] as LandingLevelBand[]).map((band) => (
            <button
              key={band}
              type="button"
              onClick={() => {
                setManualBand(band);
                applyBand(band, true);
              }}
              className={`rounded-full px-3 py-1 text-[11px] font-extrabold transition-all ${
                finished && computedBand === band
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300'
              }`}
            >
              {band}
            </button>
          ))}
        </div>
      </div>

      {/* Barra de progresso */}
      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#0066F6] via-[#0098DB] to-[#FB923C] transition-all duration-300"
          style={{ width: `${finished ? 100 : Math.round(((step + 1) / QUIZ_QUESTIONS.length) * 100)}%` }}
        />
      </div>

      {!finished ? (
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Pergunta {step + 1} de {QUIZ_QUESTIONS.length}
              </p>
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                {QUIZ_QUESTIONS[step].skill}
              </span>
            </div>
            {step > 0 && (
              <button
                type="button"
                onClick={handleBack}
                className="border-0 bg-transparent px-2 py-1 text-xs font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              >
                ← Pergunta anterior
              </button>
            )}
          </div>
          <h3 className="mt-2 text-xl font-extrabold text-[#0c2340]">{QUIZ_QUESTIONS[step].q}</h3>
          <div className="mt-5 grid gap-3">
            {QUIZ_QUESTIONS[step].options.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => handleAnswer(opt.points)}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-left text-sm font-semibold text-slate-700 transition-all hover:border-blue-400 hover:bg-blue-50/70 hover:text-[#0c2340]"
              >
                <span>{opt.label}</span>
                <ArrowRight
                  size={16}
                  className="shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-600"
                />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 animate-talke-enter lg:grid-cols-12 lg:items-center">
          <div className="space-y-3 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-extrabold text-emerald-700 border border-emerald-200">
              <CheckCircle2 size={14} /> {info.badge} · Match ativado nos professores abaixo
            </span>
            <h3 className="text-2xl font-extrabold text-[#0c2340]">{info.title}</h3>
            <p className="text-sm leading-relaxed text-slate-600">{info.desc}</p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#professores"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0066F6] to-[#0284C7] px-5 py-3 text-xs font-extrabold text-white no-underline shadow-md shadow-blue-600/20 hover:from-blue-700 hover:to-sky-700"
              >
                Ver professores com match <ArrowRight size={15} />
              </a>
              <a
                href="#planos"
                className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs font-extrabold text-blue-700 no-underline hover:bg-blue-100"
              >
                Plano sugerido: {info.planName} ({info.planLessons} aulas)
              </a>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw size={13} /> Refazer
              </button>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-blue-100 bg-[#f6fafe] p-5 lg:col-span-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
              O que você destrava nesta trilha
            </p>
            {info.outcomes.map((item) => (
              <p key={item} className="flex items-start gap-2.5 text-sm font-medium text-slate-700">
                <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-500" size={17} />
                <span>{item}</span>
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

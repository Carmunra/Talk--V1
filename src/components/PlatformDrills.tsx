import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';

interface DrillQuestion {
  id: string;
  category: string;
  prompt: string;
  translation: string;
  options: string[];
  correctIdx: number;
  explanation: string;
}

const DRILLS: DrillQuestion[] = [
  {
    id: 'd1',
    category: 'Carreira & Tech',
    prompt: '“Let’s ___ this meeting and send the notes on Slack.”',
    translation: 'Vamos encerrar esta reunião e enviar as notas no Slack.',
    options: ['wrap up', 'close down', 'finish out'],
    correctIdx: 0,
    explanation: '“Wrap up” é o phrasal verb mais natural em inglês para encerrar uma reunião ou tarefa.',
  },
  {
    id: 'd2',
    category: 'Viagens',
    prompt: '“Could I have a ___ seat, please?”',
    translation: 'Poderia me dar um assento na janela, por favor?',
    options: ['glass', 'window', 'view'],
    correctIdx: 1,
    explanation: 'Em voos, sempre usamos “window seat” (janela) ou “aisle seat” (corredor).',
  },
  {
    id: 'd3',
    category: 'Conversação',
    prompt: '“I’ve been ___ with my friends a lot lately.”',
    translation: 'Tenho saído / passado bastante tempo com meus amigos ultimamente.',
    options: ['staying', 'hanging out', 'making out'],
    correctIdx: 1,
    explanation: 'Brasileiros costumam traduzir “ficar com amigos” como “stay”, mas o natural é “hang out”.',
  },
  {
    id: 'd4',
    category: 'Gramática real',
    prompt: '“I ___ 29 years old and I live in São Paulo.”',
    translation: 'Tenho 29 anos e moro em São Paulo.',
    options: ['have', 'am', 'make'],
    correctIdx: 1,
    explanation: 'Em inglês, idade usa sempre o verbo TO BE (“I am 29”), nunca “have”.',
  },
  {
    id: 'd5',
    category: 'Trabalho',
    prompt: '“Sorry, I have a quick ___ about the deadline.”',
    translation: 'Desculpe, tenho uma dúvida rápida sobre o prazo.',
    options: ['doubt', 'question', 'ask'],
    correctIdx: 1,
    explanation: '“Doubt” expressa desconfiança. Para tirar uma dúvida no trabalho, use sempre “question”.',
  },
  {
    id: 'd6',
    category: 'Conversação',
    prompt: '“Something came up — can I take a ___ on dinner?”',
    translation: 'Surgiu um imprevisto — posso deixar o jantar para uma próxima?',
    options: ['rain check', 'time back', 'next ticket'],
    correctIdx: 0,
    explanation: '“Take a rain check” é uma expressão super natural para remarcar um convite educadamente.',
  },
];

export function PlatformDrills({ onEarnXp }: { onEarnXp: (amount: number, msg: string) => void }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = DRILLS[idx];
  const isCorrect = picked === q.correctIdx;

  const choose = (optionIdx: number) => {
    if (picked !== null) return;
    setPicked(optionIdx);
    if (optionIdx === q.correctIdx) {
      setScore((s) => s + 1);
      onEarnXp(20, 'Resposta certa! +20 XP adicionados.');
    }
  };

  const next = () => {
    if (idx + 1 < DRILLS.length) {
      setIdx(idx + 1);
      setPicked(null);
    } else {
      setDone(true);
    }
  };

  const restart = () => {
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-sm space-y-4">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <Sparkles size={26} />
        </div>
        <h3 className="text-2xl font-extrabold text-[#0c2340]">
          Desafio concluído: {score} de {DRILLS.length} acertos!
        </h3>
        <p className="text-sm text-slate-600">
          Você praticou expressões reais que evitam traduções literais no trabalho, viagens e
          conversação.
        </p>
        <button
          type="button"
          onClick={restart}
          className="inline-flex items-center gap-2 rounded-xl border-0 bg-[#0c2340] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-slate-800"
        >
          <RotateCcw size={14} /> Praticar novamente
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-blue-200/80 bg-white p-7 shadow-sm space-y-5">
      <div className="flex items-center justify-between text-xs font-extrabold">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">{q.category}</span>
        <span className="text-slate-400">
          Drill {idx + 1} de {DRILLS.length} · {score} acertos
        </span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#0066F6] to-[#FB923C] transition-all duration-300"
          style={{ width: `${Math.round(((idx + 1) / DRILLS.length) * 100)}%` }}
        />
      </div>

      <div>
        <h3 className="text-xl font-extrabold text-[#0c2340]">{q.prompt}</h3>
        <p className="mt-1 text-xs text-slate-500">{q.translation}</p>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3">
        {q.options.map((opt, i) => {
          let style = 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-blue-400';
          if (picked !== null) {
            if (i === q.correctIdx) style = 'border-emerald-500 bg-emerald-50 text-emerald-900';
            else if (i === picked) style = 'border-rose-400 bg-rose-50 text-rose-900';
          }
          return (
            <button
              key={opt}
              type="button"
              disabled={picked !== null}
              onClick={() => choose(i)}
              className={`rounded-2xl border p-4 text-center text-sm font-extrabold transition-all ${style}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div
          className={`animate-talke-enter rounded-2xl border p-4 text-xs ${
            isCorrect
              ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
              : 'border-amber-200 bg-amber-50/70 text-amber-900'
          }`}
        >
          <p className="flex items-center gap-1.5 font-extrabold">
            {isCorrect ? (
              <>
                <CheckCircle2 size={15} className="text-emerald-600" /> Excelente! (+20 XP)
              </>
            ) : (
              <>
                <XCircle size={15} className="text-rose-600" /> A forma mais natural é “
                {q.options[q.correctIdx]}”.
              </>
            )}
          </p>
          <p className="mt-1.5 leading-relaxed">{q.explanation}</p>
          <button
            type="button"
            onClick={next}
            className="mt-3 inline-flex items-center gap-1.5 rounded-xl border-0 bg-[#0c2340] px-4 py-2 text-xs font-extrabold text-white hover:bg-slate-800"
          >
            {idx + 1 < DRILLS.length ? 'Próxima frase' : 'Ver resultado'} <ArrowRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}

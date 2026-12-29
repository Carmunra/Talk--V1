import { useState } from 'react';
import { Calendar, CheckCircle2, ChevronLeft, ChevronRight, Clock, Video, X } from 'lucide-react';

export interface CalendarSlot {
  id: string; // e.g. "mon-08:00"
  dayKey: DayKey;
  time: string;
  open: boolean;
  bookedBy: string;
}

export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export const WEEK_DAYS: { key: DayKey; short: string; full: string }[] = [
  { key: 'mon', short: 'Seg', full: 'Segunda' },
  { key: 'tue', short: 'Ter', full: 'Terça' },
  { key: 'wed', short: 'Qua', full: 'Quarta' },
  { key: 'thu', short: 'Qui', full: 'Quinta' },
  { key: 'fri', short: 'Sex', full: 'Sexta' },
  { key: 'sat', short: 'Sáb', full: 'Sábado' },
  { key: 'sun', short: 'Dom', full: 'Domingo' },
];

export const TIME_ROWS = ['08:00', '09:00', '10:00', '12:00', '14:00', '16:00', '18:00', '19:00', '20:00', '21:00'];

const DEFAULT_OPEN = new Set([
  'mon-09:00',
  'mon-18:00',
  'mon-19:00',
  'tue-08:00',
  'tue-10:00',
  'tue-19:00',
  'tue-20:00',
  'wed-09:00',
  'wed-14:00',
  'wed-19:00',
  'thu-09:00',
  'thu-18:00',
  'thu-20:00',
  'fri-08:00',
  'fri-12:00',
  'fri-16:00',
  'sat-09:00',
  'sat-10:00',
  'sat-14:00',
  'sun-10:00',
]);

const DEFAULT_BOOKED: Record<string, string> = {
  'tue-08:00': 'Ana Paula',
  'wed-19:00': 'Ana Paula',
};

export function createInitialWeeklySlots(): CalendarSlot[] {
  const list: CalendarSlot[] = [];
  for (const day of WEEK_DAYS) {
    for (const time of TIME_ROWS) {
      const id = `${day.key}-${time}`;
      list.push({
        id,
        dayKey: day.key,
        time,
        open: DEFAULT_OPEN.has(id) || Boolean(DEFAULT_BOOKED[id]),
        bookedBy: DEFAULT_BOOKED[id] || '',
      });
    }
  }
  return list;
}

function getMondayOfWeek(weekOffset: number): Date {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon
  const diffToMon = day === 0 ? -6 : 1 - day;
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMon + weekOffset * 7);
  return monday;
}

function formatDayNumber(monday: Date, offsetDays: number): string {
  const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + offsetDays);
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
}

interface WeeklyCalendarGridProps {
  mode: 'teacher' | 'student';
  slots: CalendarSlot[];
  credits?: number;
  onToggleTeacherSlot?: (slotId: string) => void;
  onBookStudentSlot?: (slotId: string) => void;
  onCancelStudentSlot?: (slotId: string) => void;
}

export function WeeklyCalendarGrid({
  mode,
  slots,
  credits = 0,
  onToggleTeacherSlot,
  onBookStudentSlot,
  onCancelStudentSlot,
}: WeeklyCalendarGridProps) {
  const [weekOffset, setWeekOffset] = useState(0);
  const [pendingSlotId, setPendingSlotId] = useState<string | null>(null);

  const monday = getMondayOfWeek(weekOffset);
  const slotMap = new Map(slots.map((s) => [s.id, s]));

  const openCount = slots.filter((s) => s.open && !s.bookedBy).length;
  const bookedCount = slots.filter((s) => Boolean(s.bookedBy)).length;
  const pendingSlot = pendingSlotId ? slotMap.get(pendingSlotId) : null;
  const pendingDay = pendingSlot ? WEEK_DAYS.find((d) => d.key === pendingSlot.dayKey) : null;

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6 space-y-5">
      {/* Cabeçalho do calendário */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue-600">
            <Calendar size={14} />
            <span>
              {mode === 'teacher'
                ? 'Agenda do Professor · Segunda a Domingo'
                : 'Horários disponíveis · Marina Duarte'}
            </span>
          </div>
          <h2 className="mt-1 text-xl font-extrabold text-[#0c2340]">
            {mode === 'teacher'
              ? 'Clique nos horários para abrir ou bloquear para alunos'
              : 'Escolha um horário verde para agendar sua aula de 50 min'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              aria-label="Semana anterior"
              onClick={() => setWeekOffset((w) => w - 1)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-0 bg-white p-0 text-slate-700 shadow-2xs hover:bg-blue-50 hover:text-blue-700"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => setWeekOffset(0)}
              className="rounded-lg border-0 bg-transparent px-3 py-1 text-xs font-extrabold text-[#0c2340] hover:bg-white"
            >
              {weekOffset === 0
                ? 'Esta semana'
                : weekOffset > 0
                  ? `+${weekOffset} sem.`
                  : `${weekOffset} sem.`}
            </button>
            <button
              type="button"
              aria-label="Próxima semana"
              onClick={() => setWeekOffset((w) => w + 1)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-0 bg-white p-0 text-slate-700 shadow-2xs hover:bg-blue-50 hover:text-blue-700"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-xl bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700">
            <Clock size={13} /> Brasília (BRT)
          </span>
        </div>
      </div>

      {/* Legenda + Contadores */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 px-4 py-3 text-xs">
        <div className="flex flex-wrap items-center gap-4 font-semibold text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-emerald-500" />
            Disponível ({openCount})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-blue-600" />
            Reservado ({bookedCount})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full border border-slate-300 bg-slate-100" />
            Indisponível
          </span>
        </div>
        {mode === 'student' && (
          <span className="font-extrabold text-[#0c2340]">
            Seu saldo: <span className="text-blue-600">{credits} aulas</span>
          </span>
        )}
      </div>

      {/* Barra de confirmação inline para o aluno */}
      {mode === 'student' && pendingSlot && pendingDay && (
        <div className="animate-talke-enter flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-300 bg-blue-50/80 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Video size={17} />
            </span>
            <div>
              <p className="text-sm font-extrabold text-[#0c2340]">
                Confirmar aula: {pendingDay.full} às {pendingSlot.time}
              </p>
              <p className="text-xs text-slate-600">
                50 minutos ao vivo no Google Meet · consome 1 crédito (cancelamento grátis até 24h)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPendingSlotId(null)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              <X size={14} /> Cancelar
            </button>
            <button
              type="button"
              onClick={() => {
                onBookStudentSlot?.(pendingSlot.id);
                setPendingSlotId(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border-0 bg-gradient-to-r from-[#0066F6] to-[#0284C7] px-4 py-2 text-xs font-extrabold text-white shadow-sm hover:from-blue-700 hover:to-sky-700"
            >
              <CheckCircle2 size={14} /> Confirmar reserva
            </button>
          </div>
        </div>
      )}

      {/* Grade 7 colunas: Segunda a Domingo */}
      <div className="overflow-x-auto pb-1">
        <div className="min-w-[760px]">
          {/* Cabeçalho dos 7 dias */}
          <div className="grid grid-cols-8 gap-2 pb-3 text-center">
            <div className="flex items-center justify-center text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Horário
            </div>
            {WEEK_DAYS.map((day, idx) => (
              <div
                key={day.key}
                className="rounded-2xl border border-slate-200/80 bg-[#f6fafe] py-2.5"
              >
                <p className="text-xs font-extrabold text-[#0c2340]">{day.short}</p>
                <p className="text-[11px] font-semibold text-slate-500">
                  {formatDayNumber(monday, idx)}
                </p>
              </div>
            ))}
          </div>

          {/* Linhas de horário */}
          <div className="space-y-2">
            {TIME_ROWS.map((time) => (
              <div key={time} className="grid grid-cols-8 gap-2">
                <div className="flex items-center justify-center rounded-xl bg-slate-50 text-xs font-extrabold text-slate-600">
                  {time}
                </div>

                {WEEK_DAYS.map((day) => {
                  const id = `${day.key}-${time}`;
                  const slot = slotMap.get(id);
                  if (!slot) return <div key={id} />;

                  const isBooked = Boolean(slot.bookedBy);
                  const isOpen = slot.open && !isBooked;
                  const isPending = pendingSlotId === id;

                  if (mode === 'teacher') {
                    return (
                      <button
                        key={id}
                        type="button"
                        disabled={isBooked}
                        onClick={() => onToggleTeacherSlot?.(id)}
                        title={
                          isBooked
                            ? `Reservado por ${slot.bookedBy}`
                            : isOpen
                              ? 'Clique para bloquear este horário'
                              : 'Clique para abrir este horário aos alunos'
                        }
                        className={`flex h-11 flex-col items-center justify-center rounded-xl border px-1.5 py-1 text-[11px] font-extrabold transition-all ${
                          isBooked
                            ? 'border-blue-300 bg-blue-600 text-white opacity-100'
                            : isOpen
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                              : 'border-slate-200/80 bg-slate-50/70 text-slate-400 hover:border-blue-300 hover:bg-blue-50/40 hover:text-blue-700'
                        }`}
                      >
                        {isBooked ? (
                          <span className="truncate max-w-full">{slot.bookedBy.split(' ')[0]}</span>
                        ) : isOpen ? (
                          <span>Disponível</span>
                        ) : (
                          <span>—</span>
                        )}
                      </button>
                    );
                  }

                  // Student mode
                  if (isBooked) {
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onCancelStudentSlot?.(id)}
                        title="Clique para cancelar e devolver o crédito"
                        className="flex h-11 flex-col items-center justify-center rounded-xl border border-blue-600 bg-blue-600 px-1.5 py-1 text-[11px] font-extrabold text-white hover:bg-blue-700"
                      >
                        <span>Sua aula</span>
                      </button>
                    );
                  }

                  if (isOpen) {
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setPendingSlotId(isPending ? null : id)}
                        className={`flex h-11 flex-col items-center justify-center rounded-xl border px-1.5 py-1 text-[11px] font-extrabold transition-all ${
                          isPending
                            ? 'border-blue-600 bg-blue-50 text-blue-800 ring-2 ring-blue-500/30'
                            : 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:border-emerald-500 hover:bg-emerald-100'
                        }`}
                      >
                        <span>{isPending ? 'Selecionado' : time}</span>
                      </button>
                    );
                  }

                  return (
                    <div
                      key={id}
                      aria-hidden="true"
                      className="flex h-11 items-center justify-center rounded-xl border border-slate-100 bg-slate-50/50 text-[11px] font-semibold text-slate-300"
                    >
                      —
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useMemo, useState } from 'react';
import {
  Search,
  Star,
  CheckCircle,
  Calendar,
  Sparkles,
  ArrowRight,
  Target,
  RotateCcw,
  Users,
  Award,
  Clock,
  Play,
} from 'lucide-react';
import {
  Teacher,
  Student,
  ProficiencyLevelLabels,
  LearningGoal,
  LearningGoalLabels,
} from '../domain/types';
import { MatchingService } from '../domain/services/matchingService';
import { useLandingIntentOptional } from '../context/LandingIntentContext';

interface TeacherDirectoryProps {
  teachers: Teacher[];
  currentStudent: Student | null;
  monthlyOnly?: boolean;
  onSelectTeacher: (teacher: Teacher) => void;
  onBookTeacher: (teacher: Teacher) => void;
  onGoToDiagnostic: () => void;
}

export const TeacherDirectory: React.FC<TeacherDirectoryProps> = ({
  teachers,
  currentStudent,
  monthlyOnly = false,
  onSelectTeacher,
  onBookTeacher,
  onGoToDiagnostic,
}) => {
  const ctx = useLandingIntentOptional();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGoal, setSelectedGoal] = useState<string>('ALL');
  const [selectedLevel, setSelectedLevel] = useState<string>('ALL');
  const [maxPrice, setMaxPrice] = useState<number>(200);
  const [pickedSlotKey, setPickedSlotKey] = useState<string | null>(null);

  const hasActiveFilters =
    searchTerm.trim().length > 0 ||
    selectedGoal !== 'ALL' ||
    selectedLevel !== 'ALL' ||
    (!monthlyOnly && maxPrice < 200);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedGoal('ALL');
    setSelectedLevel('ALL');
    setMaxPrice(200);
  };

  // Virtual student for pre-login Match % using LandingIntentContext (Hero/Quiz)
  const effectiveStudent = useMemo<Student | null>(() => {
    if (currentStudent) return currentStudent;
    if (!ctx) return null;
    return {
      id: 'visitor-preview',
      name: 'Visitante',
      email: '',
      level: ctx.proficiencyNumber,
      goal: ctx.intent.goal,
      hasCompletedDiagnostic: true,
      walletBalanceBrl: 0,
      totalLessonsCompleted: 0,
      createdAt: '',
    };
  }, [currentStudent, ctx]);

  // Compute matching for each teacher (both logged-in and pre-login visitors)
  const rankedTeachers = effectiveStudent
    ? MatchingService.rankTeachers(effectiveStudent, teachers)
    : teachers.map((t) => ({
        teacher: t,
        matchScore: 0,
        matchReasons: [],
        isGoalMatch: false,
        isLevelMatch: false,
        isAvailabilityMatch: true,
      }));

  // Apply filters
  const filtered = rankedTeachers.filter(({ teacher }) => {
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchText =
        teacher.name.toLowerCase().includes(q) ||
        teacher.headline.toLowerCase().includes(q) ||
        teacher.bio.toLowerCase().includes(q);
      if (!matchText) return false;
    }

    if (selectedGoal !== 'ALL') {
      if (!teacher.specialties.includes(selectedGoal as LearningGoal)) return false;
    }

    if (selectedLevel !== 'ALL') {
      const lvlNum = Number(selectedLevel);
      if (!teacher.levelsTaught.includes(lvlNum)) return false;
    }

    if (!monthlyOnly && teacher.hourlyPriceBrl > maxPrice) return false;

    return true;
  });

  return (
    <div className="space-y-6">
      {/* Diagnostic Callout if student hasn't completed it */}
      {currentStudent && !currentStudent.hasCompletedDiagnostic && (
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0066F6] via-[#0284C7] to-[#0098DB] p-6 text-white shadow-lg shadow-blue-600/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h3 className="font-extrabold text-base">
                Descubra seu Nível e Objetivos com a Talkê!
              </h3>
              <p className="text-xs text-blue-50 mt-0.5">
                Responda nosso diagnóstico rápido de 3 minutos para receber o match ideal de
                professores.
              </p>
            </div>
          </div>
          <button
            onClick={onGoToDiagnostic}
            className="px-5 py-2.5 bg-white text-[#0c2340] border-0 hover:bg-blue-50 text-xs font-extrabold rounded-xl shadow-xs transition-colors shrink-0 flex items-center gap-1.5"
          >
            <span>Fazer Diagnóstico Gratuito</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Search & Filters Bar */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm shadow-slate-900/[0.03] space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-[#0c2340]">
              Encontre seu Professor de Inglês Ideal
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {ctx && !currentStudent
                ? `Ordenados pelo seu perfil atual (${ctx.intent.level} · ${LearningGoalLabels[ctx.intent.goal].split(' ')[0]}).`
                : 'Professores qualificados, com metodologia comunicativa e foco nos seus objetivos.'}
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Buscar por nome, especialidade..."
              aria-label="Buscar professores"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 text-xs border border-slate-200 rounded-xl bg-slate-50/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Filters Grid */}
        <div
          className={`pt-4 border-t border-slate-100 grid grid-cols-1 gap-3 text-xs ${
            monthlyOnly ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
          }`}
        >
          <div>
            <label className="text-slate-600 font-bold mb-1.5 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-blue-600" />
              Objetivo / Especialidade
            </label>
            <select
              aria-label="Filtrar por objetivo"
              value={selectedGoal}
              onChange={(e) => setSelectedGoal(e.target.value)}
              className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50/60 focus:bg-white"
            >
              <option value="ALL">Todos os Objetivos</option>
              {Object.entries(LearningGoalLabels).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-slate-600 font-bold mb-1.5 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
              Nível Atendido (CEFR)
            </label>
            <select
              aria-label="Filtrar por nível"
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50/60 focus:bg-white"
            >
              <option value="ALL">Todos os Níveis (A1 ao C2)</option>
              {Object.entries(ProficiencyLevelLabels).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {!monthlyOnly && (
            <div>
              <div className="flex justify-between items-center mb-1.5 font-bold text-slate-600">
                <span>Preço Máximo</span>
                <span className="text-blue-600 font-extrabold">Até R$ {maxPrice} / aula</span>
              </div>
              <input
                type="range"
                aria-label="Preço máximo por aula"
                min="50"
                max="200"
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-blue-600"
              />
            </div>
          )}
        </div>

        {hasActiveFilters && (
          <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
            <span className="font-semibold text-slate-500">
              {filtered.length}{' '}
              {filtered.length === 1 ? 'professor encontrado' : 'professores encontrados'}
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 border-0 bg-transparent px-2 py-1 text-xs font-bold text-blue-600 hover:bg-blue-50"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Limpar filtros
            </button>
          </div>
        )}
      </div>

      {/* Teachers Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(({ teacher, matchScore, matchReasons }) => {
            const openSlots = (teacher.availability || [])
              .filter((slot) => slot.isAvailable)
              .slice(0, 3);
            const isPickedTeacher = ctx?.intent.teacherName === teacher.name;

            return (
              <div
                key={teacher.id}
                className={`bg-white rounded-3xl border p-6 shadow-sm shadow-slate-900/[0.03] flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/[0.06] transition-all duration-300 group ${
                  isPickedTeacher
                    ? 'border-blue-500 ring-2 ring-blue-500/20'
                    : 'border-slate-200/90 hover:border-blue-300'
                }`}
              >
                <div>
                  {/* Top Row: Avatar & Match Badge */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={teacher.avatarUrl || '/avatar.svg'}
                        alt={teacher.name}
                        className="w-14 h-14 rounded-2xl object-cover border-2 border-blue-500/15 group-hover:border-blue-500 transition-colors shadow-xs"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-extrabold text-[#0c2340] text-sm">{teacher.name}</h3>
                          {teacher.isVerified && (
                            <span title="Professor Verificado">
                              <CheckCircle className="w-4 h-4 text-blue-500 shrink-0" />
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 mt-0.5 text-xs text-amber-600 font-bold">
                          <span className="inline-flex items-center gap-0.5">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                            {teacher.rating.toFixed(2)}
                          </span>
                          <span className="text-slate-400 font-normal">
                            ({teacher.totalReviews})
                          </span>
                          {teacher.totalLessonsCompleted > 0 && (
                            <span className="text-[11px] font-semibold text-slate-500">
                              · {teacher.totalLessonsCompleted} aulas
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {effectiveStudent && matchScore > 0 && (
                      <div className="text-right shrink-0">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 text-blue-700 text-[11px] font-extrabold shadow-2xs">
                          <Sparkles className="w-3 h-3 text-amber-500" />
                          {matchScore}% Match
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Headline */}
                  <p className="text-xs text-slate-600 mt-4 font-medium line-clamp-2 leading-relaxed">
                    {teacher.headline}
                  </p>

                  {/* Certifications & Video intro (conditional, real Teacher fields) */}
                  {(teacher.certifications?.length > 0 || teacher.videoIntroUrl) && (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {teacher.certifications?.slice(0, 2).map((cert) => (
                        <span
                          key={cert}
                          className="inline-flex items-center gap-1 rounded-lg border border-emerald-100 bg-emerald-50/70 px-2 py-0.5 text-[10px] font-bold text-emerald-800"
                        >
                          <Award className="w-3 h-3" /> {cert}
                        </span>
                      ))}
                      {teacher.videoIntroUrl && (
                        <a
                          href={teacher.videoIntroUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700 no-underline hover:bg-blue-100"
                        >
                          <Play className="w-2.5 h-2.5" /> Vídeo intro
                        </a>
                      )}
                    </div>
                  )}

                  {/* Reason Snippet */}
                  {matchReasons.length > 0 && (
                    <div className="mt-3 text-[11px] text-cyan-800 bg-cyan-50/70 px-3 py-2 rounded-xl border border-cyan-100 flex items-center gap-1.5">
                      <span className="font-extrabold">Match:</span>
                      <span className="truncate">{matchReasons[0]}</span>
                    </div>
                  )}

                  {/* Specialties & Levels Chips */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {teacher.specialties.slice(0, 2).map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-slate-100 text-slate-700"
                      >
                        {(LearningGoalLabels[s] || String(s)).split(' ')[0]}
                      </span>
                    ))}
                    {teacher.levelsTaught.slice(0, 2).map((l) => (
                      <span
                        key={l}
                        className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-blue-50 text-blue-800"
                      >
                        {(ProficiencyLevelLabels[l] || String(l)).split(' - ')[0]}
                      </span>
                    ))}
                  </div>

                  {/* Clickable Availability Slots (up to 3, Preply/Cambly pattern) */}
                  {openSlots.length > 0 && (
                    <div className="mt-4 border-t border-slate-100 pt-3">
                      <p className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                        <Clock className="w-3 h-3 text-blue-500" /> Próximos horários
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {openSlots.map((slot) => {
                          const slotLabel = `${slot.dayLabel} · ${slot.startTime}`;
                          const key = `${teacher.id}-${slot.id}`;
                          const activeSlot = pickedSlotKey === key;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() => {
                                setPickedSlotKey(key);
                                ctx?.setTeacherSlot(teacher.name, slotLabel);
                              }}
                              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all ${
                                activeSlot
                                  ? 'border-blue-600 bg-blue-600 text-white'
                                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50'
                              }`}
                            >
                              {slotLabel}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom: Price and Buttons */}
                <div className="mt-5 pt-4 border-t border-slate-100">
                  {monthlyOnly ? (
                    <p className="text-xs font-semibold text-slate-500 mb-3">
                      Aula de 50 minutos com seu plano mensal
                    </p>
                  ) : (
                    <div className="flex items-baseline justify-between mb-3">
                      <span className="text-[11px] text-slate-400">Aula particular:</span>
                      <div>
                        <span className="text-xs font-semibold text-slate-500">R$ </span>
                        <span className="text-lg font-extrabold text-[#0c2340]">
                          {teacher.hourlyPriceBrl.toFixed(2).replace('.', ',')}
                        </span>
                        <span className="text-[11px] text-slate-400"> / 50 min</span>
                      </div>
                    </div>
                  )}

                  {isPickedTeacher && ctx && !currentStudent && (
                    <a
                      href={ctx.buildWhatsappUrl(
                        `Olá! Quero agendar minha aula experimental com ${teacher.name}${
                          ctx.intent.slotLabel ? ` (${ctx.intent.slotLabel})` : ''
                        }.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mb-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-extrabold text-white no-underline hover:bg-emerald-700"
                    >
                      Reservar experimental no WhatsApp <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() => onSelectTeacher(teacher)}
                      className="py-2.5 px-3 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors text-center"
                    >
                      Ver Perfil
                    </button>
                    <button
                      onClick={() => {
                        ctx?.setTeacherSlot(teacher.name);
                        onBookTeacher(teacher);
                      }}
                      className="py-2.5 px-3 text-xs font-extrabold text-white border-0 bg-gradient-to-r from-[#0066F6] to-[#0284C7] hover:from-blue-700 hover:to-sky-700 rounded-xl shadow-sm shadow-blue-600/20 transition-all text-center flex items-center justify-center gap-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Agendar</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : teachers.length > 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-10 text-center">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <Users className="w-6 h-6" />
          </div>
          <p className="mt-3 text-sm font-extrabold text-[#0c2340]">
            Nenhum professor corresponde aos filtros atuais
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Tente ajustar a busca ou limpar os filtros para ver todo o time disponível.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-blue-600 border-0 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Limpar filtros
          </button>
        </div>
      ) : null}
    </div>
  );
};

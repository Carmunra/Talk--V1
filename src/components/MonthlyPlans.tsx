import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { MonthlyPlan } from '../domain/monthlyPlans';
import { useLandingIntentOptional } from '../context/LandingIntentContext';

const money = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const moneyDecimal = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function MonthlyPlans({
  plans,
  compact = false,
  onSelect,
  unavailable = false,
}: {
  plans: MonthlyPlan[];
  compact?: boolean;
  onSelect?: (plan: MonthlyPlan) => void;
  unavailable?: boolean;
}) {
  const ctx = useLandingIntentOptional();
  const Heading = compact ? 'h2' : 'h1';
  const PlanHeading = compact ? 'h3' : 'h2';
  const defaultIdx = Math.max(
    0,
    plans.findIndex((p) => p.lessonsPerMonth === 8) >= 0
      ? plans.findIndex((p) => p.lessonsPerMonth === 8)
      : Math.floor(plans.length / 2),
  );
  const [selectedIdx, setSelectedIdx] = useState(defaultIdx);

  // Sync when Quiz recommends a plan
  useEffect(() => {
    if (!ctx?.intent.planLessons) return;
    const match = plans.findIndex((p) => p.lessonsPerMonth === ctx.intent.planLessons);
    if (match >= 0) setSelectedIdx(match);
  }, [ctx?.intent.planLessons, plans]);

  const highlighted = plans[selectedIdx] || plans[0];
  const basePerLesson =
    plans[0] && plans[0].lessonsPerMonth > 0
      ? plans[0].amountCents / plans[0].lessonsPerMonth
      : 0;

  const chooseIndex = (idx: number) => {
    setSelectedIdx(idx);
    const p = plans[idx];
    if (p) ctx?.setPlan(p.name, p.lessonsPerMonth);
  };

  return (
    <section className="mb-8 space-y-8" aria-label="Planos mensais">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
            Investimento transparente
          </p>
          <Heading className="mt-2 text-3xl font-extrabold tracking-tight text-[#0c2340] sm:text-4xl">
            Planos mensais
          </Heading>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Aulas individuais de inglês, 100% online e com duração de 50 minutos. Você pode escolher
            professores diferentes.
          </p>
        </div>

        {/* Simulador interativo de ritmo semanal */}
        {plans.length > 1 && highlighted && (
          <div className="w-full rounded-3xl border border-blue-200/80 bg-white p-5 shadow-sm lg:max-w-md">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-extrabold text-[#0c2340]">
                <Flame size={15} className="text-orange-500" /> Simule seu ritmo mensal
              </span>
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-extrabold text-blue-700">
                {highlighted.lessonsPerMonth} aulas ·{' '}
                {Math.round((highlighted.lessonsPerMonth * 50) / 60)}h de fala/mês
              </span>
            </div>
            <input
              type="range"
              aria-label="Simular quantidade de aulas por mês"
              min={0}
              max={plans.length - 1}
              step={1}
              value={Math.min(selectedIdx, plans.length - 1)}
              onChange={(e) => chooseIndex(Number(e.target.value))}
              className="mt-3 w-full accent-blue-600"
            />
            <div className="mt-1 flex justify-between text-[11px] font-bold text-slate-400">
              <span>{plans[0].lessonsPerMonth} aulas</span>
              <span className="text-blue-700">
                {highlighted.name} (
                {moneyDecimal.format(highlighted.amountCents / highlighted.lessonsPerMonth / 100)}
                /aula)
              </span>
              <span>{plans[plans.length - 1].lessonsPerMonth} aulas</span>
            </div>

            {/* Pílulas rápidas no mobile para alternar o card focal */}
            <div className="mt-3 flex flex-wrap gap-1.5 sm:hidden">
              {plans.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => chooseIndex(idx)}
                  className={`rounded-full px-3 py-1 text-[11px] font-extrabold ${
                    idx === selectedIdx
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  {p.lessonsPerMonth} aulas
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* No mobile (< sm) destaca o Card Focal escolhido pelo slider; em sm+ exibe todos os 5 planos */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {plans.map((plan, index) => {
          const isSelected = index === selectedIdx;
          const perLessonCents =
            plan.lessonsPerMonth > 0 ? plan.amountCents / plan.lessonsPerMonth : 0;
          const savingsPct =
            basePerLesson > 0 && perLessonCents < basePerLesson
              ? Math.round(((basePerLesson - perLessonCents) / basePerLesson) * 100)
              : 0;
          const whatsappPlanUrl = ctx
            ? ctx.buildWhatsappUrl(
                `Olá! Quero agendar minha aula experimental e saber mais sobre o plano ${plan.name} (${plan.lessonsPerMonth} aulas/mês).`,
              )
            : `https://wa.me/5511965802237?text=${encodeURIComponent(
                `Olá! Quero saber mais sobre o plano ${plan.name} (${plan.lessonsPerMonth} aulas/mês) na Talkê.`,
              )}`;

          return (
            <article
              key={plan.id}
              onClick={() => chooseIndex(index)}
              className={`relative cursor-pointer flex-col justify-between rounded-3xl border p-6 transition-all duration-300 ${
                isSelected
                  ? 'flex -translate-y-1.5 border-blue-500 bg-gradient-to-b from-blue-50/80 via-white to-white shadow-xl shadow-blue-900/[0.1] ring-2 ring-blue-500/20'
                  : 'hidden sm:flex border-slate-200/90 bg-white shadow-sm shadow-slate-900/[0.03] hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg'
              }`}
              aria-label={`${plan.lessonsPerMonth} aulas por mês`}
            >
              {isSelected && (
                <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-gradient-to-r from-[#0066F6] to-[#0284C7] px-3 py-1 text-[11px] font-extrabold text-white shadow-sm">
                  <Sparkles size={12} />{' '}
                  {plan.lessonsPerMonth === 8 ? 'Mais escolhido' : 'Seu ritmo'}
                </span>
              )}

              <div>
                <div className="flex items-center justify-between gap-2">
                  <PlanHeading className="text-lg font-extrabold text-[#0c2340]">
                    {plan.name}
                  </PlanHeading>
                  {savingsPct >= 5 && (
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700 border border-emerald-200">
                      -{savingsPct}%/aula
                    </span>
                  )}
                </div>

                <p className="mt-1 inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-700">
                  {plan.lessonsPerMonth} aulas por mês
                </p>

                <div className="mt-5">
                  <p className="text-3xl font-extrabold tracking-tight text-[#0c2340]">
                    {money.format(plan.amountCents / 100)}
                    <span className="ml-1 text-sm font-medium text-slate-500">/ mês</span>
                  </p>
                  {perLessonCents > 0 && (
                    <p className="mt-1.5 text-xs font-semibold text-slate-500">
                      {moneyDecimal.format(perLessonCents / 100)} por aula de 50 min
                    </p>
                  )}
                </div>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="shrink-0 text-emerald-500" />
                    <span>Aulas 100% individuais</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="shrink-0 text-emerald-500" />
                    <span>Acúmulo +1 ciclo & troca livre</span>
                  </li>
                </ul>
              </div>

              {onSelect ? (
                <button
                  disabled={unavailable}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(plan);
                  }}
                  className={`mt-6 w-full rounded-xl py-2.5 text-xs font-extrabold transition-all ${
                    isSelected
                      ? 'border-0 bg-gradient-to-r from-[#0066F6] to-[#0284C7] text-white shadow-md shadow-blue-600/20 hover:from-blue-700 hover:to-sky-700'
                      : 'border border-blue-200 bg-blue-50/80 text-blue-800 hover:border-blue-600 hover:bg-blue-600 hover:text-white'
                  }`}
                >
                  Selecionar {plan.name}
                </button>
              ) : (
                <a
                  href={whatsappPlanUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className={`mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-extrabold no-underline transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#0066F6] to-[#0284C7] text-white shadow-md shadow-blue-600/20 hover:from-blue-700 hover:to-sky-700'
                      : 'border border-blue-200 bg-blue-50/80 text-blue-800 hover:border-blue-600 hover:bg-blue-600 hover:text-white'
                  }`}
                >
                  Começar {plan.name} <ArrowRight size={13} />
                </a>
              )}
            </article>
          );
        })}
      </div>

      {/* Regras claras inline (sem fricção nem dead-end) */}
      <div className="grid gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 text-sm text-slate-600 md:grid-cols-3">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <RefreshCw size={17} />
          </span>
          <p className="text-xs leading-relaxed">
            <strong className="text-[#0c2340]">Acúmulo +1 ciclo:</strong> as aulas não usadas
            acumulam por mais um ciclo mensal.
          </p>
        </div>
        <div className="flex items-start gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <ShieldCheck size={17} />
          </span>
          <p className="text-xs leading-relaxed">
            <strong className="text-[#0c2340]">Cancelamento 24h:</strong> cancele com pelo menos 24
            horas de antecedência para devolver o crédito ao plano, mantendo a validade. Pedidos
            tardios e faltas exigem análise do suporte.
          </p>
        </div>
        <div className="flex items-start gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
            <CheckCircle2 size={17} />
          </span>
          <p className="text-xs leading-relaxed">
            <strong className="text-[#0c2340]">Renovação transparente:</strong> assinatura mensal
            com renovação automática e acompanhamento pelo atendimento.
          </p>
        </div>
      </div>
    </section>
  );
}

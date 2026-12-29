import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Sparkles,
  Video,
} from 'lucide-react';

const date = (value: string) => value?.split('-').reverse().join('/');

export function LaunchHome({
  session,
  config,
  lessons,
  subscriptions,
  checkouts,
  subjectId,
  earnings,
  onNavigate,
  onEnter,
}: any) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, []);
  const profile = session?.profile,
    role = profile?.accountType;
  const mine = lessons.filter((l: any) => role === 'TEACHER' || l.studentId === subjectId);
  const upcoming = mine
    .filter(
      (l: any) =>
        l.isPaid &&
        ['CONFIRMED', 'IN_PROGRESS'].includes(l.status) &&
        l.scheduledAt + l.durationMinutes * 60_000 > now,
    )
    .sort((a: any, b: any) => a.scheduledAt - b.scheduledAt);
  const next = upcoming[0];
  const cycles = subscriptions.flatMap((s: any) => s.cycles).filter((c: any) => c.remaining > 0);
  const credits = cycles.reduce((n: number, c: any) => n + c.remaining, 0);
  const firstExpiry = [...cycles].sort((a: any, b: any) =>
    a.expiresOn.localeCompare(b.expiresOn),
  )[0];
  const pendingConfirmation = mine.filter(
    (l: any) =>
      l.fundingSource === 'ASAAS_SUBSCRIPTION' && l.status === 'COMPLETED' && !l.payerConfirmedAt,
  );

  return (
    <section className="space-y-6 animate-talke-enter" aria-label="Resumo da sua conta">
      <header className="rounded-3xl border border-blue-100 bg-gradient-to-r from-[#eaf4fd] via-white to-[#f0fafd] p-6 sm:p-8">
        <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-blue-600">
          <Sparkles size={14} /> Sua Talkê
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0c2340]">
          Olá, {profile?.name?.split(' ')[0] || 'bem-vindo'}!
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          {role === 'TEACHER'
            ? 'Sua agenda, aulas e repasses em um só lugar.'
            : role === 'GUARDIAN'
              ? 'Acompanhe as aulas do dependente selecionado.'
              : 'Seu próximo passo para aprender inglês.'}
        </p>
      </header>

      {session?.isAdmin && (
        <section className="card space-y-3 border-blue-200 bg-blue-50/40">
          <h2 className="font-extrabold text-xl text-[#0c2340]">Atendimento e operação</h2>
          <p className="text-sm text-slate-600">
            Acompanhe relatos de segurança, aprovações e operações financeiras na fila de
            prioridades.
          </p>
          <button
            onClick={() => onNavigate('admin')}
            className="border-0 bg-[#0c2340] text-white hover:bg-slate-800"
          >
            Administrar plataforma
          </button>
        </section>
      )}

      {role === 'GUARDIAN' && subjectId === profile?.id && (
        <div className="card space-y-3 border-amber-200 bg-amber-50/50">
          <h2 className="font-extrabold text-[#0c2340]">Selecione quem vai estudar</h2>
          <p className="text-sm text-slate-600">
            Escolha um dependente acima ou acompanhe seu cadastro na área Família.
          </p>
          <button onClick={() => onNavigate('family')}>Gerenciar família</button>
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-3">
        <article className="card flex flex-col justify-between space-y-4 md:col-span-2">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue-600">
              <Calendar size={15} /> Agenda
            </div>
            <h2 className="mt-1 font-extrabold text-xl text-[#0c2340]">Próxima aula</h2>
            {next ? (
              <div className="mt-4 space-y-2 rounded-2xl border border-blue-100 bg-blue-50/50 p-4">
                <p className="text-2xl font-extrabold text-[#0c2340]">
                  {date(next.scheduledDate)} às {next.startTime}
                </p>
                <p className="text-sm font-medium text-slate-600">
                  {role === 'TEACHER' ? next.studentName : next.teacherName} · 50 minutos · horário
                  de Brasília
                </p>
                {now < next.scheduledAt - 10 * 60_000 && (
                  <p className="flex items-center gap-1.5 text-xs text-slate-500 pt-1">
                    <Clock size={14} /> A entrada abre 10 minutos antes do início.
                  </p>
                )}
              </div>
            ) : (
              <p className="mt-3 text-sm text-slate-600">
                Você ainda não tem uma próxima aula confirmada.
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {next ? (
              <>
                {now >= next.scheduledAt - 10 * 60_000 && (
                  <button
                    onClick={() => onEnter(next)}
                    className="inline-flex items-center gap-2 border-0 bg-gradient-to-r from-[#0066F6] to-[#0284C7] text-white shadow-sm hover:from-blue-700 hover:to-sky-700"
                  >
                    <Video size={16} /> Entrar na aula
                  </button>
                )}
                <button onClick={() => onNavigate('lessons')}>Ver minhas aulas</button>
              </>
            ) : (
              <button
                onClick={() =>
                  onNavigate(
                    role === 'TEACHER'
                      ? 'teacher-profile'
                      : credits || config.paymentsEnabled
                        ? 'teachers'
                        : 'plans',
                  )
                }
                className="inline-flex items-center gap-2 border-0 bg-gradient-to-r from-[#0066F6] to-[#0284C7] text-white shadow-sm hover:from-blue-700 hover:to-sky-700"
              >
                {role === 'TEACHER'
                  ? 'Ajustar disponibilidade'
                  : credits || config.paymentsEnabled
                    ? 'Agendar uma aula'
                    : subscriptions.some((s: any) => s.status !== 'CANCELLED')
                      ? 'Ver meu plano'
                      : 'Conhecer os planos'}
                <ArrowRight size={15} />
              </button>
            )}
          </div>
        </article>

        <article className="card flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-600">
              <CreditCard size={15} /> {role === 'TEACHER' ? 'Confirmações' : 'Plano ativo'}
            </div>
            <h2 className="mt-1 font-extrabold text-base text-[#0c2340]">
              {role === 'TEACHER' ? 'Realizações para confirmar' : 'Seu saldo de aulas'}
            </h2>
            <p className="mt-3 text-5xl font-extrabold tracking-tight text-blue-700">
              {role === 'TEACHER' ? pendingConfirmation.length : credits}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {role === 'TEACHER'
                ? 'Aulas aguardando confirmação do aluno ou responsável.'
                : 'Aulas disponíveis do aluno selecionado.'}
            </p>
            {firstExpiry && role !== 'TEACHER' && (
              <p className="mt-2 rounded-xl bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
                Primeira validade: antes de {date(firstExpiry.expiresOn)}.
              </p>
            )}
          </div>
          <button
            onClick={() => onNavigate(role === 'TEACHER' ? 'payments' : 'plans')}
            className="w-full"
          >
            {role === 'TEACHER' ? 'Acompanhar repasses' : 'Ver plano e validades'}
          </button>
        </article>
      </div>

      {checkouts.length > 0 && (
        <div className="card space-y-2 border-blue-200 bg-blue-50/40">
          <h2 className="font-extrabold text-[#0c2340]">Sua contratação está em andamento</h2>
          <p className="text-sm text-slate-600">Acompanhe ou retome o pagamento do seu plano.</p>
          <button onClick={() => onNavigate('plans')}>Acompanhar contratação</button>
        </div>
      )}

      {pendingConfirmation.length > 0 && role !== 'TEACHER' && (
        <div className="card space-y-2 border-emerald-200 bg-emerald-50/40">
          <h2 className="font-extrabold text-[#0c2340]">Como foi sua aula?</h2>
          <p className="text-sm text-slate-600">
            Confirme a realização ou relate um problema em Minhas aulas. A confirmação permite
            seguir com o repasse ao professor.
          </p>
          <button onClick={() => onNavigate('lessons')}>Conferir aulas concluídas</button>
        </div>
      )}

      {role === 'TEACHER' && (
        <div className="card space-y-2">
          <h2 className="font-extrabold text-[#0c2340]">R$ 40 por aula concluída e confirmada</h2>
          <p className="text-sm text-slate-600">
            {earnings?.recipientVerified
              ? 'Seu cadastro de recebimento está verificado.'
              : 'O suporte acompanha a verificação do seu cadastro para receber.'}{' '}
            Veja a situação de cada repasse na área Repasses.
          </p>
        </div>
      )}
    </section>
  );
}

export function FirstLessonJourney({
  session,
  verifiedEmail,
  role,
  hasPlan,
  hasLesson,
  pendingCheckout,
  config,
  onNavigate,
}: any) {
  const teacher = role === 'TEACHER';
  const steps = [
    { label: 'E-mail confirmado', done: verifiedEmail },
    { label: 'Cadastro e verificação', done: session?.profile?.status === 'ACTIVE' },
    teacher
      ? { label: 'Perfil profissional aprovado', done: session?.teacher?.isVerified }
      : {
          label: config.subscriptionsEnabled ? 'Plano contratado' : 'Escolha do professor',
          done: config.subscriptionsEnabled ? hasPlan : hasLesson,
        },
    {
      label: teacher ? 'Disponibilidade cadastrada' : 'Primeira aula agendada',
      done: teacher ? session?.teacher?.availability?.some((s: any) => s.isAvailable) : hasLesson,
    },
  ];
  if (steps.every((s) => s.done)) return null;

  const doneCount = steps.filter((s) => s.done).length;
  const pct = Math.round((doneCount / steps.length) * 100);

  return (
    <section className="card mb-6 space-y-4" aria-label="Seus próximos passos">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-extrabold text-lg text-[#0c2340]">
          {teacher ? 'Prepare seu perfil para ensinar' : 'Vamos preparar sua primeira aula'}
        </h2>
        <span className="text-xs font-extrabold text-blue-700">
          {doneCount} de {steps.length} concluídas ({pct}%)
        </span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#0066F6] to-[#0098DB] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li
            key={step.label}
            className={`rounded-2xl border p-3.5 transition-colors ${
              step.done
                ? 'border-emerald-200 bg-emerald-50/50'
                : 'border-slate-200/80 bg-slate-50/80'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-[#0c2340]">
                {i + 1}. {step.label}
              </span>
              {step.done && <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />}
            </div>
            <p className="mt-1 text-xs text-slate-600">
              {step.done
                ? 'Concluído'
                : i === 2 && pendingCheckout
                  ? 'Pagamento em acompanhamento'
                  : 'A concluir'}
            </p>
          </li>
        ))}
      </ol>

      <p className="text-xs text-slate-600">
        {session?.profile && session.profile.status !== 'ACTIVE'
          ? 'Sua verificação está em acompanhamento. O atendimento pode esclarecer a pendência e o próximo passo.'
          : 'Conclua as etapas para reservar e participar das aulas.'}
      </p>

      {session?.profile?.status === 'ACTIVE' && (
        <button
          onClick={() =>
            onNavigate(
              teacher
                ? 'teacher-profile'
                : config.subscriptionsEnabled && !hasPlan
                  ? 'plans'
                  : 'teachers',
            )
          }
          className="border-0 bg-blue-600 text-white hover:bg-blue-700"
        >
          {teacher
            ? 'Completar meu perfil'
            : config.subscriptionsEnabled && !hasPlan
              ? 'Escolher ou acompanhar meu plano'
              : 'Escolher professor e horário'}
        </button>
      )}
    </section>
  );
}

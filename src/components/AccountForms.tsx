import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { api, post } from '../lib/apiClient';

const ACCOUNT_OPTIONS = [
  {
    value: 'STUDENT',
    label: 'Aluno adulto',
    desc: 'Quero fazer aulas particulares de inglês 1:1',
    icon: GraduationCap,
    mascot: '/media/mascots/mascot-conversation.png',
  },
  {
    value: 'GUARDIAN',
    label: 'Responsável por menor',
    desc: 'Quero gerenciar aulas para meu filho ou dependente',
    icon: Users,
    mascot: '/media/mascots/mascot-kids.png',
  },
  {
    value: 'TEACHER',
    label: 'Professor',
    desc: 'Quero dar aulas de inglês online na Talkê',
    icon: UserCheck,
    mascot: '/media/mascots/mascot-career.png',
  },
] as const;

export function Registration({
  config,
  onSaved,
  profile,
  suggestedName,
}: {
  config: any;
  onSaved: () => Promise<void>;
  profile?: any;
  suggestedName?: string;
}) {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [accountType, setAccountType] = useState<string>(profile?.accountType || 'STUDENT');

  const selectedOption =
    ACCOUNT_OPTIONS.find((opt) => opt.value === accountType) || ACCOUNT_OPTIONS[0];

  return (
    <section className="mx-auto max-w-5xl py-4 sm:py-8 animate-talke-enter">
      <div className="overflow-hidden rounded-[2rem] border border-slate-200/90 bg-white shadow-xl shadow-blue-950/[0.06] lg:grid lg:grid-cols-12">
        {/* Coluna Esquerda — Boas-vindas, Mascote Dinâmico e Etapas */}
        <div className="relative flex flex-col justify-between bg-gradient-to-br from-[#0c2340] via-[#133b6e] to-[#0284C7] p-7 text-white sm:p-9 lg:col-span-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-extrabold text-sky-200">
              <Sparkles size={13} /> Falta menos de 1 minuto
            </span>

            <h1 className="mt-5 text-2xl font-extrabold leading-tight sm:text-3xl">
              Bem-vindo à Talkê!
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-blue-100">
              Confirme seus dados básicos para liberar seu painel, escolher professores verificados
              e agendar suas aulas de 50 minutos.
            </p>

            {/* Mascote 3D que muda conforme o perfil escolhido */}
            <div className="my-6 flex items-center justify-center">
              <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
                <img
                  src={selectedOption.mascot}
                  alt={`Mascote Talkê — ${selectedOption.label}`}
                  className="h-36 w-36 object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.28)] transition-all duration-300"
                />
              </div>
            </div>

            {/* Passos enxutos integrados */}
            <ol className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2.5 font-semibold text-emerald-300">
                <CheckCircle2 size={16} className="shrink-0" />
                <span>1. Conta Google conectada</span>
              </li>
              <li className="flex items-center gap-2.5 font-extrabold text-white">
                <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sky-400 text-[10px] text-[#0c2340]">
                  2
                </span>
                <span>2. Completar seu cadastro (agora)</span>
              </li>
              <li className="flex items-center gap-2.5 font-medium text-blue-200/75">
                <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-blue-200/40 text-[10px]">
                  3
                </span>
                <span>3. Escolher professor e agendar aula</span>
              </li>
            </ol>
          </div>

          <p className="mt-6 flex items-center gap-2 border-t border-white/15 pt-4 text-[11px] text-blue-100/80">
            <ShieldCheck size={15} className="shrink-0 text-emerald-300" />
            <span>Seus dados seguem a LGPD e você pode gerenciá-los a qualquer momento.</span>
          </p>
        </div>

        {/* Coluna Direita — Formulário focado e limpo */}
        <form
          className="flex flex-col justify-between space-y-6 p-7 sm:p-9 lg:col-span-7"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setMessage('');
            const data = new FormData(e.currentTarget);
            try {
              await post('/api/profiles', {
                name: data.get('name'),
                birthDate: data.get('birthDate'),
                accountType: data.get('accountType'),
                acceptedTerms: data.get('terms') === 'on',
                termsVersion: config.termsVersion,
              });
              await onSaved();
            } catch (error) {
              setMessage((error as Error).message);
            } finally {
              setBusy(false);
            }
          }}
        >
          <div className="space-y-5">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0c2340]">
                Complete seu cadastro
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Escolha como você vai usar a Talkê e informe seus dados abaixo.
              </p>
            </div>

            {/* Seletor visual de Tipo de Conta */}
            <div>
              <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Tipo de conta
              </span>
              <input type="hidden" name="accountType" value={accountType} />
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                {ACCOUNT_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = accountType === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      disabled={Boolean(profile)}
                      onClick={() => setAccountType(opt.value)}
                      className={`flex flex-col items-start rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? 'border-blue-600 bg-blue-50/70 text-[#0c2340] ring-2 ring-blue-600/20'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-xl ${
                          active ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <Icon size={16} />
                      </span>
                      <span className="mt-2.5 text-xs font-extrabold text-[#0c2340]">
                        {opt.label}
                      </span>
                      <span className="mt-0.5 text-[11px] leading-snug text-slate-500">
                        {opt.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Nome e Data de nascimento lado a lado */}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-bold text-slate-700">
                Nome completo
                <input
                  name="name"
                  required
                  maxLength={120}
                  placeholder="Seu nome completo"
                  defaultValue={profile?.name || suggestedName || ''}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:bg-white"
                />
              </label>

              <label className="text-xs font-bold text-slate-700">
                Data de nascimento
                <input
                  name="birthDate"
                  type="date"
                  required
                  defaultValue={profile?.birthDate || ''}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:bg-white"
                />
              </label>
            </div>

            <p className="rounded-xl border border-blue-100 bg-blue-50/60 px-4 py-2.5 text-xs text-slate-600">
              Menores precisam de cadastro pelo responsável adulto. Idade mínima atendida:{' '}
              <strong className="text-[#0c2340]">{config.minimumAge} anos</strong>.
            </p>

            {/* Checkbox de Termos e Privacidade */}
            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-xs leading-relaxed text-slate-700 transition-colors hover:border-blue-300">
              <input
                name="terms"
                type="checkbox"
                required
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-blue-600"
              />
              <span>
                Li e concordo com os{' '}
                <a href="/termos" target="_blank" rel="noopener noreferrer" className="font-bold">
                  Termos de Uso
                </a>{' '}
                e o{' '}
                <a
                  href="/privacidade"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold"
                >
                  Aviso de Privacidade
                </a>{' '}
                (versão {config.termsVersion}).
              </span>
            </label>

            {message && (
              <p
                role="status"
                className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-800"
              >
                {message}
              </p>
            )}
          </div>

          <button
            disabled={busy}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-0 bg-gradient-to-r from-[#0066F6] to-[#0284C7] px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-600/25 transition-all hover:from-blue-700 hover:to-sky-700"
          >
            <span>{busy ? 'Salvando seu cadastro…' : 'Salvar cadastro'}</span>
            {!busy && <ArrowRight size={17} />}
          </button>
        </form>
      </div>
    </section>
  );
}
export function FamilyForm({ config, onSaved }: { config: any; onSaved: () => Promise<void> }) {
  const [message, setMessage] = useState(''),
    [busy, setBusy] = useState(false);
  if (!config.minorsEnabled)
    return (
      <p>Atendimento a menores aguarda habilitação e revisão dos procedimentos de proteção.</p>
    );
  return (
    <form
      className="card space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        const data = new FormData(e.currentTarget);
        try {
          const result = await post('/api/family/dependents', {
            name: data.get('name'),
            birthDate: data.get('birthDate'),
            guardianDeclaration: data.get('consent') === 'on',
            termsVersion: config.termsVersion,
          });
          setMessage('Cadastro enviado para verificação do vínculo. Protocolo: ' + result.id);
          await onSaved();
        } catch (error) {
          setMessage((error as Error).message);
        } finally {
          setBusy(false);
        }
      }}
    >
      <h2 className="text-xl font-bold">Cadastrar dependente</h2>
      <label>
        Nome
        <input name="name" required maxLength={120} />
      </label>
      <label>
        Data de nascimento
        <input name="birthDate" type="date" required />
      </label>
      <p>
        Reservas só serão liberadas após verificação pela equipe. Consulte o atendimento para saber
        o procedimento de comprovação do vínculo.
      </p>
      <label className="flex gap-2">
        <input name="consent" type="checkbox" required />
        Sou responsável legal e autorizo o cadastro e a participação nas aulas conforme os termos e
        o aviso de privacidade.
      </label>
      <button disabled={busy}>Enviar para verificação</button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}
export function TeacherEditor({
  teacher,
  onSaved,
  monthlyOnly = true,
}: {
  teacher: any;
  monthlyOnly?: boolean;
  onSaved: () => Promise<void>;
}) {
  const [message, setMessage] = useState(''),
    [busy, setBusy] = useState(false);
  const [days, setDays] = useState<any[]>(
    Array.from(
      { length: 7 },
      (_, day) =>
        teacher.availability.find((s: any) => s.dayOfWeek === day) || {
          id: 'day-' + day,
          dayOfWeek: day,
          dayLabel: ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'][day],
          startTime: '09:00',
          endTime: '18:00',
          isAvailable: false,
        },
    ),
  );
  return (
    <form
      className="card space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        const data = new FormData(e.currentTarget);
        try {
          await api('/api/teachers/me', {
            method: 'PUT',
            body: JSON.stringify({
              headline: data.get('headline'),
              bio: data.get('bio'),
              hourlyPriceBrl: monthlyOnly
                ? teacher.hourlyPriceBrl || 100
                : Number(data.get('price')),
              levelsTaught: data.getAll('levels').map(Number),
              specialties: data.getAll('specialties'),
              languages: ['Inglês'],
              certifications: String(data.get('certifications') || '')
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean),
              availability: days,
            }),
          });
          setMessage(
            monthlyOnly
              ? 'Perfil salvo. A publicação depende da aprovação profissional e da verificação para receber os repasses.'
              : 'Perfil salvo. Publicação depende de aprovação e conexão Mercado Pago.',
          );
          await onSaved();
        } catch (error) {
          setMessage((error as Error).message);
        } finally {
          setBusy(false);
        }
      }}
    >
      <h2 className="text-xl font-bold">Perfil e disponibilidade</h2>
      <label>
        Apresentação curta
        <input name="headline" defaultValue={teacher.headline} required maxLength={120} />
      </label>
      <label>
        Sobre suas aulas
        <textarea name="bio" defaultValue={teacher.bio} required minLength={20} maxLength={2000} />
      </label>
      {!monthlyOnly && (
        <label>
          Preço por aula de 50 minutos (R$)
          <input
            name="price"
            type="number"
            min="10"
            max="2000"
            step="0.01"
            required
            defaultValue={teacher.hourlyPriceBrl || 100}
          />
        </label>
      )}
      <fieldset>
        <legend>Níveis</legend>
        {[1, 2, 3, 4, 5, 6].map((n, i) => (
          <label className="inline-flex gap-2 mr-4" key={n}>
            <input
              type="checkbox"
              name="levels"
              value={n}
              defaultChecked={teacher.levelsTaught.includes(n)}
            />
            {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'][i]}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>Objetivos</legend>
        {[
          ['CONVERSATION', 'Conversação'],
          ['BUSINESS', 'Negócios'],
          ['EXAMS', 'Exames'],
          ['TRAVEL', 'Viagens'],
          ['BEGINNER_FOUNDATION', 'Iniciantes'],
          ['PRONUNCIATION', 'Pronúncia'],
        ].map(([value, label]) => (
          <label className="inline-flex gap-2 mr-4" key={value}>
            <input
              type="checkbox"
              name="specialties"
              value={value}
              defaultChecked={teacher.specialties.includes(value)}
            />
            {label}
          </label>
        ))}
      </fieldset>
      <label>
        Certificações, separadas por vírgula
        <input name="certifications" defaultValue={teacher.certifications.join(', ')} />
      </label>
      <p>Disponibilidade no horário de Brasília:</p>
      {days.map((day, i) => (
        <div key={day.id} className="flex gap-3 flex-wrap items-center">
          <label className="flex gap-2 w-32">
            <input
              type="checkbox"
              checked={day.isAvailable}
              onChange={(e) =>
                setDays((prev) =>
                  prev.map((s, n) => (n === i ? { ...s, isAvailable: e.target.checked } : s)),
                )
              }
            />
            {day.dayLabel}
          </label>
          <input
            aria-label={'Início ' + day.dayLabel}
            type="time"
            value={day.startTime}
            onChange={(e) =>
              setDays((prev) =>
                prev.map((s, n) => (n === i ? { ...s, startTime: e.target.value } : s)),
              )
            }
          />
          <input
            aria-label={'Fim ' + day.dayLabel}
            type="time"
            value={day.endTime}
            onChange={(e) =>
              setDays((prev) =>
                prev.map((s, n) => (n === i ? { ...s, endTime: e.target.value } : s)),
              )
            }
          />
        </div>
      ))}
      {monthlyOnly ? (
        <p>
          Nos planos mensais, o repasse é de R$ 40 por aula de 50 minutos concluída e confirmada
          pelo aluno adulto ou responsável. O suporte acompanha a verificação para recebimento.
        </p>
      ) : (
        <>
          <p>
            Comissão Talkê: 15%. Tarifas Mercado Pago são adicionais na parcela do professor.
            Consulte os valores na sua conta.
          </p>
          <button disabled={busy}>Salvar perfil</button>
          <button
            type="button"
            disabled={busy}
            onClick={async () => {
              try {
                const result = await post('/api/payments/connect', {});
                window.location.assign(result.url);
              } catch (error) {
                setMessage((error as Error).message);
              }
            }}
          >
            Conectar Mercado Pago
          </button>
          <p>
            {teacher.isVerified ? 'Professor aprovado' : 'Aguardando aprovação'} ·{' '}
            {teacher.paymentConnected ? 'Mercado Pago conectado' : 'Conexão pendente'}
          </p>
        </>
      )}
      {monthlyOnly && (
        <p>
          {teacher.isVerified
            ? 'Perfil profissional aprovado'
            : 'Perfil profissional aguardando aprovação'}
        </p>
      )}
      {message && <p role="status">{message}</p>}
    </form>
  );
}
export function PrivacyPanel({ subjectId }: { subjectId: string }) {
  const [message, setMessage] = useState(''),
    [busy, setBusy] = useState(false);
  return (
    <section className="card space-y-4">
      <h2 className="text-xl font-bold">Seus direitos e solicitações</h2>
      <button
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          try {
            const data = await api('/api/privacy/export/' + subjectId);
            const url = URL.createObjectURL(
              new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }),
            );
            const link = document.createElement('a');
            link.href = url;
            link.download = 'dados-talke.json';
            link.click();
            URL.revokeObjectURL(url);
            setMessage('Exportação concluída');
          } catch (error) {
            setMessage((error as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      >
        Exportar meus dados
      </button>
      <form
        className="space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          const data = new FormData(e.currentTarget);
          try {
            const result = await post('/api/privacy/requests', {
              subjectId,
              kind: data.get('kind'),
              details: data.get('details'),
            });
            setMessage('Solicitação registrada. Protocolo: ' + result.id);
          } catch (error) {
            setMessage((error as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      >
        <label>
          Solicitação
          <select name="kind">
            <option value="ACCESS">Informações e acesso</option>
            <option value="CORRECTION">Correção de dados</option>
            <option value="DELETION">Exclusão</option>
            <option value="CONSENT_WITHDRAWAL">Retirar autorização do dependente</option>
            <option value="OBJECTION">Oposição</option>
          </select>
        </label>
        <label>
          Detalhes
          <textarea name="details" maxLength={2000} />
        </label>
        <p>
          A retirada de autorização do dependente bloqueia reservas e sala. A equipe acompanha
          obrigações e pagamentos existentes. A exclusão exige analisar registros sujeitos a
          retenção legal.
        </p>
        <button disabled={busy}>Enviar solicitação</button>
      </form>
      {message && <p role="status">{message}</p>}
    </section>
  );
}

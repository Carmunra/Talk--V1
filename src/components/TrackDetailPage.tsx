import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Expand,
  ShieldCheck,
  Sparkles,
  Video,
  X,
} from 'lucide-react';
import { TalkeLogo } from './TalkeLogo';
import { TRACKS_DATA, type TrackDefinition, type TrackSlug } from '../data/tracksData';
import { useLandingIntentOptional } from '../context/LandingIntentContext';

interface TrackDetailPageProps {
  track: TrackDefinition;
  onBackHome: () => void;
  onSelectTrack: (slug: TrackSlug) => void;
  onLogin: () => void;
  teachers: ReactNode;
  plans: ReactNode;
  minorsEnabled: boolean;
  legalName: string;
  supportEmail: string;
}

export function TrackDetailPage({
  track,
  onBackHome,
  onSelectTrack,
  onLogin,
  teachers,
  plans,
  minorsEnabled,
  legalName,
  supportEmail,
}: TrackDetailPageProps) {
  const ctx = useLandingIntentOptional();
  const [activeModIdx, setActiveModIdx] = useState(0);
  const [challengeIdx, setChallengeIdx] = useState<number | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveModIdx(0);
    setChallengeIdx(null);
    ctx?.setTrack(track.goal, track.label, track.scenario);
    ctx?.setPlan(track.recommendedPlanName, track.recommendedLessons);
  }, [track.slug]);

  const activeModule = track.modules[activeModIdx] || track.modules[0];
  const pickedOption = challengeIdx !== null ? track.challenge.options[challengeIdx] : null;
  const whatsappUrl = ctx
    ? ctx.buildWhatsappUrl(
        `Olá! Estava vendo a página da trilha "${track.label}" na Talkê e quero agendar minha aula experimental gratuita.`,
      )
    : `https://wa.me/5511965802237?text=${encodeURIComponent(
        `Olá! Quero saber mais sobre a trilha "${track.label}" na Talkê e agendar minha aula experimental gratuita.`,
      )}`;

  return (
    <div className="min-h-screen bg-[#f6fafe] text-slate-800">
      {/* Header dedicado da trilha */}
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur-lg">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBackHome}
              aria-label="Voltar para a página inicial da Talkê"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-blue-300 hover:text-blue-700"
            >
              <ArrowLeft size={15} /> Início
            </button>
            <button
              type="button"
              onClick={onBackHome}
              aria-label="Talkê, início"
              className="border-0 bg-transparent p-0 hover:bg-transparent"
            >
              <TalkeLogo size="sm" showSubtitle={false} />
            </button>
          </div>

          {/* Navegação rápida entre as 5 trilhas */}
          <nav
            aria-label="Outras trilhas da Talkê"
            className="hidden items-center gap-1.5 lg:flex"
          >
            {TRACKS_DATA.map((item) => {
              const current = item.slug === track.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onSelectTrack(item.slug)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                    current
                      ? 'border-0 bg-[#0c2340] text-white'
                      : 'border-0 bg-transparent text-slate-600 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-extrabold text-white no-underline hover:bg-blue-700 sm:inline-flex"
            >
              Aula experimental
            </a>
            <button
              type="button"
              onClick={onLogin}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:border-blue-300 hover:text-blue-700"
            >
              Cadastre-se
            </button>
          </div>
        </div>

        {/* Barra de trilhas no mobile/tablet */}
        <div className="flex gap-1.5 overflow-x-auto border-t border-slate-100 bg-slate-50/80 px-4 py-2 lg:hidden">
          {TRACKS_DATA.map((item) => {
            const current = item.slug === track.slug;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => onSelectTrack(item.slug)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold ${
                  current
                    ? 'border-0 bg-[#0c2340] text-white'
                    : 'border border-slate-200 bg-white text-slate-600'
                }`}
              >
                {item.shortLabel}
              </button>
            );
          })}
        </div>
      </header>

      <main>
        {/* HERO DA TRILHA */}
        <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-[#eaf4fd] via-[#f6fafe] to-white py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="animate-talke-enter space-y-6 lg:col-span-6">
              <div className="flex items-center gap-3">
                <img
                  src={track.mascotImage}
                  alt={`Mascote Talkê ${track.label}`}
                  className="h-16 w-16 shrink-0 object-contain drop-shadow-md"
                />
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-xs font-extrabold text-blue-700 shadow-2xs">
                  <Sparkles size={14} className="text-amber-500" /> Trilha Talkê · {track.badge}
                </div>
              </div>

              <h1 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0c2340] sm:text-5xl">
                {track.headline}
              </h1>

              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                {track.subheadline}
              </p>

              {track.slug === 'kids' && !minorsEnabled && (
                <p className="rounded-2xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs font-medium text-amber-900">
                  O cadastro online de menores está em preparação — fale direto com nossa equipe
                  pelo WhatsApp para agendar a aula experimental do seu filho.
                </p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0066F6] to-[#0284C7] px-7 py-4 text-sm font-extrabold text-white no-underline shadow-lg shadow-blue-600/25 hover:from-blue-700 hover:to-sky-700"
                >
                  Agendar aula experimental gratuita <ArrowRight size={17} />
                </a>
                <a
                  href="#roteiro-trilha"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-bold text-slate-700 no-underline hover:border-blue-300 hover:text-blue-700"
                >
                  Ver grade da trilha
                </a>
              </div>

              {/* Resumo rápido da trilha */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5">
                  <p className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    <Clock size={12} className="text-blue-600" /> Formato
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-[#0c2340]">50 min · 1:1</p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5">
                  <p className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    <Video size={12} className="text-blue-600" /> Nível
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-[#0c2340]">{track.levelRange}</p>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5">
                  <p className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    <ShieldCheck size={12} className="text-emerald-600" /> Ritmo ideal
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-[#0c2340]">
                    {track.recommendedLessons} aulas/mês
                  </p>
                </div>
              </div>
            </div>

            {/* Direita: Slide real da trilha com botão de ampliar */}
            <div className="animate-talke-enter-delay-1 space-y-4 lg:col-span-6">
              <div className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-[#0c2340] shadow-2xl">
                <img
                  src={track.heroImage}
                  alt={track.heroCaption}
                  className="aspect-[16/10] w-full object-contain bg-[#08172b]"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({ src: track.heroImage, caption: track.heroCaption })
                  }
                  className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-black/60 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md hover:bg-blue-600"
                >
                  <Expand size={14} /> Ampliar material
                </button>
                <div className="flex items-center justify-between gap-2 bg-[#0c2340] px-5 py-3 text-xs font-bold text-sky-200">
                  <span>{track.heroCaption}</span>
                  <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] text-white">
                    Já incluso
                  </span>
                </div>
              </div>

              {track.galleryImages.length > 1 && (
                <div className="grid grid-cols-2 gap-3">
                  {track.galleryImages.map((img) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setLightboxImage(img)}
                      className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 text-left shadow-xs transition-all hover:border-blue-400"
                    >
                      <img
                        src={img.src}
                        alt={img.caption}
                        className="aspect-[16/9] w-full object-cover"
                      />
                      <p className="truncate px-3 py-2 text-[11px] font-bold text-slate-700">
                        {img.caption}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* PARA QUEM É ESTA TRILHA */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
              Identificação
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0c2340]">
              Para quem é a trilha {track.label}?
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {track.whoIsItFor.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-[#f6fafe] p-5"
                >
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-500" />
                  <p className="text-sm font-semibold leading-relaxed text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ROTEIRO INTERATIVO (4 MÓDULOS) + MINI-DESAFIO DA TRILHA */}
        <section
          id="roteiro-trilha"
          className="border-y border-slate-200/80 bg-[#0c2340] py-20 text-white"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-widest text-sky-300">
                Grade personalizada
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                O que você domina em cada etapa
              </h2>
              <p className="mt-3 text-sm text-slate-300">
                Os módulos se adaptam ao seu nível atual e à sua velocidade — clique em cada etapa
                para explorar.
              </p>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-12">
              {/* Lista de 4 módulos */}
              <div className="space-y-3 lg:col-span-5">
                {track.modules.map((mod, idx) => {
                  const active = idx === activeModIdx;
                  return (
                    <button
                      key={mod.number}
                      type="button"
                      onClick={() => setActiveModIdx(idx)}
                      className={`w-full rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? 'border-sky-400 bg-white/15 text-white shadow-lg'
                          : 'border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${
                            active ? 'bg-sky-400 text-[#0c2340]' : 'bg-white/10 text-sky-300'
                          }`}
                        >
                          {mod.number}
                        </span>
                        <div>
                          <p className="text-sm font-extrabold text-white">{mod.title}</p>
                          <p className="text-xs text-sky-200/80">{mod.focus}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Detalhe do módulo + Mini-desafio interativo da trilha */}
              <div className="space-y-6 lg:col-span-7">
                <div className="rounded-[2rem] border border-white/15 bg-white/[0.06] p-6 sm:p-8">
                  <span className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-extrabold text-sky-300">
                    Módulo {activeModule.number} · {activeModule.focus}
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold text-white">{activeModule.title}</h3>
                  <ul className="mt-5 space-y-3 text-sm text-slate-100">
                    {activeModule.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2.5">
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-400" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Mini-desafio interativo exclusivo desta trilha */}
                <div className="rounded-[2rem] border border-sky-400/30 bg-white p-6 text-slate-800 shadow-xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-extrabold text-blue-700">
                    <Sparkles size={12} /> Mini-desafio da trilha {track.label}
                  </span>
                  <p className="mt-3 text-base font-extrabold text-[#0c2340]">
                    “{track.challenge.promptEn}”
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{track.challenge.promptPt}</p>

                  <div className="mt-4 space-y-2">
                    {track.challenge.options.map((opt, idx) => (
                      <button
                        key={opt.text}
                        type="button"
                        onClick={() => setChallengeIdx(idx)}
                        className={`w-full rounded-xl border p-3 text-left text-xs font-semibold transition-all ${
                          challengeIdx === idx
                            ? 'border-blue-600 bg-blue-50 text-[#0c2340]'
                            : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-blue-300'
                        }`}
                      >
                        “{opt.text}”
                      </button>
                    ))}
                  </div>

                  {pickedOption && (
                    <div className="mt-4 animate-talke-enter rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs">
                      <p className="font-bold text-emerald-900">{pickedOption.feedback}</p>
                      <p className="mt-2 font-extrabold text-[#0c2340]">
                        Versão nativa: “{pickedOption.upgrade}”
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROFESSORES RECOMENDADOS PARA ESTA TRILHA */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
                Match para {track.label}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0c2340]">
                Professores ordenados para o seu objetivo
              </h2>
            </div>
            {teachers}
          </div>
        </section>

        {/* PLANOS MENSAIS */}
        <section className="border-y border-slate-200/80 bg-[#f6fafe] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{plans}</div>
        </section>

        {/* FAQ ESPECÍFICO DA TRILHA */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="text-center text-3xl font-extrabold text-[#0c2340]">
              Dúvidas sobre a trilha {track.label}
            </h2>
            <div className="mt-8 space-y-3">
              {track.faqs.map(({ q, a }) => (
                <details
                  key={q}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-blue-200 open:bg-blue-50/30"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#0c2340]">
                    <span>{q}</span>
                    <ChevronDown
                      size={18}
                      className="talke-chevron shrink-0 text-blue-600 transition-transform duration-200"
                    />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#0c2340] py-12 text-sm text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <div className="inline-flex rounded-2xl bg-white/95 px-3.5 py-2 shadow-xs">
              <TalkeLogo size="sm" showSubtitle={false} />
            </div>
            <p className="mt-3 text-slate-300">{legalName || 'Talkê em preparação'}</p>
            {supportEmail && (
              <a className="text-blue-300 hover:text-white" href={`mailto:${supportEmail}`}>
                {supportEmail}
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={onBackHome}
            className="rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20"
          >
            ← Voltar para a página inicial
          </button>
        </div>
      </footer>

      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.caption}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/20 bg-[#0c2340] p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between gap-4 px-2">
              <h3 className="text-sm font-extrabold text-white">{lightboxImage.caption}</h3>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Fechar visualização"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 p-0 text-white hover:bg-white/20"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              className="max-h-[75vh] w-full rounded-2xl bg-[#08172b] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useRef, useState } from 'react';
import {
  BookOpen,
  Calendar,
  ChevronDown,
  CreditCard,
  FileText,
  Home,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  User,
  Users,
} from 'lucide-react';

const TAB_ICONS: Record<string, typeof Home> = {
  home: Home,
  teachers: Users,
  plans: CreditCard,
  lessons: Calendar,
  payments: CreditCard,
  progress: TrendingUp,
  materials: BookOpen,
  'privacy-panel': Shield,
  diagnostic: Target,
  family: Users,
  'teacher-profile': User,
  admin: Sparkles,
  privacy: Shield,
  terms: FileText,
};

export function LaunchNavigation({
  items,
  selected,
  active,
  role,
  isAdmin = false,
  collapsed = false,
  onNavigate,
}: {
  items: string[][];
  selected: string;
  active: boolean;
  role?: string;
  isAdmin?: boolean;
  collapsed?: boolean;
  onNavigate: (value: string) => void;
}) {
  const [open, setOpen] = useState(() => window.matchMedia('(min-width: 768px)').matches);
  const summary = useRef<HTMLElement>(null);
  const primary = active
    ? isAdmin
      ? ['home', 'admin', 'lessons']
      : role === 'TEACHER'
        ? ['home', 'lessons', 'payments']
        : ['home', 'lessons', 'plans']
    : ['teachers', 'plans'];

  const renderButton = ([value, label]: string[], more = false) => {
    const isSelected = selected === value;
    const Icon = TAB_ICONS[value] || Sparkles;
    return (
      <button
        type="button"
        key={value}
        title={collapsed ? label : undefined}
        className={`flex items-center whitespace-nowrap rounded-xl border-0 text-left text-sm font-bold transition-all ${
          collapsed
            ? 'h-10 w-10 justify-center p-0 mx-auto'
            : 'w-full gap-3 px-3.5 py-2.5'
        } ${
          isSelected
            ? 'selected bg-white text-[#0c2340] shadow-md shadow-black/15'
            : 'bg-transparent text-slate-300 hover:bg-white/10 hover:text-white'
        }`}
        aria-current={isSelected ? 'page' : undefined}
        onClick={() => {
          onNavigate(value);
          if (more && !window.matchMedia('(min-width: 768px)').matches) {
            setOpen(false);
            summary.current?.focus();
          }
        }}
      >
        <Icon size={17} className={isSelected ? 'shrink-0 text-blue-600' : 'shrink-0 text-sky-300'} />
        <span className={collapsed ? 'sr-only' : 'truncate'}>{label}</span>
      </button>
    );
  };

  return (
    <div className="space-y-4">
      <nav
        aria-label="Navegação principal"
        className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
      >
        {items.filter(([value]) => primary.includes(value)).map((item) => renderButton(item))}
      </nav>

      <details
        open={open}
        onToggle={(e) => setOpen(e.currentTarget.open)}
        className={`rounded-2xl border border-white/10 bg-white/[0.04] ${
          collapsed ? 'p-1.5' : 'p-2.5'
        }`}
      >
        <summary
          ref={summary}
          className={`flex cursor-pointer list-none items-center text-[11px] font-extrabold uppercase tracking-wider text-sky-300/90 hover:text-white ${
            collapsed ? 'justify-center py-1' : 'justify-between px-2 py-1'
          }`}
        >
          <span className={collapsed ? 'sr-only' : ''}>Mais opções</span>
          <ChevronDown
            size={15}
            className="talke-chevron text-sky-300/80 transition-transform duration-200"
          />
        </summary>
        <nav
          aria-label="Outras áreas da conta"
          className="mt-2 flex flex-wrap gap-1 lg:flex-col lg:flex-nowrap"
        >
          {items
            .filter(([value]) => !primary.includes(value))
            .map((item) => renderButton(item, true))}
        </nav>
      </details>
    </div>
  );
}

import React, { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function LaunchNavigation({
  items,
  selected,
  active,
  role,
  isAdmin = false,
  onNavigate,
}: {
  items: string[][];
  selected: string;
  active: boolean;
  role?: string;
  isAdmin?: boolean;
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
    return (
      <button
        type="button"
        key={value}
        className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-bold transition-all ${
          isSelected
            ? 'selected border-blue-600 bg-blue-600 text-white shadow-sm shadow-blue-600/20'
            : more
              ? 'border-slate-200 bg-slate-50/80 text-slate-700 hover:border-blue-200 hover:bg-blue-50/70 hover:text-blue-700'
              : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-700'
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
        {label}
      </button>
    );
  };

  return (
    <div className="mb-8 space-y-3">
      <nav aria-label="Navegação principal" className="flex gap-2 overflow-x-auto pb-1">
        {items.filter(([value]) => primary.includes(value)).map((item) => renderButton(item))}
      </nav>
      <details
        open={open}
        onToggle={(e) => setOpen(e.currentTarget.open)}
        className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-2xs"
      >
        <summary
          ref={summary}
          className="flex cursor-pointer list-none items-center justify-between text-xs font-extrabold uppercase tracking-wider text-slate-500 hover:text-blue-700"
        >
          <span>Mais opções</span>
          <ChevronDown
            size={16}
            className="talke-chevron text-slate-400 transition-transform duration-200"
          />
        </summary>
        <nav aria-label="Outras áreas da conta" className="flex flex-wrap gap-2 pt-3">
          {items
            .filter(([value]) => !primary.includes(value))
            .map((item) => renderButton(item, true))}
        </nav>
      </details>
    </div>
  );
}

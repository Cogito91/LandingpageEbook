import { useState } from 'react';
import {
  BookOpen,
  Brain,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Database,
  Laptop,
  LayoutGrid,
  Repeat,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import type { LearningTopic } from '../data/content';

function TopicIcon({ name, className }: { name: LearningTopic['icon']; className?: string }) {
  const cls = className ?? 'h-6 w-6 text-[#E5C76B]';
  switch (name) {
    case 'brain':
      return <Brain className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'repeat':
      return <Repeat className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'layout':
      return <LayoutGrid className={cls} aria-hidden="true" />;
    case 'calendar':
      return <Calendar className={cls} aria-hidden="true" />;
    case 'laptop':
      return <Laptop className={cls} aria-hidden="true" />;
    case 'target':
      return <Target className={cls} aria-hidden="true" />;
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
  }
}

interface InteractiveTopicsBookProps {
  topics: LearningTopic[];
}

export function InteractiveTopicsBook({ topics }: InteractiveTopicsBookProps) {
  const [pageIdx, setPageIdx] = useState(0);
  const [flipState, setFlipState] = useState<'idle' | 'next' | 'prev'>('idle');

  const current = topics[pageIdx] ?? topics[0];

  const turnTo = (nextIdx: number, dir?: 'next' | 'prev') => {
    const bounded = Math.max(0, Math.min(topics.length - 1, nextIdx));
    if (bounded === pageIdx) return;
    const direction = dir ?? (bounded > pageIdx ? 'next' : 'prev');
    setFlipState(direction);
    setTimeout(() => {
      setPageIdx(bounded);
      setFlipState('idle');
    }, 180);
  };

  return (
    <div className="mt-10">
      {/* Livro aberto interativo (2 páginas no desktop, página única com flip no mobile) */}
      <div className="relative mx-auto max-w-5xl rounded-3xl border-2 border-[#C9A44C]/40 bg-gradient-to-b from-[#17140E] via-[#12110E] to-[#0E0E11] p-3 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.95)] sm:p-5">
        {/* Lombada central decorativa no desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-4 left-1/2 hidden w-6 -translate-x-1/2 bg-gradient-to-r from-black/60 via-[#C9A44C]/15 to-black/60 lg:block"
        />

        <div className="grid gap-4 lg:grid-cols-2 lg:gap-0">
          {/* Página Esquerda: Índice clicável dos 10 pilares */}
          <div className="rounded-2xl border border-white/10 bg-[#141310] p-4 sm:p-6 lg:rounded-r-none lg:border-r-0 lg:pr-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#C9A44C] uppercase">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Índice do Método
              </span>
              <span className="text-[11px] text-[#B5B2A8]">Clique para abrir</span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
              {topics.map((topic, idx) => {
                const isActive = idx === pageIdx;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => turnTo(idx)}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 text-left transition-all ${
                      isActive
                        ? 'border-[#C9A44C]/60 bg-[#C9A44C]/15 text-white shadow-[0_0_20px_rgba(201,164,76,0.15)]'
                        : 'border-transparent bg-white/[0.02] text-[#B5B2A8] hover:border-white/10 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    <span
                      className={`text-xs font-bold tracking-wider ${
                        isActive ? 'text-[#E5C76B]' : 'text-[#C9A44C]/70'
                      }`}
                    >
                      {String(topic.id).padStart(2, '0')}
                    </span>
                    <span className="truncate text-xs font-semibold sm:text-sm">
                      {topic.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Página Direita: Página ativa com efeito de virada */}
          <div
            className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-[#C9A44C]/30 bg-gradient-to-br from-[#191610] via-[#131210] to-[#101013] p-6 transition-all duration-200 sm:p-8 lg:rounded-l-none lg:pl-10"
            style={{
              transform:
                flipState === 'next'
                  ? 'perspective(1200px) rotateY(-10deg) scale(0.98)'
                  : flipState === 'prev'
                    ? 'perspective(1200px) rotateY(10deg) scale(0.98)'
                    : 'perspective(1200px) rotateY(0deg) scale(1)',
              opacity: flipState === 'idle' ? 1 : 0.6,
            }}
          >
            {/* Dobra sutil de página no canto superior direito */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 h-12 w-12 bg-gradient-to-bl from-[#C9A44C]/20 via-transparent to-transparent"
            />

            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center rounded-full border border-[#C9A44C]/35 bg-[#C9A44C]/10 px-3 py-1 text-xs font-bold tracking-widest text-[#E5C76B] uppercase">
                  Pilar {String(current.id).padStart(2, '0')} de{' '}
                  {String(topics.length).padStart(2, '0')}
                </span>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C9A44C]/35 bg-[#C9A44C]/15">
                  <TopicIcon name={current.icon} />
                </div>
              </div>

              <h3 className="mt-7 font-serif text-2xl font-bold text-white sm:text-3xl">
                {current.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[#D8D4C8] sm:text-lg">
                {current.description}
              </p>

              <div className="mt-7 rounded-xl border border-[#C9A44C]/25 bg-black/35 p-4">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C9A44C] uppercase">
                  No Manual Completo
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#B5B2A8] sm:text-sm">
                  Explicação passo a passo, exemplos práticos e aplicação imediata na sua rotina de
                  estudos.
                </p>
              </div>
            </div>

            {/* Controles de virar a página */}
            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => turnTo(pageIdx - 1, 'prev')}
                disabled={pageIdx === 0}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#C9A44C]/50 hover:text-[#E5C76B] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Página anterior</span>
              </button>

              <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                {topics.map((t, idx) => (
                  <span
                    key={t.id}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === pageIdx ? 'w-5 bg-[#E5C76B]' : 'w-1.5 bg-white/20'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => turnTo(pageIdx + 1, 'next')}
                disabled={pageIdx === topics.length - 1}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#C9A44C]/50 bg-[#C9A44C]/15 px-3.5 py-2 text-xs font-semibold text-[#E5C76B] transition-colors hover:bg-[#C9A44C] hover:text-[#090909] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <span>Virar página</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

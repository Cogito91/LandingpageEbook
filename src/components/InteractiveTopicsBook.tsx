import { useRef, useState } from 'react';
import {
  BookOpen,
  Brain,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Database,
  Hand,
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

function PageContent({ topic, total }: { topic: LearningTopic; total: number }) {
  return (
    <div className="flex h-full flex-col justify-between select-none">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center rounded-full border border-[#C9A44C]/35 bg-[#C9A44C]/10 px-3 py-1 text-xs font-bold tracking-widest text-[#E5C76B] uppercase">
            Pilar {String(topic.id).padStart(2, '0')} de {String(total).padStart(2, '0')}
          </span>

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C9A44C]/35 bg-[#C9A44C]/15">
            <TopicIcon name={topic.icon} />
          </div>
        </div>

        <h3 className="mt-6 font-serif text-2xl font-bold text-white sm:text-3xl">
          {topic.title}
        </h3>

        <p className="mt-4 text-base leading-relaxed text-[#D8D4C8] sm:text-lg">
          {topic.description}
        </p>

        <div className="mt-6 rounded-xl border border-[#C9A44C]/25 bg-black/40 p-4">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C9A44C] uppercase">
            No Manual Completo
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#B5B2A8] sm:text-sm">
            Explicação passo a passo, exemplos práticos e aplicação imediata na sua rotina de
            estudos.
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] text-[#B5B2A8]">
        <span className="inline-flex items-center gap-1.5 text-[#E5C76B]/90">
          <Hand className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Arraste a página para o lado</span>
        </span>
        <span>
          Pág. {String(topic.id).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}

export function InteractiveTopicsBook({ topics }: InteractiveTopicsBookProps) {
  const [pageIdx, setPageIdx] = useState(0);
  // dragAngle in degrees: 0 = flat, -180 = fully flipped forward, +180 = flipped backward
  const [dragAngle, setDragAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const pageBoxRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startTime: number;
    lastAngle: number;
  }>({ active: false, startX: 0, startTime: 0, lastAngle: 0 });

  const current = topics[pageIdx] ?? topics[0];
  const nextTopic = pageIdx < topics.length - 1 ? topics[pageIdx + 1] : null;
  const prevTopic = pageIdx > 0 ? topics[pageIdx - 1] : null;

  const commitFlip = (direction: 'next' | 'prev') => {
    if (isAnimating) return;
    if (direction === 'next' && !nextTopic) {
      setDragAngle(0);
      return;
    }
    if (direction === 'prev' && !prevTopic) {
      setDragAngle(0);
      return;
    }

    setIsAnimating(true);
    setDragAngle(direction === 'next' ? -180 : 180);

    setTimeout(() => {
      setPageIdx((prev) =>
        direction === 'next' ? Math.min(topics.length - 1, prev + 1) : Math.max(0, prev - 1)
      );
      setDragAngle(0);
      setIsAnimating(false);
    }, 340);
  };

  const jumpTo = (targetIdx: number) => {
    if (isAnimating || targetIdx === pageIdx) return;
    if (targetIdx > pageIdx) {
      setIsAnimating(true);
      setDragAngle(-180);
      setTimeout(() => {
        setPageIdx(targetIdx);
        setDragAngle(0);
        setIsAnimating(false);
      }, 300);
    } else {
      setIsAnimating(true);
      setDragAngle(180);
      setTimeout(() => {
        setPageIdx(targetIdx);
        setDragAngle(0);
        setIsAnimating(false);
      }, 300);
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isAnimating) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startTime: performance.now(),
      lastAngle: 0,
    };
    setIsDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || isAnimating) return;
    const boxWidth = pageBoxRef.current?.clientWidth || 320;
    const dx = e.clientX - dragRef.current.startX;

    // Map horizontal drag to -180..+180 degrees
    let angle = (dx / Math.max(220, boxWidth * 0.85)) * 180;
    if (!nextTopic && angle < 0) angle = angle * 0.18; // rubber-band at last page
    if (!prevTopic && angle > 0) angle = angle * 0.18; // rubber-band at first page
    angle = Math.max(-175, Math.min(175, angle));

    dragRef.current.lastAngle = angle;
    setDragAngle(angle);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const angle = dragRef.current.lastAngle;
    const elapsed = performance.now() - dragRef.current.startTime;
    const dx = e.clientX - dragRef.current.startX;
    const velocity = Math.abs(dx) / Math.max(1, elapsed);

    if ((angle < -38 || (dx < -28 && velocity > 0.35)) && nextTopic) {
      commitFlip('next');
    } else if ((angle > 38 || (dx > 28 && velocity > 0.35)) && prevTopic) {
      commitFlip('prev');
    } else {
      // Snap back elastically
      setIsAnimating(true);
      setDragAngle(0);
      setTimeout(() => setIsAnimating(false), 240);
    }
  };

  const underlyingTopic = dragAngle < 0 ? (nextTopic ?? current) : dragAngle > 0 ? (prevTopic ?? current) : current;
  const foldShadow = Math.min(0.65, (Math.abs(dragAngle) / 90) * 0.55);

  return (
    <div className="mt-10">
      {/* Revista / Livro FlipPage interativo */}
      <div className="relative mx-auto max-w-5xl rounded-3xl border-2 border-[#C9A44C]/40 bg-gradient-to-b from-[#17140E] via-[#12110E] to-[#0E0E11] p-3 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.95)] sm:p-5">
        {/* Lombada central realista no desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-4 left-1/2 z-20 hidden w-7 -translate-x-1/2 bg-gradient-to-r from-black/75 via-[#C9A44C]/20 to-black/75 lg:block"
        />

        <div className="grid gap-4 lg:grid-cols-2 lg:gap-0">
          {/* Página Esquerda: Índice clicável */}
          <div className="order-2 rounded-2xl border border-white/10 bg-[#141310] p-4 sm:p-6 lg:order-1 lg:rounded-r-none lg:border-r-0 lg:pr-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#C9A44C] uppercase">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Índice do Manual
              </span>
              <span className="text-[11px] text-[#B5B2A8]">Toque ou arraste a folha</span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
              {topics.map((topic, idx) => {
                const isActive = idx === pageIdx;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => jumpTo(idx)}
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

          {/* Página Direita: Área 3D FlipPage interativa com arraste */}
          <div className="order-1 flex flex-col lg:order-2">
            <div
              ref={pageBoxRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              style={{ perspective: '1800px', touchAction: 'pan-y' }}
              className={`relative min-h-[360px] flex-1 select-none sm:min-h-[400px] ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              {/* Efeito de pilha de folhas na borda direita */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2 -right-1.5 bottom-2 left-3 rounded-2xl border border-[#C9A44C]/20 bg-[#1B1812] lg:rounded-l-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1 -right-0.5 bottom-1 left-2 rounded-2xl border border-[#C9A44C]/25 bg-[#171510] lg:rounded-l-none"
              />

              {/* Página de baixo revelada durante a virada */}
              <div className="absolute inset-0 overflow-hidden rounded-2xl border border-[#C9A44C]/25 bg-gradient-to-br from-[#16140F] via-[#12110E] to-[#0E0E11] p-6 sm:p-8 lg:rounded-l-none lg:pl-10">
                <PageContent topic={underlyingTopic} total={topics.length} />
                {/* Sombra projetada pela folha que está virando por cima */}
                {dragAngle !== 0 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-black"
                    style={{ opacity: Math.max(0, 0.55 - foldShadow) }}
                  />
                )}
              </div>

              {/* Folha física que dobra e vira em 3D acompanhando o dedo */}
              <div
                className="relative h-full min-h-[360px] w-full sm:min-h-[400px]"
                style={{
                  transformStyle: 'preserve-3d',
                  transformOrigin: dragAngle > 0 ? 'right center' : 'left center',
                  transform: `rotateY(${dragAngle}deg)`,
                  transition: isDragging
                    ? 'none'
                    : 'transform 0.34s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {/* Frente da folha */}
                <div
                  className="relative h-full min-h-[360px] w-full overflow-hidden rounded-2xl border border-[#C9A44C]/35 bg-gradient-to-br from-[#1B1811] via-[#131210] to-[#101013] p-6 shadow-2xl sm:min-h-[400px] sm:p-8 lg:rounded-l-none lg:pl-10"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  {/* Canto dobrado clicável para virar */}
                  {nextTopic && (
                    <button
                      type="button"
                      aria-label="Virar para a próxima página"
                      onClick={(ev) => {
                        ev.stopPropagation();
                        commitFlip('next');
                      }}
                      className="group absolute top-0 right-0 z-10 h-14 w-14 cursor-pointer overflow-hidden"
                    >
                      <span className="block h-full w-full bg-gradient-to-bl from-[#C9A44C]/45 via-[#C9A44C]/15 to-transparent transition-all group-hover:from-[#E5C76B]/65" />
                    </button>
                  )}

                  <PageContent topic={current} total={topics.length} />

                  {/* Sombra dinâmica da dobra */}
                  {dragAngle !== 0 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/70 via-transparent to-black/30"
                      style={{ opacity: foldShadow }}
                    />
                  )}
                </div>

                {/* Verso da folha (visível ao passar dos 90 graus) */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#C9A44C]/30 bg-gradient-to-br from-[#14120D] via-[#100F0C] to-[#0B0B0D] p-8 text-center lg:rounded-l-none"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <BookOpen className="h-10 w-10 text-[#C9A44C]/60" aria-hidden="true" />
                  <p className="mt-3 font-serif text-lg font-semibold text-[#E5C76B]">
                    Manual do Estudo Ativo
                  </p>
                  <p className="mt-1 text-xs tracking-widest text-[#B5B2A8] uppercase">
                    Virando página...
                  </p>
                </div>
              </div>
            </div>

            {/* Barra inferior de navegação complementar */}
            <div className="mt-4 flex items-center justify-between px-2">
              <button
                type="button"
                onClick={() => commitFlip('prev')}
                disabled={!prevTopic || isAnimating}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#C9A44C]/50 hover:text-[#E5C76B] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Anterior</span>
              </button>

              <div className="flex items-center gap-1.5" aria-hidden="true">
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
                onClick={() => commitFlip('next')}
                disabled={!nextTopic || isAnimating}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#C9A44C]/50 bg-[#C9A44C]/15 px-3.5 py-2 text-xs font-semibold text-[#E5C76B] transition-colors hover:bg-[#C9A44C] hover:text-[#090909] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <span>Próxima</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

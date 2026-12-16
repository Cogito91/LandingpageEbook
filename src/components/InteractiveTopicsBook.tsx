import { useEffect, useRef, useState } from 'react';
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

type MagazinePage =
  | { kind: 'cover' }
  | { kind: 'index' }
  | { kind: 'topic'; topic: LearningTopic };

function MagazinePageView({
  page,
  topics,
  onSelectTopic,
  pageNumberLabel,
}: {
  page: MagazinePage;
  topics: LearningTopic[];
  onSelectTopic?: (topicIdx: number) => void;
  pageNumberLabel: string;
}) {
  if (page.kind === 'cover') {
    return (
      <div className="flex h-full flex-col justify-between select-none">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/35 bg-[#C9A44C]/10 px-3 py-1 text-[11px] font-bold tracking-[0.2em] text-[#E5C76B] uppercase">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Edição Digital
          </span>

          <h3 className="mt-8 font-serif text-3xl leading-tight font-bold text-white sm:text-4xl">
            Manual do <span className="gold-text-gradient">Estudo Ativo</span>
          </h3>
          <p className="mt-2 font-serif text-lg italic text-[#E5C76B]">
            Hackeando o Aprendizado
          </p>

          <div className="gold-hairline my-6" />

          <p className="text-sm leading-relaxed text-[#B5B2A8] sm:text-base">
            Arraste a página ao lado da direita para a esquerda para folhear os 10 pilares do
            método, como em uma revista.
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] text-[#B5B2A8]">
          <span className="inline-flex items-center gap-1.5 text-[#E5C76B]/90">
            <Hand className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Arraste para folhear</span>
          </span>
          <span>{pageNumberLabel}</span>
        </div>
      </div>
    );
  }

  if (page.kind === 'index') {
    return (
      <div className="flex h-full flex-col justify-between select-none">
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#E5C76B] uppercase">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Índice do Método
            </span>
            <span className="text-[11px] text-[#B5B2A8]">10 Pilares</span>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
            {topics.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectTopic?.(idx);
                }}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-1.5 text-left transition-colors hover:border-[#C9A44C]/50 hover:bg-[#C9A44C]/15"
              >
                <span className="text-xs font-bold text-[#E5C76B]">
                  {String(t.id).padStart(2, '0')}
                </span>
                <span className="truncate text-xs font-medium text-[#E8E4D8] sm:text-sm">
                  {t.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-[#B5B2A8]">
          <span className="inline-flex items-center gap-1.5 text-[#E5C76B]/90">
            <Hand className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Arraste ou clique em um pilar</span>
          </span>
          <span>{pageNumberLabel}</span>
        </div>
      </div>
    );
  }

  const { topic } = page;
  return (
    <div className="flex h-full flex-col justify-between select-none">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center rounded-full border border-[#C9A44C]/35 bg-[#C9A44C]/10 px-3 py-1 text-xs font-bold tracking-widest text-[#E5C76B] uppercase">
            Pilar {String(topic.id).padStart(2, '0')} de {String(topics.length).padStart(2, '0')}
          </span>

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C9A44C]/35 bg-[#C9A44C]/15">
            <TopicIcon name={topic.icon} className="h-5 w-5 text-[#E5C76B]" />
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
          <span>Arraste para virar</span>
        </span>
        <span>{pageNumberLabel}</span>
      </div>
    </div>
  );
}

interface InteractiveTopicsBookProps {
  topics: LearningTopic[];
}

export function InteractiveTopicsBook({ topics }: InteractiveTopicsBookProps) {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 1024
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Desktop spreads:
  // Spread 0: Left = Cover, Right = Index
  // Spread 1: Left = Topic 1, Right = Topic 2
  // ...
  // Spread 5: Left = Topic 9, Right = Topic 10
  const desktopSpreads: { left: MagazinePage; right: MagazinePage }[] = [
    { left: { kind: 'cover' }, right: { kind: 'index' } },
    ...Array.from({ length: Math.ceil(topics.length / 2) }, (_, s) => ({
      left: { kind: 'topic', topic: topics[s * 2] } as MagazinePage,
      right: (topics[s * 2 + 1]
        ? { kind: 'topic', topic: topics[s * 2 + 1] }
        : { kind: 'cover' }) as MagazinePage,
    })),
  ];

  // Mobile single pages: [Index, Topic 1, Topic 2, ..., Topic 10]
  const mobilePages: MagazinePage[] = [
    { kind: 'index' },
    ...topics.map((topic) => ({ kind: 'topic', topic }) as MagazinePage),
  ];

  const totalSteps = isDesktop ? desktopSpreads.length : mobilePages.length;
  const [stepIdx, setStepIdx] = useState(0);
  const safeIdx = Math.min(stepIdx, totalSteps - 1);

  // dragAngle: 0 (flat), -180 (turning forward over spine), +180 (turning backward over spine)
  const [dragAngle, setDragAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const boxRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startTime: number;
    lastAngle: number;
  }>({ active: false, startX: 0, startTime: 0, lastAngle: 0 });

  const canNext = safeIdx < totalSteps - 1;
  const canPrev = safeIdx > 0;

  const commitTurn = (dir: 'next' | 'prev') => {
    if (isAnimating) return;
    if (dir === 'next' && !canNext) {
      setDragAngle(0);
      return;
    }
    if (dir === 'prev' && !canPrev) {
      setDragAngle(0);
      return;
    }

    setIsAnimating(true);
    setDragAngle(dir === 'next' ? -180 : 180);

    setTimeout(() => {
      setStepIdx((prev) =>
        dir === 'next' ? Math.min(totalSteps - 1, prev + 1) : Math.max(0, prev - 1)
      );
      setDragAngle(0);
      setIsAnimating(false);
    }, 360);
  };

  const handleSelectTopic = (topicIdx: number) => {
    const targetStep = isDesktop ? Math.floor(topicIdx / 2) + 1 : topicIdx + 1;
    if (targetStep === safeIdx || isAnimating) return;
    const dir = targetStep > safeIdx ? 'next' : 'prev';
    setIsAnimating(true);
    setDragAngle(dir === 'next' ? -180 : 180);
    setTimeout(() => {
      setStepIdx(targetStep);
      setDragAngle(0);
      setIsAnimating(false);
    }, 340);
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
    const width = boxRef.current?.clientWidth || 360;
    const dx = e.clientX - dragRef.current.startX;
    let angle = (dx / Math.max(240, width * (isDesktop ? 0.45 : 0.8))) * 180;
    if (!canNext && angle < 0) angle *= 0.16;
    if (!canPrev && angle > 0) angle *= 0.16;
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

    if ((angle < -36 || (dx < -26 && velocity > 0.35)) && canNext) {
      commitTurn('next');
    } else if ((angle > 36 || (dx > 26 && velocity > 0.35)) && canPrev) {
      commitTurn('prev');
    } else {
      setIsAnimating(true);
      setDragAngle(0);
      setTimeout(() => setIsAnimating(false), 240);
    }
  };

  const foldShadow = Math.min(0.65, (Math.abs(dragAngle) / 90) * 0.55);

  return (
    <div className="mt-10">
      {/* Revista 3D interativa (sem índice duplicado embaixo) */}
      <div
        ref={boxRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{ perspective: '2000px', touchAction: 'pan-y' }}
        className={`relative mx-auto max-w-5xl rounded-3xl border-2 border-[#C9A44C]/40 bg-gradient-to-b from-[#17140E] via-[#12110E] to-[#0E0E11] p-3 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.95)] select-none sm:p-5 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {isDesktop ? (
          /* DESKTOP: Revista aberta em 2 páginas com folha virando sobre a lombada central */
          <div className="relative grid min-h-[430px] grid-cols-2">
            {/* Lombada central realista */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-30 w-8 -translate-x-1/2 bg-gradient-to-r from-black/80 via-[#C9A44C]/25 to-black/80"
            />

            {/* Lado Esquerdo (Base) */}
            <div className="relative overflow-hidden rounded-l-2xl border border-r-0 border-white/10 bg-gradient-to-br from-[#15130E] via-[#12110E] to-[#0E0E11] p-7 pr-10">
              <MagazinePageView
                page={
                  dragAngle > 0 && canPrev
                    ? desktopSpreads[safeIdx - 1].left
                    : desktopSpreads[safeIdx].left
                }
                topics={topics}
                onSelectTopic={handleSelectTopic}
                pageNumberLabel={`Pág. ${String(safeIdx * 2 + 1).padStart(2, '0')}`}
              />
            </div>

            {/* Lado Direito (Base revelada ao virar para frente) */}
            <div className="relative overflow-hidden rounded-r-2xl border border-l-0 border-[#C9A44C]/30 bg-gradient-to-br from-[#191610] via-[#131210] to-[#101013] p-7 pl-10">
              <MagazinePageView
                page={
                  dragAngle < 0 && canNext
                    ? desktopSpreads[safeIdx + 1].right
                    : desktopSpreads[safeIdx].right
                }
                topics={topics}
                onSelectTopic={handleSelectTopic}
                pageNumberLabel={`Pág. ${String(
                  (dragAngle < 0 && canNext ? safeIdx + 1 : safeIdx) * 2 + 2
                ).padStart(2, '0')}`}
              />
              {dragAngle < 0 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-black"
                  style={{ opacity: Math.max(0, 0.55 - foldShadow) }}
                />
              )}
            </div>

            {/* Folha física que vira sobre a lombada central (para frente: direita->esquerda) */}
            {dragAngle <= 0 && (
              <div
                className="pointer-events-none absolute top-0 right-0 bottom-0 z-20 w-1/2"
                style={{
                  transformStyle: 'preserve-3d',
                  transformOrigin: 'left center',
                  transform: `rotateY(${dragAngle}deg)`,
                  transition: isDragging
                    ? 'none'
                    : 'transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {/* Frente da folha (Página direita atual) */}
                <div
                  className="pointer-events-auto relative h-full w-full overflow-hidden rounded-r-2xl border border-l-0 border-[#C9A44C]/35 bg-gradient-to-br from-[#1B1811] via-[#131210] to-[#101013] p-7 pl-10 shadow-2xl"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  {canNext && (
                    <button
                      type="button"
                      aria-label="Virar página"
                      onClick={(ev) => {
                        ev.stopPropagation();
                        commitTurn('next');
                      }}
                      className="group absolute top-0 right-0 z-10 h-14 w-14 cursor-pointer overflow-hidden"
                    >
                      <span className="block h-full w-full bg-gradient-to-bl from-[#C9A44C]/50 via-[#C9A44C]/15 to-transparent transition-all group-hover:from-[#E5C76B]/70" />
                    </button>
                  )}
                  <MagazinePageView
                    page={desktopSpreads[safeIdx].right}
                    topics={topics}
                    onSelectTopic={handleSelectTopic}
                    pageNumberLabel={`Pág. ${String(safeIdx * 2 + 2).padStart(2, '0')}`}
                  />
                  {dragAngle < 0 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/75 via-transparent to-black/25"
                      style={{ opacity: foldShadow }}
                    />
                  )}
                </div>

                {/* Verso da folha (Próxima página esquerda ao passar de 90°) */}
                <div
                  className="absolute inset-0 overflow-hidden rounded-l-2xl border border-r-0 border-[#C9A44C]/30 bg-gradient-to-br from-[#15130E] via-[#12110E] to-[#0E0E11] p-7 pr-10"
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <MagazinePageView
                    page={
                      canNext
                        ? desktopSpreads[safeIdx + 1].left
                        : desktopSpreads[safeIdx].left
                    }
                    topics={topics}
                    onSelectTopic={handleSelectTopic}
                    pageNumberLabel={`Pág. ${String((safeIdx + 1) * 2 + 1).padStart(2, '0')}`}
                  />
                </div>
              </div>
            )}

            {/* Folha física voltando (esquerda->direita) */}
            {dragAngle > 0 && (
              <div
                className="pointer-events-none absolute top-0 bottom-0 left-0 z-20 w-1/2"
                style={{
                  transformStyle: 'preserve-3d',
                  transformOrigin: 'right center',
                  transform: `rotateY(${dragAngle}deg)`,
                  transition: isDragging
                    ? 'none'
                    : 'transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <div
                  className="relative h-full w-full overflow-hidden rounded-l-2xl border border-r-0 border-[#C9A44C]/35 bg-gradient-to-br from-[#15130E] via-[#12110E] to-[#0E0E11] p-7 pr-10 shadow-2xl"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <MagazinePageView
                    page={desktopSpreads[safeIdx].left}
                    topics={topics}
                    onSelectTopic={handleSelectTopic}
                    pageNumberLabel={`Pág. ${String(safeIdx * 2 + 1).padStart(2, '0')}`}
                  />
                </div>
                <div
                  className="absolute inset-0 overflow-hidden rounded-r-2xl border border-l-0 border-[#C9A44C]/30 bg-gradient-to-br from-[#191610] via-[#131210] to-[#101013] p-7 pl-10"
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <MagazinePageView
                    page={
                      canPrev
                        ? desktopSpreads[safeIdx - 1].right
                        : desktopSpreads[safeIdx].right
                    }
                    topics={topics}
                    onSelectTopic={handleSelectTopic}
                    pageNumberLabel={`Pág. ${String((safeIdx - 1) * 2 + 2).padStart(2, '0')}`}
                  />
                </div>
              </div>
            )}
          </div>
        ) : (
          /* MOBILE: Página única com FlipPage 3D tátil */
          <div className="relative min-h-[410px]">
            <div className="absolute inset-0 overflow-hidden rounded-2xl border border-[#C9A44C]/25 bg-gradient-to-br from-[#16140F] via-[#12110E] to-[#0E0E11] p-5">
              <MagazinePageView
                page={
                  dragAngle < 0 && canNext
                    ? mobilePages[safeIdx + 1]
                    : dragAngle > 0 && canPrev
                      ? mobilePages[safeIdx - 1]
                      : mobilePages[safeIdx]
                }
                topics={topics}
                onSelectTopic={handleSelectTopic}
                pageNumberLabel={`Pág. ${String(safeIdx + 1).padStart(2, '0')} / ${String(
                  mobilePages.length
                ).padStart(2, '0')}`}
              />
            </div>

            <div
              className="relative min-h-[410px] w-full"
              style={{
                transformStyle: 'preserve-3d',
                transformOrigin: dragAngle > 0 ? 'right center' : 'left center',
                transform: `rotateY(${dragAngle}deg)`,
                transition: isDragging
                  ? 'none'
                  : 'transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <div
                className="relative min-h-[410px] w-full overflow-hidden rounded-2xl border border-[#C9A44C]/35 bg-gradient-to-br from-[#1B1811] via-[#131210] to-[#101013] p-5 shadow-2xl"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <MagazinePageView
                  page={mobilePages[safeIdx]}
                  topics={topics}
                  onSelectTopic={handleSelectTopic}
                  pageNumberLabel={`Pág. ${String(safeIdx + 1).padStart(2, '0')} / ${String(
                    mobilePages.length
                  ).padStart(2, '0')}`}
                />
              </div>

              <div
                className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#C9A44C]/30 bg-[#12100C] p-6 text-center"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <BookOpen className="h-9 w-9 text-[#C9A44C]/60" aria-hidden="true" />
                <p className="mt-2 font-serif text-base font-semibold text-[#E5C76B]">
                  Manual do Estudo Ativo
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Controles discretos abaixo da revista */}
      <div className="mx-auto mt-5 flex max-w-5xl items-center justify-between px-2">
        <button
          type="button"
          onClick={() => commitTurn('prev')}
          disabled={!canPrev || isAnimating}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#C9A44C]/50 hover:text-[#E5C76B] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Página anterior</span>
        </button>

        <div className="flex items-center gap-1.5" aria-hidden="true">
          {Array.from({ length: totalSteps }).map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-all ${
                idx === safeIdx ? 'w-5 bg-[#E5C76B]' : 'w-1.5 bg-white/20'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => commitTurn('next')}
          disabled={!canNext || isAnimating}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#C9A44C]/50 bg-[#C9A44C]/15 px-3.5 py-2 text-xs font-semibold text-[#E5C76B] transition-colors hover:bg-[#C9A44C] hover:text-[#090909] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <span>Virar página</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

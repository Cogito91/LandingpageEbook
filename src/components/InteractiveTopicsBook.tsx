import { useEffect, useRef, useState } from 'react';
import { PageFlip } from 'page-flip';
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

function PillarIllustration({ topicId }: { topicId: number }) {
  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-[#C9A44C]/30 bg-[#0B0B0E] p-2.5 shadow-[inset_0_0_24px_rgba(201,164,76,0.08)] sm:mt-4 sm:p-3">
      <svg
        viewBox="0 0 280 92"
        className="h-20 w-full sm:h-24"
        role="img"
        aria-label={`Ilustração conceitual do pilar ${topicId}`}
      >
        {topicId === 1 && (
          <g fill="none" strokeLinecap="round">
            <path d="M25 65 C75 20, 120 75, 165 35 C200 10, 230 55, 255 30" stroke="#E5C76B" strokeWidth="2.5" />
            <path d="M35 30 C90 70, 145 15, 210 62 C230 75, 245 55, 260 65" stroke="#25B8FF" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.75" />
            {[[25, 65], [95, 45], [165, 35], [210, 62], [255, 30]].map(([cx, cy], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r="9" fill="#1C1810" stroke="#C9A44C" strokeWidth="1.5" />
                <circle cx={cx} cy={cy} r="3.5" fill="#F3D98B" />
              </g>
            ))}
          </g>
        )}
        {topicId === 2 && (
          <g>
            {[
              { x: 18, label: 'Trabalho', fill: '#141418', stroke: '#4A4842' },
              { x: 102, label: 'Curta', fill: '#191712', stroke: '#C9A44C' },
              { x: 186, label: 'Longa', fill: '#221C10', stroke: '#E5C76B' },
            ].map((b, i) => (
              <g key={b.label}>
                <rect x={b.x} y="24" width="74" height="44" rx="8" fill={b.fill} stroke={b.stroke} strokeWidth="1.5" />
                <text x={b.x + 37} y="50" textAnchor="middle" fill="#F7F6F2" fontSize="10.5" fontWeight="700">
                  {b.label}
                </text>
                {i < 2 && (
                  <path d={`M${b.x + 76} 46 L${b.x + 84} 46`} stroke="#E5C76B" strokeWidth="2" />
                )}
              </g>
            ))}
          </g>
        )}
        {topicId === 3 && (
          <g>
            <rect x="16" y="18" width="108" height="56" rx="8" fill="#141418" stroke="#34343C" strokeWidth="1.2" />
            <text x="70" y="38" textAnchor="middle" fill="#8C8980" fontSize="9.5" fontWeight="700">PASSIVO</text>
            <line x1="34" y1="52" x2="106" y2="52" stroke="#52504A" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="156" y="18" width="108" height="56" rx="8" fill="#1D180F" stroke="#E5C76B" strokeWidth="1.8" />
            <text x="210" y="38" textAnchor="middle" fill="#E5C76B" fontSize="9.5" fontWeight="700">ATIVO</text>
            <path d="M174 56 Q192 42 210 56 T246 46" fill="none" stroke="#1EE88A" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}
        {topicId === 4 && (
          <g fill="none">
            <path d="M22 20 Q60 68 135 76" stroke="#52504A" strokeWidth="2" strokeDasharray="4 3" />
            <path d="M22 20 Q55 44 82 22 Q120 42 152 22 Q195 36 256 22" stroke="#E5C76B" strokeWidth="2.5" strokeLinecap="round" />
            {[82, 152, 222].map((cx) => (
              <circle key={cx} cx={cx} cy="22" r="4.5" fill="#F3D98B" stroke="#0B0B0E" strokeWidth="1.5" />
            ))}
          </g>
        )}
        {topicId === 5 && (
          <g>
            <circle cx="140" cy="46" r="16" fill="#221C10" stroke="#E5C76B" strokeWidth="2" />
            <circle cx="140" cy="46" r="5" fill="#F3D98B" />
            {[[52, 22], [52, 70], [228, 22], [228, 70]].map(([x, y], i) => (
              <g key={i}>
                <line x1="140" y1="46" x2={x} y2={y} stroke="#C9A44C" strokeWidth="1.5" strokeOpacity="0.7" />
                <rect x={x - 22} y={y - 10} width="44" height="20" rx="6" fill="#161410" stroke="#C9A44C" strokeOpacity="0.55" strokeWidth="1.3" />
              </g>
            ))}
          </g>
        )}
        {topicId === 6 && (
          <g>
            <rect x="44" y="10" width="192" height="72" rx="6" fill="#141310" stroke="#C9A44C" strokeWidth="1.5" />
            <line x1="100" y1="10" x2="100" y2="62" stroke="#363126" strokeWidth="1.5" />
            <line x1="44" y1="62" x2="236" y2="62" stroke="#363126" strokeWidth="1.5" />
            <line x1="56" y1="26" x2="88" y2="26" stroke="#E5C76B" strokeWidth="2" />
            <line x1="56" y1="38" x2="84" y2="38" stroke="#C9A44C" strokeWidth="2" />
            <line x1="114" y1="26" x2="220" y2="26" stroke="#B5B2A8" strokeWidth="2" />
            <line x1="114" y1="38" x2="205" y2="38" stroke="#6E6B63" strokeWidth="2" />
            <line x1="56" y1="72" x2="180" y2="72" stroke="#E5C76B" strokeWidth="2" />
          </g>
        )}
        {topicId === 7 && (
          <g>
            {[0, 1, 2, 3, 4].map((d) => (
              <g key={d}>
                <rect x={22 + d * 48} y="16" width="40" height="60" rx="6" fill="#141310" stroke="#363126" strokeWidth="1.2" />
                <rect x={26 + d * 48} y="24" width="32" height="12" rx="3" fill="#2A2417" />
                <rect x={26 + d * 48} y="42" width="32" height="10" rx="3" fill="#C9A44C" />
                <rect x={26 + d * 48} y="58" width="32" height="10" rx="3" fill="#25B8FF" fillOpacity="0.45" />
              </g>
            ))}
          </g>
        )}
        {topicId === 8 && (
          <g>
            <rect x="34" y="18" width="90" height="56" rx="7" fill="#141310" stroke="#C9A44C" strokeWidth="1.5" />
            <line x1="50" y1="36" x2="108" y2="36" stroke="#E5C76B" strokeWidth="2" />
            <line x1="50" y1="48" x2="96" y2="48" stroke="#6E6B63" strokeWidth="2" />
            <path d="M130 46 L156 46" stroke="#25B8FF" strokeWidth="2" strokeDasharray="3 3" />
            <rect x="162" y="14" width="84" height="64" rx="8" fill="#1C180F" stroke="#E5C76B" strokeWidth="1.5" />
            <circle cx="204" cy="46" r="14" fill="#0B0B0E" stroke="#C9A44C" strokeWidth="1.5" />
            <path d="M198 46 L202 50 L211 41" fill="none" stroke="#1EE88A" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}
        {topicId === 9 && (
          <g>
            <circle cx="90" cy="46" r="28" fill="#161410" stroke="#2F2B22" strokeWidth="5" />
            <path d="M90 18 A28 28 0 1 1 65 60" fill="none" stroke="#E5C76B" strokeWidth="5" strokeLinecap="round" />
            <text x="90" y="50" textAnchor="middle" fill="#F7F6F2" fontSize="11" fontWeight="700">FOCO</text>
            <rect x="148" y="24" width="106" height="44" rx="8" fill="#141310" stroke="#C9A44C" strokeWidth="1.5" />
            <path d="M164 54 L182 40 L200 48 L220 32 L238 38" fill="none" stroke="#1EE88A" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}
        {topicId === 10 && (
          <g>
            {[0, 1, 2, 3, 4].map((s) => (
              <rect
                key={s}
                x={30 + s * 46}
                y={64 - s * 11}
                width="34"
                height={18 + s * 11}
                rx="4"
                fill={s >= 3 ? '#C9A44C' : '#2E281B'}
              />
            ))}
            <path d="M35 58 Q135 45 235 16" fill="none" stroke="#F3D98B" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
}

interface InteractiveTopicsBookProps {
  topics: LearningTopic[];
}

export function InteractiveTopicsBook({ topics }: InteractiveTopicsBookProps) {
  const bookContainerRef = useRef<HTMLDivElement | null>(null);
  const flipInstanceRef = useRef<PageFlip | null>(null);
  const gripStartRef = useRef<{ active: boolean; x: number; dir: 'next' | 'prev' }>({
    active: false,
    x: 0,
    dir: 'next',
  });
  const [currentPage, setCurrentPage] = useState(0);
  const [isGripping, setIsGripping] = useState(false);
  const totalPages = topics.length + 2; // Page 0: Índice, Pages 1..10: Pilares, Page 11: Contracapa

  useEffect(() => {
    const container = bookContainerRef.current;
    if (!container) return;

    const pages = Array.from(container.querySelectorAll<HTMLElement>('.magazine-page'));
    if (pages.length === 0) return;

    const pageFlip = new PageFlip(container, {
      width: 340,
      height: 540,
      size: 'stretch',
      minWidth: 200,
      maxWidth: 480,
      minHeight: 440,
      maxHeight: 600,
      drawShadow: true,
      maxShadowOpacity: 0.65,
      flippingTime: 900,
      usePortrait: true,
      startZIndex: 10,
      autoSize: true,
      showCover: false,
      mobileScrollSupport: true,
      swipeDistance: 25,
      clickEventForward: false,
    });

    pageFlip.loadFromHTML(pages);
    pageFlip.on('flip', (e) => {
      if (typeof e.data === 'number') {
        setCurrentPage(e.data);
      }
    });

    flipInstanceRef.current = pageFlip;

    return () => {
      flipInstanceRef.current = null;
      pageFlip.destroy();
    };
  }, [topics.length]);

  const goToTopic = (topicIdx: number) => {
    flipInstanceRef.current?.flip(topicIdx + 1, 'top');
  };

  const getBookPos = (clientX: number, clientY: number) => {
    const distEl = flipInstanceRef.current?.getUI()?.getDistElement() ?? bookContainerRef.current;
    if (!distEl) return { x: 0, y: 0 };
    const rect = distEl.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const onGripPointerDown = (dir: 'next' | 'prev') => (e: React.PointerEvent<HTMLDivElement>) => {
    const pf = flipInstanceRef.current;
    if (!pf) return;
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    gripStartRef.current = { active: true, x: e.clientX, dir };
    setIsGripping(true);
    const pos = getBookPos(e.clientX, e.clientY);
    pf.startUserTouch(pos);
  };

  const onGripPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!gripStartRef.current.active) return;
    const pf = flipInstanceRef.current;
    if (!pf) return;
    e.preventDefault();
    const pos = getBookPos(e.clientX, e.clientY);
    pf.userMove(pos, true);
  };

  const onGripPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!gripStartRef.current.active) return;
    const { x: startX, dir } = gripStartRef.current;
    gripStartRef.current.active = false;
    setIsGripping(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const pf = flipInstanceRef.current;
    if (!pf) return;
    const dx = e.clientX - startX;
    const pos = getBookPos(e.clientX, e.clientY);

    if (dir === 'next' && dx < -24) {
      pf.userMove({ x: -200, y: pos.y }, true);
      pf.userStop(pos, false);
    } else if (dir === 'prev' && dx > 24) {
      const distW = flipInstanceRef.current?.getUI()?.getDistElement()?.clientWidth ?? 400;
      pf.userMove({ x: distW + 200, y: pos.y }, true);
      pf.userStop(pos, false);
    } else if (dir === 'next' && Math.abs(dx) < 6) {
      pf.userStop(pos, true);
      pf.flipNext('bottom');
    } else if (dir === 'prev' && Math.abs(dx) < 6) {
      pf.userStop(pos, true);
      pf.flipPrev('bottom');
    } else {
      pf.userStop(pos, false);
    }
  };

  return (
    <div className="mt-10">
      {/* Dica discreta de interação */}
      <div className="mb-4 flex items-center justify-center gap-2 text-xs font-medium text-[#E5C76B]">
        <Hand className="h-4 w-4" aria-hidden="true" />
        <span>Arraste pelo canto inferior direito para folhear a revista</span>
      </div>

      {/* Palco da Revista Editorial Preta & Dourada */}
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl border-[3px] border-[#E5C76B]/80 bg-[#09090B] p-2.5 shadow-[0_0_52px_-10px_rgba(229,199,107,0.42)] sm:p-6">
        <div
          ref={bookContainerRef}
          className="mx-auto w-full select-none"
          style={{ touchAction: 'pan-y' }}
        >
          {/* PÁGINA 1: ÍNDICE DO MÉTODO */}
          <div className="magazine-page relative overflow-hidden border-2 border-[#C9A44C]/45 bg-gradient-to-br from-[#19150E] via-[#111013] to-[#0B0B0E] p-4 text-[#F7F6F2] shadow-[inset_0_0_32px_rgba(201,164,76,0.08)] sm:p-7">
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-[#C9A44C]/20 pb-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.18em] text-[#E5C76B] uppercase sm:text-[11px]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    Manual do Estudo Ativo
                  </span>
                  <span className="text-[10px] font-semibold text-[#C9A44C] sm:text-[11px]">
                    SUMÁRIO
                  </span>
                </div>

                <h3 className="mt-2.5 font-serif text-xl font-bold text-white sm:mt-3 sm:text-2xl">
                  Índice do <span className="gold-text-gradient">Método</span>
                </h3>
                <p className="mt-0.5 text-[11px] text-[#B5B2A8] sm:text-xs">
                  Toque em um pilar ou arraste pelo canto para folhear.
                </p>

                <div className="mt-2.5 grid grid-cols-1 gap-1 sm:mt-3 sm:gap-1.5">
                  {topics.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        goToTopic(idx);
                      }}
                      className="flex w-full cursor-pointer items-center justify-between rounded-md border border-white/[0.07] bg-[#161518] px-2.5 py-0.5 text-left transition-colors hover:border-[#C9A44C]/60 hover:bg-[#1E1A12] sm:rounded-lg sm:px-3 sm:py-1.5"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <span className="text-[11px] font-extrabold text-[#E5C76B] sm:text-xs">
                          {String(t.id).padStart(2, '0')}
                        </span>
                        <span className="truncate text-[11px] font-semibold text-[#F7F6F2] sm:text-[13px]">
                          {t.title}
                        </span>
                      </span>
                      <ChevronRight
                        className="h-3 w-3 shrink-0 text-[#C9A44C] sm:h-3.5 sm:w-3.5"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-2 flex items-center justify-center border-t border-white/10 pt-2 text-[10px] text-[#B5B2A8] sm:text-[11px]">
                <span className="font-semibold text-[#C9A44C]">Pág. 01</span>
              </div>
            </div>
          </div>

          {/* PÁGINAS 2 A 11: OS 10 PILARES NA IDENTIDADE PRETO & DOURADO */}
          {topics.map((topic) => (
            <div
              key={topic.id}
              className="magazine-page relative overflow-hidden border-2 border-[#C9A44C]/45 bg-gradient-to-br from-[#19150E] via-[#111013] to-[#0B0B0E] p-4 text-[#F7F6F2] shadow-[inset_0_0_32px_rgba(201,164,76,0.08)] sm:p-7"
            >
              {/* Vinco sombreado da lombada central */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/55 to-transparent"
              />

              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-[#C9A44C]/20 pb-2.5">
                    <span className="inline-flex items-center rounded-full border border-[#C9A44C]/45 bg-[#C9A44C]/15 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.16em] text-[#E5C76B] uppercase sm:px-3 sm:text-[11px]">
                      Pilar {String(topic.id).padStart(2, '0')} de{' '}
                      {String(topics.length).padStart(2, '0')}
                    </span>

                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C9A44C]/40 bg-[#C9A44C]/10 sm:h-10 sm:w-10">
                      <TopicIcon name={topic.icon} className="h-4 w-4 text-[#E5C76B] sm:h-5 sm:w-5" />
                    </div>
                  </div>

                  <div className="mt-3 flex items-baseline gap-2.5 sm:mt-4">
                    <span className="font-serif text-3xl font-bold text-[#C9A44C]/35 sm:text-4xl">
                      {String(topic.id).padStart(2, '0')}
                    </span>
                    <h3 className="font-serif text-xl leading-snug font-bold text-white sm:text-2xl">
                      {topic.title}
                    </h3>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[#D8D4C8] sm:mt-2.5 sm:text-sm">
                    {topic.description}
                  </p>

                  {/* Ilustração conceitual exclusiva de cada pilar */}
                  <PillarIllustration topicId={topic.id} />

                  {/* Frase de efeito exclusiva da página */}
                  <div className="mt-3 rounded-xl border border-[#C9A44C]/30 bg-gradient-to-r from-[#1A160D] to-[#121215] px-3 py-2.5 sm:mt-4 sm:px-4 sm:py-3">
                    <p className="font-serif text-xs leading-relaxed italic text-[#F3D98B] sm:text-sm">
                      “{topic.highlight}”
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-center border-t border-white/10 pt-2 text-[10px] text-[#B5B2A8] sm:text-[11px]">
                  <span className="font-semibold text-[#C9A44C]">
                    Pág. {String(topic.id + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* PÁGINA 12: CONTRACAPA EDITORIAL */}
          <div className="magazine-page relative overflow-hidden border-2 border-[#C9A44C]/45 bg-gradient-to-br from-[#1B160E] via-[#111013] to-[#09090B] p-6 text-[#F7F6F2] shadow-[inset_0_0_32px_rgba(201,164,76,0.08)] sm:p-8">
            <div className="flex h-full flex-col items-center justify-between text-center">
              <div className="w-full border-b border-[#C9A44C]/20 pb-3 text-right text-[11px] font-semibold text-[#C9A44C]">
                FIM DA PRÉVIA
              </div>

              <div className="my-auto max-w-xs">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C9A44C]/45 bg-[#C9A44C]/15">
                  <BookOpen className="h-7 w-7 text-[#E5C76B]" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-bold text-white">
                  Pronto para aplicar o método completo?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B5B2A8]">
                  Adquira o manual digital em PDF e tenha acesso imediato às estratégias completas
                  de aprendizagem e memorização.
                </p>
                <a
                  href="#oferta"
                  onPointerDown={(e) => e.stopPropagation()}
                  className="mt-6 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#C9A44C] via-[#E5C76B] to-[#C9A44C] px-5 py-2.5 text-xs font-extrabold tracking-wide text-[#090909] uppercase transition-transform hover:scale-[1.02]"
                >
                  Quero meu e-book
                </a>
              </div>

              <div className="w-full border-t border-white/10 pt-3 text-[11px] text-[#C9A44C]">
                Pág. 12 • Walter Santos
              </div>
            </div>
          </div>
        </div>

        {/* Zona tátil dedicada no canto inferior direito para arraste fluido */}
        {currentPage < totalPages - 1 && (
          <div
            role="button"
            tabIndex={0}
            aria-label="Segure e arraste para virar para a próxima página"
            onPointerDown={onGripPointerDown('next')}
            onPointerMove={onGripPointerMove}
            onPointerUp={onGripPointerUp}
            onPointerCancel={onGripPointerUp}
            style={{ touchAction: 'none' }}
            className={`absolute right-3 bottom-3 z-30 flex h-9 items-center gap-1.5 rounded-tl-xl rounded-br-xl border border-[#C9A44C]/65 bg-gradient-to-tl from-[#C9A44C]/30 via-[#1B170E] to-[#14120C] px-2.5 text-[11px] font-bold text-[#E5C76B] shadow-md select-none sm:right-6 sm:bottom-6 ${
              isGripping ? 'scale-95 cursor-grabbing ring-2 ring-[#E5C76B]' : 'cursor-grab'
            }`}
          >
            <Hand className="h-3.5 w-3.5 text-[#E5C76B]" aria-hidden="true" />
            <span>Arraste</span>
            <ChevronRight className="h-3.5 w-3.5 text-[#E5C76B]" aria-hidden="true" />
          </div>
        )}

        {/* Zona tátil dedicada no canto inferior esquerdo para voltar */}
        {currentPage > 0 && (
          <div
            role="button"
            tabIndex={0}
            aria-label="Segure e arraste para voltar à página anterior"
            onPointerDown={onGripPointerDown('prev')}
            onPointerMove={onGripPointerMove}
            onPointerUp={onGripPointerUp}
            onPointerCancel={onGripPointerUp}
            style={{ touchAction: 'none' }}
            className={`absolute bottom-3 left-3 z-30 flex h-9 items-center gap-1 rounded-tr-xl rounded-bl-xl border border-[#C9A44C]/45 bg-[#17140E]/95 px-2.5 text-[11px] font-semibold text-[#E5C76B] shadow-sm select-none sm:bottom-6 sm:left-6 ${
              isGripping ? 'scale-95 cursor-grabbing' : 'cursor-grab'
            }`}
          >
            <ChevronLeft className="h-3.5 w-3.5 text-[#E5C76B]" aria-hidden="true" />
            <span>Voltar</span>
          </div>
        )}
      </div>

      {/* Controles complementares */}
      <div className="mx-auto mt-5 flex max-w-5xl items-center justify-between gap-2 px-1 sm:px-2">
        <button
          type="button"
          onClick={() => flipInstanceRef.current?.flipPrev('bottom')}
          disabled={currentPage === 0}
          className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#C9A44C]/50 hover:text-[#E5C76B] disabled:cursor-not-allowed disabled:opacity-35 sm:gap-1.5 sm:px-3.5"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Anterior</span>
        </button>

        <span className="whitespace-nowrap text-xs font-medium text-[#B5B2A8]">
          {String(currentPage + 1).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
        </span>

        <button
          type="button"
          onClick={() => flipInstanceRef.current?.flipNext('bottom')}
          disabled={currentPage >= totalPages - 1}
          className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-[#C9A44C]/50 bg-[#C9A44C]/15 px-3 py-2 text-xs font-semibold text-[#E5C76B] transition-colors hover:bg-[#C9A44C] hover:text-[#090909] disabled:cursor-not-allowed disabled:opacity-35 sm:gap-1.5 sm:px-3.5"
        >
          <span>Virar página</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

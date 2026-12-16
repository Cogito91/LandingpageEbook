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
  const cls = className ?? 'h-6 w-6 text-[#9E7B2F]';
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
    <div className="mt-3 overflow-hidden rounded-xl border border-[#DFD5BC] bg-white p-2.5 shadow-sm sm:mt-4 sm:p-3">
      <svg
        viewBox="0 0 280 92"
        className="h-20 w-full sm:h-24"
        role="img"
        aria-label={`Ilustração conceitual do pilar ${topicId}`}
      >
        {topicId === 1 && (
          <g fill="none" strokeLinecap="round">
            <path d="M25 65 C75 20, 120 75, 165 35 C200 10, 230 55, 255 30" stroke="#C9A44C" strokeWidth="2.5" />
            <path d="M35 30 C90 70, 145 15, 210 62 C230 75, 245 55, 260 65" stroke="#9E7B2F" strokeWidth="1.5" strokeDasharray="4 4" />
            {[[25, 65], [95, 45], [165, 35], [210, 62], [255, 30]].map(([cx, cy], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r="9" fill="#F4EEDB" stroke="#C9A44C" strokeWidth="1.5" />
                <circle cx={cx} cy={cy} r="3.5" fill="#9E7B2F" />
              </g>
            ))}
          </g>
        )}
        {topicId === 2 && (
          <g>
            {[
              { x: 18, label: 'Trabalho', fill: '#F7F4EB' },
              { x: 102, label: 'Curta', fill: '#F4EEDB' },
              { x: 186, label: 'Longa', fill: '#E9DCB8' },
            ].map((b, i) => (
              <g key={b.label}>
                <rect x={b.x} y="24" width="74" height="44" rx="8" fill={b.fill} stroke="#C9A44C" strokeWidth="1.5" />
                <text x={b.x + 37} y="50" textAnchor="middle" fill="#18181B" fontSize="10.5" fontWeight="700">
                  {b.label}
                </text>
                {i < 2 && (
                  <path d={`M${b.x + 76} 46 L${b.x + 84} 46`} stroke="#9E7B2F" strokeWidth="2" markerEnd="url(#arr)" />
                )}
              </g>
            ))}
          </g>
        )}
        {topicId === 3 && (
          <g>
            <rect x="16" y="18" width="108" height="56" rx="8" fill="#F5F4F0" stroke="#D6D1C4" strokeWidth="1.2" />
            <text x="70" y="38" textAnchor="middle" fill="#7A7469" fontSize="9.5" fontWeight="700">PASSIVO</text>
            <line x1="34" y1="52" x2="106" y2="52" stroke="#BDB6A7" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="156" y="18" width="108" height="56" rx="8" fill="#F4EEDB" stroke="#C9A44C" strokeWidth="1.8" />
            <text x="210" y="38" textAnchor="middle" fill="#8A6920" fontSize="9.5" fontWeight="700">ATIVO</text>
            <path d="M174 56 Q192 42 210 56 T246 46" fill="none" stroke="#9E7B2F" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}
        {topicId === 4 && (
          <g fill="none">
            <path d="M22 20 Q60 68 135 76" stroke="#C9C3B5" strokeWidth="2" strokeDasharray="4 3" />
            <path d="M22 20 Q55 44 82 22 Q120 42 152 22 Q195 36 256 22" stroke="#9E7B2F" strokeWidth="2.5" strokeLinecap="round" />
            {[82, 152, 222].map((cx) => (
              <circle key={cx} cx={cx} cy="22" r="4.5" fill="#C9A44C" stroke="#FFF" strokeWidth="1.5" />
            ))}
          </g>
        )}
        {topicId === 5 && (
          <g>
            <circle cx="140" cy="46" r="16" fill="#F4EEDB" stroke="#C9A44C" strokeWidth="2" />
            <circle cx="140" cy="46" r="5" fill="#9E7B2F" />
            {[[52, 22], [52, 70], [228, 22], [228, 70]].map(([x, y], i) => (
              <g key={i}>
                <line x1="140" y1="46" x2={x} y2={y} stroke="#C9A44C" strokeWidth="1.5" />
                <rect x={x - 22} y={y - 10} width="44" height="20" rx="6" fill="#FAF8F3" stroke="#DFD5BC" strokeWidth="1.5" />
              </g>
            ))}
          </g>
        )}
        {topicId === 6 && (
          <g>
            <rect x="44" y="10" width="192" height="72" rx="6" fill="#FAF8F3" stroke="#C9A44C" strokeWidth="1.5" />
            <line x1="100" y1="10" x2="100" y2="62" stroke="#DFD5BC" strokeWidth="1.5" />
            <line x1="44" y1="62" x2="236" y2="62" stroke="#DFD5BC" strokeWidth="1.5" />
            <line x1="56" y1="26" x2="88" y2="26" stroke="#9E7B2F" strokeWidth="2" />
            <line x1="56" y1="38" x2="84" y2="38" stroke="#9E7B2F" strokeWidth="2" />
            <line x1="114" y1="26" x2="220" y2="26" stroke="#7A7469" strokeWidth="2" />
            <line x1="114" y1="38" x2="205" y2="38" stroke="#BDB6A7" strokeWidth="2" />
            <line x1="56" y1="72" x2="180" y2="72" stroke="#C9A44C" strokeWidth="2" />
          </g>
        )}
        {topicId === 7 && (
          <g>
            {[0, 1, 2, 3, 4].map((d) => (
              <g key={d}>
                <rect x={22 + d * 48} y="16" width="40" height="60" rx="6" fill="#FAF8F3" stroke="#DFD5BC" strokeWidth="1.2" />
                <rect x={26 + d * 48} y="24" width="32" height="12" rx="3" fill="#E9DCB8" />
                <rect x={26 + d * 48} y="42" width="32" height="10" rx="3" fill="#C9A44C" />
                <rect x={26 + d * 48} y="58" width="32" height="10" rx="3" fill="#F4EEDB" />
              </g>
            ))}
          </g>
        )}
        {topicId === 8 && (
          <g>
            <rect x="34" y="18" width="90" height="56" rx="7" fill="#FAF8F3" stroke="#C9A44C" strokeWidth="1.5" />
            <line x1="50" y1="36" x2="108" y2="36" stroke="#9E7B2F" strokeWidth="2" />
            <line x1="50" y1="48" x2="96" y2="48" stroke="#BDB6A7" strokeWidth="2" />
            <path d="M130 46 L156 46" stroke="#9E7B2F" strokeWidth="2" strokeDasharray="3 3" />
            <rect x="162" y="14" width="84" height="64" rx="8" fill="#F4EEDB" stroke="#C9A44C" strokeWidth="1.5" />
            <circle cx="204" cy="46" r="14" fill="#FFF" stroke="#9E7B2F" strokeWidth="1.5" />
            <path d="M198 46 L202 50 L211 41" fill="none" stroke="#9E7B2F" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}
        {topicId === 9 && (
          <g>
            <circle cx="90" cy="46" r="28" fill="#F4EEDB" stroke="#DFD5BC" strokeWidth="5" />
            <path d="M90 18 A28 28 0 1 1 65 60" fill="none" stroke="#9E7B2F" strokeWidth="5" strokeLinecap="round" />
            <text x="90" y="50" textAnchor="middle" fill="#18181B" fontSize="11" fontWeight="700">FOCO</text>
            <rect x="148" y="24" width="106" height="44" rx="8" fill="#FAF8F3" stroke="#C9A44C" strokeWidth="1.5" />
            <path d="M164 54 L182 40 L200 48 L220 32 L238 38" fill="none" stroke="#9E7B2F" strokeWidth="2.5" strokeLinecap="round" />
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
                fill={s >= 3 ? '#C9A44C' : '#E9DCB8'}
              />
            ))}
            <path d="M35 58 Q135 45 235 16" fill="none" stroke="#9E7B2F" strokeWidth="2" strokeLinecap="round" />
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
      maxShadowOpacity: 0.45,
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
    // Page 0 = Índice, Page 1 = Pilar 01 ... Page 10 = Pilar 10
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

    // Se arrastou pelo menos 24px na direção certa, empurra o ponto final além da dobra para o StPageFlip concluir a virada nativa; se foi toque rápido (< 6px), usa flipNext/flipPrev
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
        <span>Arraste pelas pontas ou bordas da página para folhear a revista</span>
      </div>

      {/* Palco da Revista Branca Aberta (2 páginas com divisória central e dobra real) */}
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl bg-[#191714] p-2.5 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)] ring-1 ring-[#C9A44C]/30 sm:p-6">
        <div
          ref={bookContainerRef}
          className="mx-auto w-full select-none"
          style={{ touchAction: 'pan-y' }}
        >
          {/* PÁGINA 1: ÍNDICE DO MÉTODO */}
          <div className="magazine-page relative overflow-hidden border-r border-[#E4DFD3] bg-[#FAF8F3] p-4 text-[#18181B] shadow-inner sm:p-7">
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-[#D8D1C2] pb-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.18em] text-[#9E7B2F] uppercase sm:text-[11px]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    Manual do Estudo Ativo
                  </span>
                  <span className="text-[10px] font-semibold text-[#716C62] sm:text-[11px]">
                    SUMÁRIO
                  </span>
                </div>

                <h3 className="mt-2.5 font-serif text-xl font-bold text-[#141416] sm:mt-3 sm:text-2xl">
                  Índice do Método
                </h3>
                <p className="mt-0.5 text-[11px] text-[#5E5A52] sm:text-xs">
                  Toque em um pilar ou arraste a página para folhear.
                </p>

                <div className="mt-2 grid grid-cols-1 gap-1 sm:mt-3 sm:gap-1.5">
                  {topics.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        goToTopic(idx);
                      }}
                      className="flex w-full cursor-pointer items-center justify-between rounded-md border border-[#E7E1D3] bg-white/85 px-2.5 py-0.5 text-left transition-colors hover:border-[#C9A44C] hover:bg-[#F5EFE0] sm:rounded-lg sm:px-3 sm:py-1.5"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <span className="text-[11px] font-extrabold text-[#9E7B2F] sm:text-xs">
                          {String(t.id).padStart(2, '0')}
                        </span>
                        <span className="truncate text-[11px] font-semibold text-[#1E1D1B] sm:text-[13px]">
                          {t.title}
                        </span>
                      </span>
                      <ChevronRight
                        className="h-3 w-3 shrink-0 text-[#9E7B2F]/70 sm:h-3.5 sm:w-3.5"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-2 flex items-center justify-center border-t border-[#E4DFD3] pt-2 text-[10px] text-[#7A7469] sm:text-[11px]">
                <span className="font-semibold">Pág. 01</span>
              </div>
            </div>
          </div>

          {/* PÁGINAS 2 A 11: OS 10 PILARES EM FOLHAS BRANCAS EDITORIAIS */}
          {topics.map((topic) => (
            <div
              key={topic.id}
              className="magazine-page relative overflow-hidden border-x border-[#E4DFD3] bg-[#FAF8F3] p-4 text-[#18181B] sm:p-7"
            >
              {/* Vinco sutil da lombada na borda */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/[0.06] to-transparent"
              />

              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-[#E4DFD3] pb-2.5">
                    <span className="inline-flex items-center rounded-full border border-[#C9A44C]/50 bg-[#F4EEDB] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.16em] text-[#8A6920] uppercase sm:px-3 sm:text-[11px]">
                      Pilar {String(topic.id).padStart(2, '0')} de{' '}
                      {String(topics.length).padStart(2, '0')}
                    </span>

                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C9A44C]/40 bg-[#F6F1E2] sm:h-10 sm:w-10">
                      <TopicIcon name={topic.icon} className="h-4 w-4 text-[#9E7B2F] sm:h-5 sm:w-5" />
                    </div>
                  </div>

                  <p className="mt-3 font-serif text-3xl font-bold text-[#E6DEC8] sm:mt-5 sm:text-4xl">
                    {String(topic.id).padStart(2, '0')}
                  </p>

                  <h3 className="mt-1 font-serif text-xl leading-snug font-bold text-[#141416] sm:mt-2 sm:text-2xl">
                    {topic.title}
                  </h3>

                  <p className="mt-2.5 text-xs leading-relaxed text-[#423F39] sm:mt-3 sm:text-base">
                    {topic.description}
                  </p>

                  <PillarIllustration topicId={topic.id} />

                  <div className="mt-3 rounded-xl border border-[#DFD5BC] bg-white px-3 py-2.5 shadow-sm sm:mt-4 sm:px-4 sm:py-3">
                    <p className="text-[10px] font-bold tracking-[0.18em] text-[#9E7B2F] uppercase sm:text-[11px]">
                      No Manual Completo
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#57534A] sm:text-xs">
                      Guia passo a passo com quadros visuais e aplicação direta na sua rotina de
                      estudos.
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-center border-t border-[#E4DFD3] pt-2 text-[10px] text-[#7A7469] sm:text-[11px]">
                  <span className="font-semibold">
                    Pág. {String(topic.id + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* PÁGINA 12: CONTRACAPA INTERNA PARA FECHAR O PAR DE PÁGINAS */}
          <div className="magazine-page relative overflow-hidden border-l border-[#E4DFD3] bg-[#F4F0E6] p-6 text-[#18181B] sm:p-8">
            <div className="flex h-full flex-col items-center justify-between text-center">
              <div className="w-full border-b border-[#DCD4C0] pb-3 text-right text-[11px] font-semibold text-[#7A7469]">
                FIM DA PRÉVIA
              </div>

              <div className="my-auto max-w-xs">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C9A44C]/45 bg-white shadow-sm">
                  <BookOpen className="h-7 w-7 text-[#9E7B2F]" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-bold text-[#141416]">
                  Pronto para aplicar o método completo?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#524E45]">
                  Adquira o manual digital em PDF e tenha acesso imediato às estratégias completas
                  de aprendizagem e memorização.
                </p>
                <a
                  href="#oferta"
                  className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#C9A44C] px-5 py-2.5 text-xs font-extrabold tracking-wide text-[#090909] uppercase transition-colors hover:bg-[#E5C76B]"
                >
                  Quero meu e-book
                </a>
              </div>

              <div className="w-full border-t border-[#DCD4C0] pt-3 text-[11px] text-[#7A7469]">
                Pág. 12 • Walter Santos
              </div>
            </div>
          </div>
        </div>

        {/* Zona tátil dedicada no canto inferior direito (ao lado do número da página) para arraste fluido */}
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
            className={`absolute right-3 bottom-3 z-30 flex h-9 items-center gap-1.5 rounded-tl-xl rounded-br-xl border border-[#C9A44C]/65 bg-gradient-to-tl from-[#E5C76B]/30 via-[#FAF4E4] to-[#FAF4E4] px-2.5 text-[11px] font-bold text-[#7B5D19] shadow-md select-none sm:right-6 sm:bottom-6 ${
              isGripping ? 'scale-95 cursor-grabbing ring-2 ring-[#C9A44C]' : 'cursor-grab'
            }`}
          >
            <Hand className="h-3.5 w-3.5 text-[#9E7B2F]" aria-hidden="true" />
            <span>Arraste</span>
            <ChevronRight className="h-3.5 w-3.5 text-[#9E7B2F]" aria-hidden="true" />
          </div>
        )}

        {/* Zona tátil dedicada no canto inferior esquerdo para voltar a página */}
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
            className={`absolute bottom-3 left-3 z-30 flex h-9 items-center gap-1 rounded-tr-xl rounded-bl-xl border border-[#C9A44C]/45 bg-[#FAF4E4]/95 px-2.5 text-[11px] font-semibold text-[#7B5D19] shadow-sm select-none sm:bottom-6 sm:left-6 ${
              isGripping ? 'scale-95 cursor-grabbing' : 'cursor-grab'
            }`}
          >
            <ChevronLeft className="h-3.5 w-3.5 text-[#9E7B2F]" aria-hidden="true" />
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

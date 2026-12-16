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

interface InteractiveTopicsBookProps {
  topics: LearningTopic[];
}

export function InteractiveTopicsBook({ topics }: InteractiveTopicsBookProps) {
  const bookContainerRef = useRef<HTMLDivElement | null>(null);
  const flipInstanceRef = useRef<PageFlip | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = topics.length + 2; // Page 0: Índice, Pages 1..10: Pilares, Page 11: Contracapa

  useEffect(() => {
    const container = bookContainerRef.current;
    if (!container) return;

    const pages = Array.from(container.querySelectorAll<HTMLElement>('.magazine-page'));
    if (pages.length === 0) return;

    const pageFlip = new PageFlip(container, {
      width: 460,
      height: 540,
      size: 'stretch',
      minWidth: 270,
      maxWidth: 500,
      minHeight: 370,
      maxHeight: 560,
      drawShadow: true,
      maxShadowOpacity: 0.45,
      flippingTime: 950,
      usePortrait: true,
      startZIndex: 10,
      autoSize: true,
      showCover: false,
      mobileScrollSupport: true,
      swipeDistance: 25,
      clickEventForward: true,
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

  return (
    <div className="mt-10">
      {/* Dica discreta de interação */}
      <div className="mb-4 flex items-center justify-center gap-2 text-xs font-medium text-[#E5C76B]">
        <Hand className="h-4 w-4" aria-hidden="true" />
        <span>Arraste pelas pontas ou bordas da página para folhear a revista</span>
      </div>

      {/* Palco da Revista Branca Aberta (2 páginas com divisória central e dobra real) */}
      <div className="relative mx-auto max-w-5xl rounded-2xl bg-[#191714] p-3 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)] ring-1 ring-[#C9A44C]/30 sm:p-6">
        <div
          ref={bookContainerRef}
          className="mx-auto w-full select-none"
          style={{ touchAction: 'pan-y' }}
        >
          {/* PÁGINA 1: ÍNDICE DO MÉTODO */}
          <div className="magazine-page relative overflow-hidden border-r border-[#E4DFD3] bg-[#FAF8F3] p-6 text-[#18181B] shadow-inner sm:p-8">
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-[#D8D1C2] pb-3">
                  <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#9E7B2F] uppercase">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    Manual do Estudo Ativo
                  </span>
                  <span className="text-[11px] font-semibold text-[#716C62]">SUMÁRIO</span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-bold text-[#141416]">
                  Índice do Método
                </h3>
                <p className="mt-1 text-xs text-[#5E5A52]">
                  Clique em qualquer pilar ou arraste a página para folhear.
                </p>

                <div className="mt-4 space-y-1.5">
                  {topics.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => goToTopic(idx)}
                      className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-[#E7E1D3] bg-white/80 px-3 py-1.5 text-left transition-colors hover:border-[#C9A44C] hover:bg-[#F5EFE0]"
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <span className="text-xs font-extrabold text-[#9E7B2F]">
                          {String(t.id).padStart(2, '0')}
                        </span>
                        <span className="truncate text-xs font-semibold text-[#1E1D1B] sm:text-[13px]">
                          {t.title}
                        </span>
                      </span>
                      <ChevronRight
                        className="h-3.5 w-3.5 shrink-0 text-[#9E7B2F]/70"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[#E4DFD3] pt-2.5 text-[11px] text-[#7A7469]">
                <span>Hackeando o Aprendizado</span>
                <span className="font-semibold">Pág. 01</span>
              </div>
            </div>
          </div>

          {/* PÁGINAS 2 A 11: OS 10 PILARES EM FOLHAS BRANCAS EDITORIAIS */}
          {topics.map((topic) => (
            <div
              key={topic.id}
              className="magazine-page relative overflow-hidden border-x border-[#E4DFD3] bg-[#FAF8F3] p-6 text-[#18181B] sm:p-8"
            >
              {/* Vinco sutil da lombada na borda */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/[0.06] to-transparent"
              />

              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-[#E4DFD3] pb-3">
                    <span className="inline-flex items-center rounded-full border border-[#C9A44C]/50 bg-[#F4EEDB] px-3 py-0.5 text-[11px] font-bold tracking-[0.16em] text-[#8A6920] uppercase">
                      Pilar {String(topic.id).padStart(2, '0')} de{' '}
                      {String(topics.length).padStart(2, '0')}
                    </span>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C9A44C]/40 bg-[#F6F1E2]">
                      <TopicIcon name={topic.icon} className="h-5 w-5 text-[#9E7B2F]" />
                    </div>
                  </div>

                  <p className="mt-6 font-serif text-4xl font-bold text-[#E6DEC8]">
                    {String(topic.id).padStart(2, '0')}
                  </p>

                  <h3 className="mt-2 font-serif text-2xl leading-snug font-bold text-[#141416] sm:text-3xl">
                    {topic.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#423F39] sm:text-base">
                    {topic.description}
                  </p>

                  <div className="mt-6 rounded-xl border border-[#DFD5BC] bg-white p-4 shadow-sm">
                    <p className="text-[11px] font-bold tracking-[0.18em] text-[#9E7B2F] uppercase">
                      No Manual Completo
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#57534A] sm:text-sm">
                      Guia passo a passo com quadros visuais e aplicação direta na sua rotina de
                      estudos.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E4DFD3] pt-3 text-[11px] text-[#7A7469]">
                  <span>Manual do Estudo Ativo</span>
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
      </div>

      {/* Controles complementares */}
      <div className="mx-auto mt-5 flex max-w-5xl items-center justify-between px-2">
        <button
          type="button"
          onClick={() => flipInstanceRef.current?.flipPrev('bottom')}
          disabled={currentPage === 0}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#C9A44C]/50 hover:text-[#E5C76B] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Página anterior</span>
        </button>

        <span className="text-xs font-medium text-[#B5B2A8]">
          Página {String(currentPage + 1).padStart(2, '0')} de {String(totalPages).padStart(2, '0')}
        </span>

        <button
          type="button"
          onClick={() => flipInstanceRef.current?.flipNext('bottom')}
          disabled={currentPage >= totalPages - 1}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#C9A44C]/50 bg-[#C9A44C]/15 px-3.5 py-2 text-xs font-semibold text-[#E5C76B] transition-colors hover:bg-[#C9A44C] hover:text-[#090909] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <span>Virar página</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

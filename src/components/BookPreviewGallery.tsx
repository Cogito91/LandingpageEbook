import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, Maximize2, RotateCw, X } from 'lucide-react';

import figEbbinghaus from '../assets/pages/fig-ebbinghaus.png';
import figFlashcard from '../assets/pages/fig-flashcard.png';
import figInterleaving from '../assets/pages/fig-interleaving.png';

interface BookFigurePreview {
  id: string;
  tag: string;
  title: string;
  caption: string;
  image: string;
}

const BOOK_FIGURES: BookFigurePreview[] = [
  {
    id: 'ebbinghaus',
    tag: 'Memória na Prática',
    title: 'Por que você esquece rápido — e como virar esse jogo',
    caption:
      'Veja na prática em quanto tempo o cérebro apaga o que você leu e o ponto exato de revisar para manter tudo vivo.',
    image: figEbbinghaus,
  },
  {
    id: 'flashcard',
    tag: 'Cartões Inteligentes',
    title: 'Como montar cartões que realmente gravam na memória',
    caption:
      'A diferença entre copiar resumos longos que dão sono e criar perguntas curtas que destravam a lembrança.',
    image: figFlashcard,
  },
  {
    id: 'interleaving',
    tag: 'Rotina Sem Cansaço',
    title: 'Por que alternar matérias faz você lembrar muito mais',
    caption:
      'Chega de travar 4 horas seguidas no mesmo assunto: veja como distribuir seus blocos para render o dobro.',
    image: figInterleaving,
  },
];

const DEMO_FLASHCARDS = [
  {
    id: 1,
    tag: 'Ilusão de Competência',
    front: 'Por que reler um texto grifado várias vezes costuma falhar na hora da prova?',
    back: 'Porque gera apenas familiaridade visual, sem forçar o cérebro a buscar a informação na memória.',
  },
  {
    id: 2,
    tag: 'Momento da Revisão',
    front: 'Qual é o instante mais eficiente para revisar um conteúdo recém-estudado?',
    back: 'Logo antes de a memória começar a apagar — quando o esforço leve fortalece a conexão neural.',
  },
  {
    id: 3,
    tag: 'Compreensão Real',
    front: 'O que acontece quando você tenta explicar um tema com suas próprias palavras?',
    back: 'Seu cérebro expõe lacunas ocultas na hora e consolida o raciocínio na memória duradoura.',
  },
] as const;

export function BookPreviewGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const swipeStartRef = useRef<{ active: boolean; x: number }>({ active: false, x: 0 });

  const currentFigure = BOOK_FIGURES[activeIndex];
  const currentCard = DEMO_FLASHCARDS[cardIndex];

  const switchFigure = (nextIdx: number) => {
    setActiveIndex((nextIdx + BOOK_FIGURES.length) % BOOK_FIGURES.length);
  };

  const switchCard = (nextIdx: number) => {
    const bounded = (nextIdx + DEMO_FLASHCARDS.length) % DEMO_FLASHCARDS.length;
    setIsFlipped(false);
    setCardIndex(bounded);
  };

  const onFigurePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartRef.current = { active: true, x: e.clientX };
  };

  const onFigurePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current.active) return;
    const dx = e.clientX - swipeStartRef.current.x;
    setDragOffsetX(Math.max(-90, Math.min(90, dx * 0.45)));
  };

  const onFigurePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current.active) return;
    const dx = e.clientX - swipeStartRef.current.x;
    swipeStartRef.current.active = false;
    setDragOffsetX(0);

    if (dx < -38) {
      switchFigure(activeIndex + 1);
    } else if (dx > 38) {
      switchFigure(activeIndex - 1);
    }
  };

  return (
    <section
      id="previas"
      className="reveal-section bg-[#090909] px-4 py-6 sm:px-6 sm:py-8"
    >
      <div className="mx-auto max-w-6xl rounded-3xl border-2 border-[#C9A44C]/35 bg-[#0D0D10]/90 px-4 py-10 shadow-[0_0_50px_-24px_rgba(201,164,76,0.2)] sm:px-8 sm:py-14">
        {/* Cabeçalho tocante e direto */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/30 bg-[#151515] px-3.5 py-1 text-xs font-semibold tracking-[0.2em] text-[#E5C76B] uppercase">
            <Eye className="h-3.5 w-3.5 text-[#E5C76B]" aria-hidden="true" />
            <span>Por dentro das páginas</span>
          </p>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            CHEGA DE LER E ESQUECER.{' '}
            <span className="gold-text-gradient">VEJA COMO FIXAR DE VERDADE.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#B5B2A8] sm:text-base">
            Quadros visuais feitos para você bater o olho, entender o porquê e aplicar no mesmo dia.
          </p>
        </div>

        {/* Layout mobile-first em coluna única centrada (otimizado para o polegar no celular) */}
        <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-6">
          {/* Carrossel interativo estilo Stories com arraste lateral + zoom */}
          <div className="rounded-3xl border-2 border-[#C9A44C]/45 bg-gradient-to-b from-[#17140E] to-[#111114] p-4 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.95)] sm:p-6">
            {/* Barras de progresso estilo story clicáveis */}
            <div className="grid grid-cols-3 gap-2">
              {BOOK_FIGURES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchFigure(idx)}
                  aria-label={`Ver prévia ${idx + 1}: ${item.tag}`}
                  className="group cursor-pointer py-1 text-left"
                >
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? 'w-full bg-[#E5C76B]'
                          : idx < activeIndex
                            ? 'w-full bg-[#C9A44C]/60'
                            : 'w-0 bg-transparent group-hover:w-1/2 group-hover:bg-white/30'
                      }`}
                    />
                  </div>
                  <span
                    className={`mt-1.5 block truncate text-[10px] font-bold tracking-wider uppercase sm:text-[11px] ${
                      idx === activeIndex ? 'text-[#E5C76B]' : 'text-[#8C8980]'
                    }`}
                  >
                    {item.tag}
                  </span>
                </button>
              ))}
            </div>

            {/* Palco arrastável da imagem */}
            <div
              onPointerDown={onFigurePointerDown}
              onPointerMove={onFigurePointerMove}
              onPointerUp={onFigurePointerUp}
              onPointerCancel={onFigurePointerUp}
              style={{ touchAction: 'pan-y' }}
              className="relative mt-4 overflow-hidden rounded-2xl border border-[#C9A44C]/25 bg-white p-2.5 select-none sm:p-4"
            >
              <img
                src={currentFigure.image}
                alt={currentFigure.title}
                draggable={false}
                style={{
                  transform: `translateX(${dragOffsetX}px)`,
                  transition: dragOffsetX === 0 ? 'transform 0.25s ease-out' : 'none',
                }}
                className="mx-auto max-h-[290px] w-full rounded-xl object-contain sm:max-h-[360px]"
              />

              {/* Setas rápidas nas laterais */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  switchFigure(activeIndex - 1);
                }}
                aria-label="Esquema anterior"
                className="absolute top-1/2 left-2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#C9A44C]/40 bg-[#090909]/80 text-[#E5C76B] backdrop-blur-sm transition-transform hover:scale-105"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  switchFigure(activeIndex + 1);
                }}
                aria-label="Próximo esquema"
                className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#C9A44C]/40 bg-[#090909]/80 text-[#E5C76B] backdrop-blur-sm transition-transform hover:scale-105"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {/* Botão de ampliar para leitura detalhada no celular */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsZoomed(true);
                }}
                aria-label="Ampliar imagem"
                className="absolute right-2.5 bottom-2.5 inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#C9A44C]/50 bg-[#090909]/85 px-2.5 py-1 text-[11px] font-semibold text-[#E5C76B] backdrop-blur-sm"
              >
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                <span>Ampliar</span>
              </button>
            </div>

            {/* Legenda humana e direta */}
            <div className="mt-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-white sm:text-lg">
                  {currentFigure.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#B5B2A8] sm:text-sm">
                  {currentFigure.caption}
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-[#C9A44C]/35 bg-[#C9A44C]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#E5C76B]">
                {activeIndex + 1}/{BOOK_FIGURES.length}
              </span>
            </div>
          </div>

          {/* Demonstração interativa com 3 Flashcards 3D */}
          <div className="rounded-2xl border-[3px] border-[#E5C76B]/75 bg-gradient-to-b from-[#1E180E] via-[#13110D] to-[#0D0D10] p-5 shadow-[0_0_42px_-10px_rgba(229,199,107,0.45)]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-serif text-xl font-bold text-white sm:text-2xl">
                  Flashcards
                </h3>
                <span className="mt-0.5 block text-xs font-bold tracking-[0.18em] text-[#E5C76B] uppercase">
                  Experimente na Prática
                </span>
              </div>
              <span className="rounded-full border border-[#C9A44C]/30 bg-[#C9A44C]/10 px-2 py-0.5 text-[10px] font-bold text-[#E5C76B]">
                {cardIndex + 1} / {DEMO_FLASHCARDS.length}
              </span>
            </div>

            {/* Pilha 3D de flashcards com giro 180° */}
            <div className="relative mt-3" style={{ perspective: '1200px' }}>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 top-2 -bottom-2 rounded-xl border-2 border-[#C9A44C]/35 bg-[#12100C]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-1.5 top-1 -bottom-1 rounded-xl border-2 border-[#C9A44C]/50 bg-[#0F0E0B]"
              />

              <button
                type="button"
                onClick={() => setIsFlipped((f) => !f)}
                className="relative block min-h-[168px] w-full cursor-pointer text-left"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {/* Frente do Card */}
                <div
                  className="flex min-h-[168px] w-full flex-col justify-between rounded-xl border-[3px] border-[#E5C76B] bg-gradient-to-br from-[#18140C] via-[#0E0D0A] to-[#09090B] p-4 shadow-[0_0_26px_-4px_rgba(229,199,107,0.42)]"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#B5B2A8]">
                    <span>{currentCard.tag}</span>
                    <span className="rounded bg-[#C9A44C]/20 px-2 py-0.5 text-[10px] font-bold text-[#E5C76B] uppercase">
                      Frente • Pergunta
                    </span>
                  </div>

                  <p className="my-2.5 text-sm leading-relaxed font-semibold text-white sm:text-base">
                    {currentCard.front}
                  </p>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5C76B]">
                    <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                    Toque para virar e testar
                  </span>
                </div>

                {/* Verso do Card */}
                <div
                  className="absolute inset-0 flex min-h-[168px] w-full flex-col justify-between rounded-xl border-[3px] border-[#1EE88A] bg-gradient-to-br from-[#101D17] via-[#0B100E] to-[#09090B] p-4 shadow-[0_0_26px_-4px_rgba(30,232,138,0.42)]"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#B5B2A8]">
                    <span>{currentCard.tag}</span>
                    <span className="rounded bg-[#1EE88A]/20 px-2 py-0.5 text-[10px] font-bold text-[#6FF5B5] uppercase">
                      Verso • Resposta
                    </span>
                  </div>

                  <p className="my-2.5 text-sm leading-relaxed font-medium text-[#F7F6F2] sm:text-base">
                    {currentCard.back}
                  </p>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6FF5B5]">
                    <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                    Toque para voltar à pergunta
                  </span>
                </div>
              </button>
            </div>

            {/* Navegação entre os 3 flashcards */}
            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => switchCard(cardIndex - 1)}
                aria-label="Flashcard anterior"
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/10 bg-[#0D0D0F] px-2.5 py-1.5 text-xs font-semibold text-[#B5B2A8] transition-colors hover:border-[#C9A44C]/50 hover:text-white"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Anterior</span>
              </button>

              <div className="flex items-center gap-1.5">
                {DEMO_FLASHCARDS.map((card, idx) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => switchCard(idx)}
                    aria-label={`Ir para flashcard ${idx + 1}`}
                    className={`h-2 cursor-pointer rounded-full transition-all ${
                      idx === cardIndex ? 'w-5 bg-[#E5C76B]' : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => switchCard(cardIndex + 1)}
                aria-label="Próximo flashcard"
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#C9A44C]/40 bg-[#C9A44C]/15 px-2.5 py-1.5 text-xs font-semibold text-[#E5C76B] transition-colors hover:bg-[#C9A44C] hover:text-[#090909]"
              >
                <span>Próximo</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Lightbox para leitura ampliada no celular */}
      {isZoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentFigure.title}
          onClick={() => setIsZoomed(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-2xl border-2 border-[#C9A44C]/50 bg-[#121215] p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="text-xs font-bold tracking-wider text-[#E5C76B] uppercase">
                {currentFigure.tag}
              </span>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                aria-label="Fechar ampliação"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-white hover:border-[#E5C76B]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <img
              src={currentFigure.image}
              alt={currentFigure.title}
              className="max-h-[75vh] w-full rounded-xl bg-white object-contain p-2"
            />
          </div>
        </div>
      )}
    </section>
  );
}

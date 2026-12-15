import { useState } from 'react';
import { Eye, RotateCw } from 'lucide-react';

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
    tag: 'Ciência da Memória',
    title: 'Curva do Esquecimento e Revisões',
    caption:
      'Esquema visual mostrando por que esquecemos rápido após estudar e como revisões programadas mantêm a retenção elevada.',
    image: figEbbinghaus,
  },
  {
    id: 'flashcard',
    tag: 'Evocação Ativa',
    title: 'Anatomia de um Bom Flashcard',
    caption:
      'Ilustração prática de como estruturar perguntas objetivas na frente e respostas diretas no verso sem cair em resumos longos.',
    image: figFlashcard,
  },
  {
    id: 'interleaving',
    tag: 'Gestão Cognitiva',
    title: 'Estudo em Blocos vs. Leitura Intercalada',
    caption:
      'Comparativo visual entre estudar horas seguidas da mesma matéria e alternar disciplinas para estimular conexões neurais.',
    image: figInterleaving,
  },
];

export function BookPreviewGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentFigure = BOOK_FIGURES[activeIndex];

  return (
    <section
      id="previas"
      className="reveal-section bg-[#090909] px-4 py-6 sm:px-6 sm:py-8"
    >
      <div className="mx-auto max-w-6xl rounded-3xl border-2 border-[#C9A44C]/35 bg-[#0D0D10]/90 px-5 py-12 shadow-[0_0_50px_-24px_rgba(201,164,76,0.2)] sm:px-8 sm:py-16">
        {/* Cabeçalho */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/30 bg-[#151515] px-3.5 py-1 text-xs font-semibold tracking-[0.2em] text-[#E5C76B] uppercase">
            <Eye className="h-3.5 w-3.5 text-[#E5C76B]" aria-hidden="true" />
            <span>Didática Visual</span>
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            CONCEITOS CIENTÍFICOS TRADUZIDOS EM{' '}
            <span className="gold-text-gradient">ESQUEMAS VISUAIS</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B5B2A8]">
            O manual combina explicação direta com ilustrações didáticas para facilitar o
            entendimento e acelerar a aplicação no seu dia a dia de estudos.
          </p>
        </div>

        {/* Grid: Figura em destaque + Seletor de 3 ilustrações e Mini-Flashcard */}
        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Quadro da Ilustração */}
          <div className="flex flex-col justify-between rounded-3xl border-2 border-[#C9A44C]/35 bg-[#141414] p-5 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.95)] sm:p-7 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold tracking-wider text-[#E5C76B] uppercase">
                Ilustração do Manual • {currentFigure.tag}
              </span>
              <span className="text-xs text-[#7E7B72]">
                {activeIndex + 1} / {BOOK_FIGURES.length}
              </span>
            </div>

            <div className="my-5 flex items-center justify-center overflow-hidden rounded-2xl bg-white p-3 sm:p-4">
              <img
                src={currentFigure.image}
                alt={currentFigure.title}
                draggable={false}
                className="max-h-[340px] w-auto select-none object-contain"
              />
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">{currentFigure.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#B5B2A8]">
                {currentFigure.caption}
              </p>
            </div>
          </div>

          {/* Seletor das 3 figuras + Demonstração rápida de Active Recall */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-2xl border-2 border-white/10 bg-[#121212] p-5">
              <p className="text-xs font-bold tracking-[0.18em] text-[#C9A44C] uppercase">
                Exemplos de esquemas do livro
              </p>

              <div className="mt-4 space-y-2.5">
                {BOOK_FIGURES.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`flex w-full cursor-pointer items-center gap-3.5 rounded-xl border p-3 text-left transition-all ${
                        isActive
                          ? 'border-[#C9A44C] bg-[#1C1810] shadow-[0_0_20px_rgba(201,164,76,0.16)]'
                          : 'border-white/[0.08] bg-[#0B0B0B] hover:border-white/25'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt=""
                        aria-hidden="true"
                        draggable={false}
                        loading="lazy"
                        className="h-12 w-16 shrink-0 select-none rounded bg-white object-contain p-0.5"
                      />
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold tracking-wider text-[#E5C76B] uppercase">
                          {item.tag}
                        </span>
                        <span className="mt-0.5 block text-sm font-semibold text-white">
                          {item.title}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Demonstração rápida de Active Recall */}
            <div className="rounded-2xl border-2 border-[#C9A44C]/30 bg-gradient-to-b from-[#17140D] to-[#111111] p-5">
              <span className="text-xs font-bold tracking-[0.18em] text-[#E5C76B] uppercase">
                Experimente a Evocação Ativa
              </span>

              <button
                type="button"
                onClick={() => setIsFlipped((f) => !f)}
                className="mt-3 flex min-h-[155px] w-full cursor-pointer flex-col justify-between rounded-xl border border-white/15 bg-[#090909] p-4 text-left transition-all hover:border-[#E5C76B]"
              >
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#B5B2A8]">
                  <span>Conceito-chave</span>
                  <span
                    className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                      isFlipped
                        ? 'bg-[#1EE88A]/20 text-[#6FF5B5]'
                        : 'bg-[#C9A44C]/20 text-[#E5C76B]'
                    }`}
                  >
                    {isFlipped ? 'Verso • Resposta' : 'Frente • Pergunta'}
                  </span>
                </div>

                <p className="my-2.5 text-sm leading-relaxed font-semibold text-white">
                  {!isFlipped
                    ? 'Por que reler um texto grifado várias vezes costuma falhar na hora da prova?'
                    : 'Porque gera apenas familiaridade visual (Ilusão de Competência), sem forçar o cérebro a buscar a informação na memória.'}
                </p>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5C76B]">
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  {isFlipped ? 'Voltar para a pergunta' : 'Clique para virar o cartão'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

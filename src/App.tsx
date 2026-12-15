import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  BookOpen,
  Brain,
  Calendar,
  Check,
  Compass,
  Database,
  FileText,
  Laptop,
  LayoutGrid,
  Lock,
  Repeat,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
  Target,
  X,
  Zap,
} from 'lucide-react';
import {
  BENEFITS,
  FAQ_ITEMS,
  HERO_DIFFERENTIALS,
  LEARNING_TOPICS,
  PASSIVE_VS_ACTIVE,
  PURCHASE_FLOW,
  type LearningTopic,
} from './data/content';
import { PRODUCT_CONFIG, formatProductPrice } from './config/product';
import { initTracking } from './lib/tracking';
import { NeuralCanvas } from './components/NeuralCanvas';
import { BrainNeuralArt } from './components/BrainNeuralArt';
import { BookMockup3D } from './components/BookMockup3D';
import { CheckoutButton } from './components/CheckoutButton';
import { FaqAccordion } from './components/FaqAccordion';
import { LegalModal, type ModalKind } from './components/LegalModal';
import { BrainExplorer3D } from './components/BrainExplorer3D';
import { BookPreviewGallery } from './components/BookPreviewGallery';
import { SynapseBridge } from './components/SynapseBridge';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function TopicIcon({ name }: { name: LearningTopic['icon'] }) {
  const cls = 'h-5 w-5 text-[#E5C76B]';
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

export function App() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [coverSide, setCoverSide] = useState<'front' | 'back'>('front');
  const [activeModal, setActiveModal] = useState<ModalKind>(null);

  const formattedPrice = formatProductPrice(PRODUCT_CONFIG.price);

  useEffect(() => {
    initTracking();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-stagger', {
          y: 24,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-book-reveal', {
          y: 28,
          opacity: 0,
          duration: 1,
          delay: 0.2,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
          gsap.from(section, {
            y: 28,
            opacity: 0,
            duration: 0.75,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 84%',
              once: true,
            },
          });
        });

        gsap.from('.topic-card', {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.topics-grid',
            start: 'top 82%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const handlePendingCheckout = () => {
    setActiveModal('checkout-pending');
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#090909] text-[#F7F6F2]">
      {/* Header minimalista */}
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#090909]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#topo" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#C9A44C]/40 bg-[#C9A44C]/10">
              <Brain className="h-4 w-4 text-[#E5C76B]" aria-hidden="true" />
            </span>
            <span className="text-sm font-bold tracking-wide text-white sm:text-base">
              Manual do <span className="text-[#C9A44C]">Estudo Ativo</span>
            </span>
          </a>

          <nav aria-label="Navegação principal" className="hidden items-center gap-7 text-sm text-[#B5B2A8] md:flex">
            <a href="#neurociencia-3d" className="transition-colors hover:text-white">
              Cérebro 3D
            </a>
            <a href="#conteudo" className="transition-colors hover:text-white">
              Conteúdo
            </a>
            <a href="#previas" className="transition-colors hover:text-white">
              Por Dentro do Livro
            </a>
            <a href="#oferta" className="transition-colors hover:text-white">
              Adquirir
            </a>
            <a href="#faq" className="transition-colors hover:text-white">
              Dúvidas
            </a>
          </nav>

          <a
            href="#oferta"
            className="rounded-md border border-[#C9A44C]/60 bg-[#C9A44C]/10 px-4 py-2 text-xs font-bold tracking-wider text-[#E5C76B] uppercase transition-colors hover:bg-[#C9A44C] hover:text-[#090909]"
          >
            Comprar E-book
          </a>
        </div>
      </header>

      <main id="topo">
        {/* 1. PRIMEIRA DOBRA — HERO SECTION */}
        <section className="relative overflow-hidden px-4 pt-6 pb-6 sm:px-6 sm:pt-8 sm:pb-8">
          <NeuralCanvas />

          {/* Brilho radial dourado sutil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-1/4 h-[520px] w-[520px] -translate-y-1/3 rounded-full bg-[radial-gradient(circle,rgba(201,164,76,0.14)_0%,transparent_70%)] blur-3xl"
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 rounded-3xl border-2 border-[#C9A44C]/35 bg-[#0D0D10]/80 px-5 py-10 shadow-[0_0_50px_-24px_rgba(201,164,76,0.2)] sm:px-8 sm:py-14 lg:grid-cols-12 lg:gap-10">
            {/* Coluna esquerda: Copy principal */}
            <div className="lg:col-span-7">
              <p className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/30 bg-[#141414] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#E5C76B] uppercase">
                <span>Manual do Estudo Ativo</span>
                <span className="text-[#C9A44C]/50">•</span>
                <span>Hackeando o Aprendizado</span>
              </p>

              <h1 className="hero-stagger mt-6 text-4xl leading-[1.06] font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                APRENDA MAIS.{' '}
                <span className="gold-text-gradient block sm:inline">EM MENOS TEMPO.</span>
              </h1>

              <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-[#B5B2A8] sm:text-lg">
                Descubra como estudar de forma inteligente com estratégias fundamentadas na
                neurociência.
              </p>

              {/* 3 Diferenciais */}
              <ul className="hero-stagger mt-7 space-y-3">
                {HERO_DIFFERENTIALS.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-medium text-[#F7F6F2] sm:text-base">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#C9A44C]/40 bg-[#C9A44C]/10">
                      <Check className="h-3.5 w-3.5 text-[#E5C76B]" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Principal */}
              <div className="hero-stagger mt-9 flex flex-col items-start gap-3">
                <CheckoutButton placement="hero" onPendingCheckout={handlePendingCheckout} />
                <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-[#B5B2A8]">
                  <span>Acesso digital</span>
                  <span aria-hidden="true" className="text-[#C9A44C]">|</span>
                  <span>Formato PDF</span>
                  <span aria-hidden="true" className="text-[#C9A44C]">|</span>
                  <span>Pagamento seguro</span>
                </p>
              </div>
            </div>

            {/* Coluna direita: Cérebro com conexões douradas + Capa 3D original */}
            <div className="hero-book-reveal relative flex items-center justify-center lg:col-span-5">
              <BrainNeuralArt className="pointer-events-none absolute -top-10 -right-8 h-[340px] w-[340px] opacity-45 sm:h-[400px] sm:w-[400px]" />
              <BookMockup3D variant="front" size="hero" className="relative z-10 py-4" />
            </div>
          </div>
        </section>

        <SynapseBridge variant={0} />

        {/* 2. SEÇÃO — O PROBLEMA */}
        <section id="problema" className="reveal-section bg-[#090909] px-4 py-6 sm:px-6 sm:py-8">
          <div className="mx-auto max-w-6xl rounded-3xl border-2 border-[#C9A44C]/35 bg-[#0D0D10]/90 px-5 py-12 shadow-[0_0_50px_-24px_rgba(201,164,76,0.2)] sm:px-8 sm:py-16">
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-serif text-sm font-semibold tracking-[0.22em] text-[#C9A44C] uppercase">
                O Diagnóstico
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                ESTUDAR POR HORAS NÃO SIGNIFICA APRENDER.
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#B5B2A8] sm:text-lg">
                <p>
                  Você se dedica, lê, assiste a aulas e tenta memorizar conteúdos, mas sente que
                  esquece boa parte do que estudou?
                </p>
                <p className="font-medium text-[#F7F6F2]">
                  O problema pode estar na maneira como você aprende.
                </p>
                <p>
                  Estudar de forma passiva nem sempre produz os resultados esperados. É possível
                  desenvolver estratégias mais eficientes, utilizando conhecimentos sobre memória,
                  atenção e aprendizagem.
                </p>
              </div>
            </div>

            {/* Comparativo Visual: Estudo Passivo vs Estudo Ativo */}
            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              {/* Estudo Passivo */}
              <div className="rounded-2xl border-2 border-white/10 bg-[#151515] p-7 sm:p-8">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-xs font-semibold tracking-[0.18em] text-[#B5B2A8] uppercase">
                      Modelo tradicional
                    </span>
                    <h3 className="mt-1 text-2xl font-bold text-white">
                      {PASSIVE_VS_ACTIVE.passive.label}
                    </h3>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-[#B5B2A8]">
                    <X className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-4 text-sm text-[#B5B2A8]">{PASSIVE_VS_ACTIVE.passive.summary}</p>
                <ul className="mt-6 space-y-3.5">
                  {PASSIVE_VS_ACTIVE.passive.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-[#B5B2A8] sm:text-base">
                      <X className="mt-1 h-4 w-4 shrink-0 text-white/40" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Estudo Ativo */}
              <div className="relative rounded-2xl border-2 border-[#C9A44C]/45 bg-gradient-to-b from-[#1A1710] to-[#121212] p-7 shadow-[0_20px_50px_-24px_rgba(201,164,76,0.35)] sm:p-8">
                <div className="flex items-center justify-between border-b border-[#C9A44C]/25 pb-4">
                  <div>
                    <span className="text-xs font-semibold tracking-[0.18em] text-[#E5C76B] uppercase">
                      Baseado em neurociência
                    </span>
                    <h3 className="mt-1 text-2xl font-bold text-white">
                      {PASSIVE_VS_ACTIVE.active.label}
                    </h3>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A44C]/40 bg-[#C9A44C]/15 text-[#E5C76B]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-4 text-sm text-[#E5C76B]/90">{PASSIVE_VS_ACTIVE.active.summary}</p>
                <ul className="mt-6 space-y-3.5">
                  {PASSIVE_VS_ACTIVE.active.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-[#F7F6F2] sm:text-base">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#E5C76B]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <SynapseBridge variant={1} />

        {/* SIMULAÇÃO NEURAL INTERATIVA 3D */}
        <BrainExplorer3D />

        <SynapseBridge variant={2} />

        {/* 3. SEÇÃO — O QUE VOCÊ VAI APRENDER */}
        <section id="conteudo" className="bg-[#090909] px-4 py-6 sm:px-6 sm:py-8">
          <div className="mx-auto max-w-6xl rounded-3xl border-2 border-[#C9A44C]/35 bg-[#0D0D10]/90 px-5 py-12 shadow-[0_0_50px_-24px_rgba(201,164,76,0.2)] sm:px-8 sm:py-16">
            <div className="reveal-section max-w-2xl">
              <p className="font-serif text-sm font-semibold tracking-[0.22em] text-[#C9A44C] uppercase">
                Conteúdo do Manual
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                UM NOVO MÉTODO PARA APRENDER.
              </h2>
              <p className="mt-4 text-base text-[#B5B2A8]">
                Dez pilares práticos organizados de forma progressiva — da ciência da memória à
                construção de hábitos reais de estudo.
              </p>
            </div>

            <div className="topics-grid mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
              {LEARNING_TOPICS.map((topic) => (
                <article
                  key={topic.id}
                  className="topic-card group flex items-start gap-4 rounded-xl border border-white/[0.08] bg-[#121212] p-6 transition-colors hover:border-[#C9A44C]/45 hover:bg-[#161512]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#C9A44C]/30 bg-[#C9A44C]/10 transition-colors group-hover:bg-[#C9A44C]/20">
                    <TopicIcon name={topic.icon} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-bold tracking-widest text-[#C9A44C]">
                        {String(topic.id).padStart(2, '0')}
                      </span>
                      <h3 className="text-base font-bold text-white sm:text-lg">{topic.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#B5B2A8]">
                      {topic.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SynapseBridge variant={3} />

        {/* PRÉVIAS REAIS POR DENTRO DO MANUAL + FLASHCARD INTERATIVO */}
        <BookPreviewGallery />

        <SynapseBridge variant={4} />

        {/* 4. SEÇÃO — APRESENTAÇÃO DO PRODUTO */}
        <section className="reveal-section bg-[#090909] px-4 py-6 sm:px-6 sm:py-8">
          <div className="mx-auto grid max-w-6xl items-center gap-12 rounded-3xl border-2 border-[#C9A44C]/35 bg-[#0D0D10]/90 px-5 py-12 shadow-[0_0_50px_-24px_rgba(201,164,76,0.2)] sm:px-8 sm:py-16 lg:grid-cols-12">
            {/* Mockup 3D com alternância frente/verso da capa original */}
            <div className="flex flex-col items-center lg:col-span-5">
              <BookMockup3D variant={coverSide} size="showcase" />
              <div className="mt-8 inline-flex rounded-lg border border-white/10 bg-[#151515] p-1">
                <button
                  type="button"
                  onClick={() => setCoverSide('front')}
                  className={`cursor-pointer rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
                    coverSide === 'front'
                      ? 'bg-[#C9A44C] text-[#090909]'
                      : 'text-[#B5B2A8] hover:text-white'
                  }`}
                >
                  Capa Oficial
                </button>
                <button
                  type="button"
                  onClick={() => setCoverSide('back')}
                  className={`cursor-pointer rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
                    coverSide === 'back'
                      ? 'bg-[#C9A44C] text-[#090909]'
                      : 'text-[#B5B2A8] hover:text-white'
                  }`}
                >
                  Contracapa
                </button>
              </div>
            </div>

            {/* Detalhes do Produto e Leitura */}
            <div className="lg:col-span-7">
              <p className="font-serif text-sm font-semibold tracking-[0.22em] text-[#C9A44C] uppercase">
                Apresentação do Produto
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {PRODUCT_CONFIG.title}
              </h2>
              <p className="mt-1 font-serif text-xl italic text-[#E5C76B]">
                {PRODUCT_CONFIG.subtitle} — {PRODUCT_CONFIG.promise}
              </p>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#B5B2A8]">
                <p>
                  O <strong className="text-white">Manual do Estudo Ativo</strong> foi desenvolvido
                  para quem deseja transformar sua maneira de estudar, compreender melhor os
                  processos de aprendizagem e utilizar estratégias que favoreçam a memorização e a
                  construção do conhecimento.
                </p>
                <p className="text-lg font-semibold text-[#F7F6F2]">
                  Não se trata apenas de estudar mais, mas de aprender melhor.
                </p>
              </div>

              {/* Especificações de leitura (Seção 9 do briefing) */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#141414] p-4">
                  <div className="flex items-center gap-2.5 text-sm font-bold text-white">
                    <FileText className="h-4 w-4 text-[#C9A44C]" aria-hidden="true" />
                    <span>Formato Digital PDF ({PRODUCT_CONFIG.pagesCount} páginas)</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B5B2A8]">
                    Leitura simples em celular, tablet ou computador com qualquer leitor de PDF
                    padrão.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#141414] p-4">
                  <div className="flex items-center gap-2.5 text-sm font-bold text-white">
                    <Tablet className="h-4 w-4 text-[#C9A44C]" aria-hidden="true" />
                    <span>Compatível com Kindle</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B5B2A8]">
                    Envie o PDF para seu Kindle respeitando as características do formato (edição
                    EPUB prevista futuramente).
                  </p>
                </div>
              </div>

              {/* Sobre o Autor (fatos verificados do livro) */}
              <div className="mt-8 rounded-xl border border-[#C9A44C]/25 bg-[#141310] p-5">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#C9A44C] uppercase">
                  Sobre o Autor
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#B5B2A8]">
                  <strong className="text-white">{PRODUCT_CONFIG.author}</strong> é professor há
                  mais de uma década, formador de professores, especialista em Neuroeducação e
                  Educação 4.0 e pesquisador independente nas áreas de neurociência, memória e
                  aprendizagem.
                </p>
              </div>
            </div>
          </div>
        </section>

        <SynapseBridge variant={5} />

        {/* 5. SEÇÃO — BENEFÍCIOS */}
        <section className="reveal-section bg-[#090909] px-4 py-6 sm:px-6 sm:py-8">
          <div className="mx-auto max-w-6xl rounded-3xl border-2 border-[#C9A44C]/35 bg-[#0D0D10]/90 px-5 py-12 shadow-[0_0_50px_-24px_rgba(201,164,76,0.2)] sm:px-8 sm:py-16">
            <div className="max-w-2xl">
              <p className="font-serif text-sm font-semibold tracking-[0.22em] text-[#C9A44C] uppercase">
                Transformação Prática
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                INVISTA NA SUA MANEIRA DE APRENDER.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {BENEFITS.map((benefit) => (
                <div
                  key={benefit.number}
                  className="flex flex-col justify-between rounded-2xl border-2 border-white/[0.08] bg-[#121212] p-6 transition-colors hover:border-[#C9A44C]/40"
                >
                  <div>
                    <span className="font-serif text-3xl font-bold text-[#C9A44C]">
                      {benefit.number}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-white">{benefit.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#B5B2A8]">
                      {benefit.description}
                    </p>
                  </div>
                  <div className="gold-hairline mt-6" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <SynapseBridge variant={6} />

        {/* 6. SEÇÃO — OFERTA, COMPRA E AUTOMAÇÃO DA VENDA */}
        <section
          id="oferta"
          className="reveal-section bg-[#090909] px-4 py-6 sm:px-6 sm:py-8"
        >
          <div className="mx-auto max-w-5xl">
            <div className="overflow-hidden rounded-3xl border-2 border-[#C9A44C]/40 bg-[#121212] shadow-[0_30px_80px_-24px_rgba(201,164,76,0.28)]">
              <div className="grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
                <div className="flex justify-center lg:col-span-5">
                  <BookMockup3D variant="front" size="compact" />
                </div>

                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#E5C76B] uppercase">
                    Edição Digital Oficial
                  </p>
                  <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                    {PRODUCT_CONFIG.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#B5B2A8] sm:text-base">
                    {PRODUCT_CONFIG.subtitle}: {PRODUCT_CONFIG.promise}. Acesso digital em PDF com
                    entrega automatizada após confirmação do pagamento.
                  </p>

                  {/* Preço configurável — nunca inventar valores fictícios */}
                  <div className="mt-6 rounded-xl border border-white/10 bg-[#090909]/80 p-5">
                    {formattedPrice ? (
                      <div>
                        <span className="text-xs font-medium tracking-wider text-[#B5B2A8] uppercase">
                          Investimento
                        </span>
                        <p className="mt-1 text-4xl font-extrabold text-[#E5C76B]">
                          {formattedPrice}
                        </p>
                      </div>
                    ) : (
                      <div>
                        <span className="text-xs font-medium tracking-wider text-[#C9A44C] uppercase">
                          Preço configurável
                        </span>
                        <p className="mt-1 text-lg font-bold text-white">
                          {PRODUCT_CONFIG.pricePendingLabel}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-7 flex flex-col gap-3">
                    <CheckoutButton
                      placement="offer"
                      className="w-full sm:w-auto"
                      onPendingCheckout={handlePendingCheckout}
                    />
                    <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#B5B2A8]">
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4 text-[#C9A44C]" aria-hidden="true" />
                        Checkout seguro via {PRODUCT_CONFIG.checkoutPlatformName}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Smartphone className="h-4 w-4 text-[#C9A44C]" aria-hidden="true" />
                        Celular, PC e Kindle
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Lock className="h-4 w-4 text-[#C9A44C]" aria-hidden="true" />
                        DRM Social (marca d’água do comprador)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Fluxo automatizado da compra */}
              <div className="border-t border-white/10 bg-[#0B0B0B] px-7 py-6 sm:px-10">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#C9A44C] uppercase">
                  Como funciona a entrega automática
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {PURCHASE_FLOW.map((item) => (
                    <div key={item.step} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#C9A44C]/50 text-xs font-bold text-[#E5C76B]">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">{item.title}</p>
                        <p className="mt-0.5 text-xs text-[#B5B2A8]">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <SynapseBridge variant={7} />

        {/* 7. SEÇÃO — PERGUNTAS FREQUENTES */}
        <section id="faq" className="reveal-section bg-[#090909] px-4 py-6 sm:px-6 sm:py-8">
          <div className="mx-auto max-w-4xl rounded-3xl border-2 border-[#C9A44C]/35 bg-[#0D0D10]/90 px-5 py-12 shadow-[0_0_50px_-24px_rgba(201,164,76,0.2)] sm:px-8 sm:py-16">
            <div className="text-center">
              <p className="font-serif text-sm font-semibold tracking-[0.22em] text-[#C9A44C] uppercase">
                Tire suas dúvidas
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Perguntas Frequentes
              </h2>
            </div>

            <div className="mt-12">
              <FaqAccordion items={FAQ_ITEMS} />
            </div>

            <div className="mt-14 text-center">
              <p className="font-serif text-xl italic text-[#E5C76B]">
                Não estude apenas mais. Aprenda de maneira mais inteligente.
              </p>
              <div className="mt-6 flex justify-center">
                <CheckoutButton placement="faq_bottom" onPendingCheckout={handlePendingCheckout} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. RODAPÉ */}
      <footer className="border-t border-white/10 bg-[#070707] py-12 text-sm text-[#B5B2A8]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <div className="max-w-md">
              <div className="flex items-center gap-2.5 text-white">
                <BookOpen className="h-4 w-4 text-[#C9A44C]" aria-hidden="true" />
                <span className="font-bold">
                  {PRODUCT_CONFIG.title} — {PRODUCT_CONFIG.subtitle}
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#7E7B72]">
                Copyright © {PRODUCT_CONFIG.editionYear} {PRODUCT_CONFIG.author}. Todos os direitos
                reservados. É proibida a reprodução, revenda ou distribuição não autorizada deste
                material por qualquer meio, sujeita às penalidades previstas na legislação de
                direitos autorais.
              </p>
            </div>

            <div className="flex flex-col gap-3 text-xs sm:items-end">
              <div className="flex flex-wrap gap-5">
                <button
                  type="button"
                  onClick={() => setActiveModal('privacy')}
                  className="cursor-pointer text-[#B5B2A8] underline-offset-4 transition-colors hover:text-[#E5C76B] hover:underline"
                >
                  Política de Privacidade
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModal('terms')}
                  className="cursor-pointer text-[#B5B2A8] underline-offset-4 transition-colors hover:text-[#E5C76B] hover:underline"
                >
                  Termos de Uso
                </button>
              </div>
              <p className="text-[#7E7B72]">
                Contato:{' '}
                {PRODUCT_CONFIG.contactEmail ? (
                  <a
                    href={`mailto:${PRODUCT_CONFIG.contactEmail}`}
                    className="text-[#B5B2A8] hover:text-white"
                  >
                    {PRODUCT_CONFIG.contactEmail}
                  </a>
                ) : (
                  <span>A definir em src/config/product.ts</span>
                )}
              </p>
            </div>
          </div>
        </div>
      </footer>

      <LegalModal activeModal={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  );
}

export default App;

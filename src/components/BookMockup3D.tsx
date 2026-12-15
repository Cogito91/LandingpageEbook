import frontCover from '../assets/capa-frente.jpg';
import backCover from '../assets/capa-verso.jpg';

interface BookMockup3DProps {
  variant?: 'front' | 'back';
  size?: 'hero' | 'showcase' | 'compact';
  className?: string;
}

const SIZE_CLASSES = {
  hero: 'w-[250px] sm:w-[290px] lg:w-[330px]',
  showcase: 'w-[240px] sm:w-[280px] lg:w-[310px]',
  compact: 'w-[180px] sm:w-[210px]',
} as const;

export function BookMockup3D({
  variant = 'front',
  size = 'hero',
  className = '',
}: BookMockup3DProps) {
  const imageSrc = variant === 'front' ? frontCover : backCover;
  const altText =
    variant === 'front'
      ? 'Capa oficial do e-book Manual do Estudo Ativo — Hackeando o Aprendizado, de Walter Santos'
      : 'Contracapa oficial do e-book Manual do Estudo Ativo, de Walter Santos';

  return (
    <div className={`book-stage relative flex items-center justify-center ${className}`}>
      {/* Iluminação dourada discreta atrás do livro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(201,164,76,0.24)_0%,rgba(201,164,76,0.06)_48%,transparent_72%)] blur-2xl"
      />

      <div className={`book-3d relative ${SIZE_CLASSES[size]}`}>
        {/* Lombada 3D */}
        <div className="book-spine rounded-l-sm" aria-hidden="true" />
        {/* Corte lateral das páginas */}
        <div className="book-pages-edge" aria-hidden="true" />

        {/* Capa original */}
        <div className="relative overflow-hidden rounded-r-md rounded-l-[2px] border border-[#C9A44C]/35 bg-[#090909] shadow-[0_28px_60px_-15px_rgba(0,0,0,0.95),0_0_40px_-12px_rgba(201,164,76,0.28)]">
          <img
            src={imageSrc}
            alt={altText}
            loading={size === 'hero' ? 'eager' : 'lazy'}
            className="block h-auto w-full select-none object-cover"
          />
          {/* Reflexo sutil de acabamento editorial */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.08]"
          />
        </div>
      </div>
    </div>
  );
}

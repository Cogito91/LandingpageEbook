import { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PathwaySpec {
  d: string;
  color: string;
  sparkColor: string;
  speed: number;
  delay: number;
  width: number;
}

// Versão 1: Feixes sinápticos simétricos conectando diretamente a borda inferior à borda superior
const BASE_PATHWAYS: PathwaySpec[] = [
  {
    d: 'M 600 0 C 600 38, 280 62, 270 110',
    color: '#E5C76B',
    sparkColor: '#FFF6D6',
    speed: 0.46,
    delay: 0.0,
    width: 1.55,
  },
  {
    d: 'M 600 0 C 600 42, 600 68, 600 110',
    color: '#FFE082',
    sparkColor: '#FFF9E6',
    speed: 0.54,
    delay: 0.12,
    width: 1.8,
  },
  {
    d: 'M 600 0 C 600 38, 920 62, 930 110',
    color: '#E5C76B',
    sparkColor: '#FFF6D6',
    speed: 0.46,
    delay: 0.24,
    width: 1.55,
  },
  {
    d: 'M 370 0 C 378 40, 448 64, 440 110',
    color: '#C9A44C',
    sparkColor: '#FFF1C2',
    speed: 0.5,
    delay: 0.36,
    width: 1.4,
  },
  {
    d: 'M 830 0 C 822 40, 752 64, 760 110',
    color: '#C9A44C',
    sparkColor: '#FFF1C2',
    speed: 0.5,
    delay: 0.48,
    width: 1.4,
  },
  // Sinapses cruzadas na chegada à borda do bloco inferior
  {
    d: 'M 270 110 C 365 86, 490 90, 600 110',
    color: '#F5B942',
    sparkColor: '#FFF6D6',
    speed: 0.42,
    delay: 0.62,
    width: 1.25,
  },
  {
    d: 'M 930 110 C 835 86, 710 90, 600 110',
    color: '#F5B942',
    sparkColor: '#FFF6D6',
    speed: 0.42,
    delay: 0.72,
    width: 1.25,
  },
];

interface SynapseBridgeProps {
  variant?: number;
}

export function SynapseBridge({ variant = 0 }: SynapseBridgeProps) {
  const uid = useId().replace(/:/g, '');
  const rootRef = useRef<HTMLDivElement | null>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const sparkRefs = useRef<(SVGCircleElement | null)[]>([]);
  const tailRefs = useRef<(SVGCircleElement | null)[]>([]);
  const endNodeRefs = useRef<(SVGCircleElement | null)[]>([]);

  const flipX = variant % 2 === 1;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lengths = pathRefs.current.map((p) => (p ? p.getTotalLength() : 160));

    // Set up dasharray for scroll-linked drawing
    pathRefs.current.forEach((p, idx) => {
      if (!p) return;
      const len = lengths[idx];
      if (prefersReducedMotion) {
        p.style.strokeDasharray = 'none';
        p.style.strokeDashoffset = '0';
      } else {
        p.style.strokeDasharray = `${len}`;
        p.style.strokeDashoffset = `${len}`;
      }
    });

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        pathRefs.current.forEach((p, idx) => {
          if (!p) return;
          gsap.to(p, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top 92%',
              end: 'bottom 35%',
              scrub: 0.55,
            },
            delay: (idx % 3) * 0.04,
          });
        });
      }
    }, rootRef);

    // Animate racing synaptic sparks only while bridge is visible
    let isVisible = false;
    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
      },
      { rootMargin: '80px 0px' }
    );
    observer.observe(root);

    const startTime = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (!isVisible || prefersReducedMotion) return;

      const t = (now - startTime) * 0.001;
      for (let i = 0; i < BASE_PATHWAYS.length; i++) {
        const pathEl = pathRefs.current[i];
        const sparkEl = sparkRefs.current[i];
        const tailEl = tailRefs.current[i];
        const endEl = endNodeRefs.current[i];
        if (!pathEl || !sparkEl) continue;

        const len = lengths[i];
        const spec = BASE_PATHWAYS[i];
        const prog = (t * spec.speed + spec.delay + variant * 0.17) % 1;
        const pt = pathEl.getPointAtLength(prog * len);

        sparkEl.setAttribute('cx', pt.x.toFixed(1));
        sparkEl.setAttribute('cy', pt.y.toFixed(1));
        const fade = Math.sin(prog * Math.PI);
        sparkEl.setAttribute('opacity', (0.25 + fade * 0.75).toFixed(2));

        if (tailEl) {
          const tailProg = Math.max(0, prog - 0.06);
          const tPt = pathEl.getPointAtLength(tailProg * len);
          tailEl.setAttribute('cx', tPt.x.toFixed(1));
          tailEl.setAttribute('cy', tPt.y.toFixed(1));
          tailEl.setAttribute('opacity', (fade * 0.45).toFixed(2));
        }

        if (endEl) {
          const burst = prog > 0.82 ? (1 - (prog - 0.82) / 0.18) * 1.0 : 0.28;
          endEl.setAttribute('opacity', burst.toFixed(2));
          endEl.setAttribute('r', (prog > 0.82 ? 6.2 : 3.2).toFixed(1));
        }
      }
    };

    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      ctx.revert();
    };
  }, [variant]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none relative z-20 -my-6 h-12 w-full overflow-visible sm:-my-8 sm:h-16"
    >
      <div className="mx-auto h-full max-w-6xl px-2 sm:px-6">
        <svg
          viewBox="0 0 1200 110"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
          style={{ transform: flipX ? 'scaleX(-1)' : undefined }}
        >
          <defs>
            <filter id={`syn-glow-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {BASE_PATHWAYS.map((pw, idx) => (
            <g key={idx}>
              {/* Subtle base guide */}
              <path
                d={pw.d}
                fill="none"
                stroke={pw.color}
                strokeWidth={pw.width * 0.65}
                strokeOpacity={0.1}
              />
              {/* Scroll-drawn active filament */}
              <path
                ref={(el) => {
                  pathRefs.current[idx] = el;
                }}
                d={pw.d}
                fill="none"
                stroke={pw.color}
                strokeWidth={pw.width}
                strokeOpacity={0.48}
                strokeLinecap="round"
              />
              {/* Trailing comet halo */}
              <circle
                ref={(el) => {
                  tailRefs.current[idx] = el;
                }}
                cx={0}
                cy={0}
                r={5.5}
                fill={pw.color}
                opacity={0}
                filter={`url(#syn-glow-${uid})`}
              />
              {/* Racing synaptic impulse */}
              <circle
                ref={(el) => {
                  sparkRefs.current[idx] = el;
                }}
                cx={0}
                cy={0}
                r={3.4}
                fill={pw.sparkColor}
                opacity={0}
                filter={`url(#syn-glow-${uid})`}
              />
              {/* Origin synaptic node */}
              <circle
                cx={Number(pw.d.split(' ')[1])}
                cy={Number(pw.d.split(' ')[2])}
                r={2.8}
                fill={pw.color}
                opacity={0.55}
                filter={`url(#syn-glow-${uid})`}
              />
              {/* Terminal synaptic node */}
              <circle
                ref={(el) => {
                  endNodeRefs.current[idx] = el;
                }}
                cx={Number(pw.d.split(' ').slice(-2)[0])}
                cy={Number(pw.d.split(' ').slice(-1)[0])}
                r={3.2}
                fill={pw.sparkColor}
                opacity={0.45}
                filter={`url(#syn-glow-${uid})`}
              />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

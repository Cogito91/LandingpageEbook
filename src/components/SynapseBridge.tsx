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

const BASE_PATHWAYS: PathwaySpec[] = [
  {
    d: 'M 130 2 C 165 36, 88 72, 185 108',
    color: '#C9A44C',
    sparkColor: '#FFF3C4',
    speed: 0.42,
    delay: 0.0,
    width: 1.4,
  },
  {
    d: 'M 265 2 C 235 42, 378 58, 330 108',
    color: '#E5C76B',
    sparkColor: '#FFF8DF',
    speed: 0.52,
    delay: 0.21,
    width: 1.6,
  },
  {
    d: 'M 410 2 C 468 38, 305 74, 342 108',
    color: '#C9A44C',
    sparkColor: '#FFE598',
    speed: 0.37,
    delay: 0.48,
    width: 1.3,
  },
  {
    d: 'M 560 2 C 512 36, 650 68, 595 108',
    color: '#F5B942',
    sparkColor: '#FFF6D4',
    speed: 0.56,
    delay: 0.14,
    width: 1.7,
  },
  {
    d: 'M 645 2 C 720 34, 540 78, 520 108',
    color: '#C9A44C',
    sparkColor: '#FFF0B8',
    speed: 0.44,
    delay: 0.62,
    width: 1.3,
  },
  {
    d: 'M 775 2 C 722 48, 885 56, 835 108',
    color: '#E5C76B',
    sparkColor: '#FFF7DB',
    speed: 0.49,
    delay: 0.33,
    width: 1.5,
  },
  {
    d: 'M 945 2 C 990 38, 825 72, 968 108',
    color: '#C9A44C',
    sparkColor: '#FFE8A3',
    speed: 0.41,
    delay: 0.55,
    width: 1.35,
  },
  {
    d: 'M 1045 2 C 972 44, 1088 76, 922 108',
    color: '#E5C76B',
    sparkColor: '#FFF4CE',
    speed: 0.53,
    delay: 0.78,
    width: 1.45,
  },
  // Cross-synaptic relays in mid-gap
  {
    d: 'M 210 38 C 325 64, 450 44, 575 74',
    color: '#25B8FF',
    sparkColor: '#B8ECFF',
    speed: 0.61,
    delay: 0.39,
    width: 1.15,
  },
  {
    d: 'M 815 44 C 715 70, 625 48, 505 80',
    color: '#F5B942',
    sparkColor: '#FFF3C4',
    speed: 0.58,
    delay: 0.69,
    width: 1.15,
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
          const burst = prog > 0.84 ? (1 - (prog - 0.84) / 0.16) * 0.85 : 0.18;
          endEl.setAttribute('opacity', burst.toFixed(2));
          endEl.setAttribute('r', (prog > 0.84 ? 4.8 : 2.6).toFixed(1));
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
      className="pointer-events-none relative z-10 -my-16 h-32 w-full overflow-visible sm:-my-20 sm:h-40"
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

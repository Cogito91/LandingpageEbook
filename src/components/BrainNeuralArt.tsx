/**
 * Ilustração vetorial anatômica de cérebro com conexões sinápticas douradas.
 * Complementa o NeuralCanvas no Hero mantendo estética editorial e científica.
 */
export function BrainNeuralArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="brainGlow" cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#E5C76B" stopOpacity="0.32" />
          <stop offset="55%" stopColor="#C9A44C" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#090909" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="goldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F3D98B" />
          <stop offset="50%" stopColor="#C9A44C" />
          <stop offset="100%" stopColor="#7B6123" />
        </linearGradient>
      </defs>

      <circle cx="210" cy="185" r="175" fill="url(#brainGlow)" />

      {/* Silhueta cortical estilizada */}
      <path
        d="M210 62C176 56 142 66 122 88C97 92 78 112 76 138C56 154 52 186 68 210C65 236 82 260 108 266C125 282 152 288 176 280C186 296 196 312 204 334M210 62C244 56 278 66 298 88C323 92 342 112 344 138C364 154 368 186 352 210C355 236 338 260 312 266C295 282 268 288 244 280C234 296 224 312 216 334"
        stroke="url(#goldStroke)"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* Fissura longitudinal e sulcos */}
      <path
        d="M210 62V286"
        stroke="#C9A44C"
        strokeWidth="1.1"
        strokeDasharray="4 4"
        opacity="0.45"
      />

      {/* Sulcos hemisfério esquerdo */}
      <path
        d="M124 108C144 102 164 114 172 132M96 150C122 142 146 154 158 174M88 202C116 196 144 206 164 224M126 244C146 238 168 244 184 258"
        stroke="#C9A44C"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Rede sináptica ativa (hemisfério direito e conexões centrais) */}
      <g stroke="#E5C76B" strokeWidth="1.15" opacity="0.75">
        <path d="M210 112L252 98L296 122L322 162L292 202L244 184L210 154Z" />
        <path d="M252 98L244 184L266 236L310 232L292 202" />
        <path d="M210 154L168 134L132 162L152 206L194 218L210 154" />
        <path d="M168 134L194 98L210 112" />
        <path d="M194 218L244 184" />
        <path d="M266 236L210 258L194 218" />
      </g>

      {/* Nós sinápticos luminosos */}
      {[
        [210, 112, 3.6],
        [252, 98, 3.2],
        [296, 122, 3.8],
        [322, 162, 3],
        [292, 202, 4],
        [244, 184, 4.2],
        [210, 154, 4.5],
        [266, 236, 3.4],
        [310, 232, 2.8],
        [210, 258, 3.2],
        [168, 134, 3.4],
        [132, 162, 3],
        [152, 206, 3.2],
        [194, 218, 3.5],
        [194, 98, 2.8],
      ].map(([cx, cy, r], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r={r * 2.1} fill="#E5C76B" opacity="0.18" />
          <circle cx={cx} cy={cy} r={r} fill="#F3D98B" />
        </g>
      ))}
    </svg>
  );
}

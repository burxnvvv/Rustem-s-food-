import type { SVGProps } from 'react';

export type IngredientKind =
  | 'dough'
  | 'meat'
  | 'mince'
  | 'onion'
  | 'dill'
  | 'tomato'
  | 'potato'
  | 'fusilli'
  | 'cheese'
  | 'crumbs'
  | 'chicken'
  | 'pepper'
  | 'egg'
  | 'sausage';

type Props = SVGProps<SVGGElement> & { kind: IngredientKind; seed?: number };

/**
 * Оригинальные векторные ингредиенты. Каждый нарисован вокруг точки (0,0).
 * Слой с классом .ck — «приготовленное» состояние; сцены плавно проявляют его,
 * чтобы продукт менял цвет прямо в сковороде.
 */
export function Ingredient({ kind, seed = 0, ...rest }: Props) {
  const r = (n: number) => ((Math.sin((seed + 1) * 9301 + n * 49297) + 1) / 2) % 1;
  switch (kind) {
    case 'dough':
      return (
        <g {...rest}>
          <ellipse cx="0" cy="3" rx="30" ry="9" fill="#000" opacity=".18" />
          <circle r="27" fill="url(#k-dough)" />
          <path d="M-14 -12 Q0 -20 14 -12" stroke="#fff" strokeOpacity=".6" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'meat':
      return (
        <g {...rest}>
          <path
            d={`M${-16 - r(1) * 4} -12 L${10 + r(2) * 5} ${-16 + r(3) * 3} L${18} ${4 + r(4) * 4} L${4 + r(5) * 3} 16 L-17 ${12 - r(6) * 3} Z`}
            fill="url(#k-raw)"
            stroke="#6e1d27"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M-8 -4 Q0 -8 8 -2" stroke="#ffd1d1" strokeOpacity=".55" strokeWidth="2" fill="none" />
          <g className="ck" opacity="0">
            <path
              d={`M${-16 - r(1) * 4} -12 L${10 + r(2) * 5} ${-16 + r(3) * 3} L${18} ${4 + r(4) * 4} L${4 + r(5) * 3} 16 L-17 ${12 - r(6) * 3} Z`}
              fill="url(#k-seared)"
              stroke="#2d160a"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M-9 -5 Q0 -9 9 -3" stroke="#e0a070" strokeOpacity=".5" strokeWidth="2" fill="none" />
          </g>
        </g>
      );
    case 'mince':
      return (
        <g {...rest}>
          <circle r="18" fill="url(#k-raw)" />
          {[...Array(7)].map((_, i) => (
            <circle
              key={i}
              cx={Math.cos(i * 0.9) * (6 + r(i) * 6)}
              cy={Math.sin(i * 0.9) * (6 + r(i + 3) * 6)}
              r={3.4}
              fill="#f0a3a3"
              opacity=".7"
            />
          ))}
          <circle className="ck" opacity="0" r="18" fill="url(#k-seared)" />
        </g>
      );
    case 'onion':
      return (
        <g {...rest}>
          <ellipse rx="18" ry="16" fill="none" stroke="#f7efff" strokeWidth="5" />
          <ellipse rx="11" ry="9.5" fill="none" stroke="#e8d6f2" strokeWidth="3.5" />
          <ellipse rx="18" ry="16" fill="none" stroke="#b78bd0" strokeOpacity=".5" strokeWidth="1" />
          <g className="ck" opacity="0">
            <ellipse rx="18" ry="16" fill="none" stroke="#e8b871" strokeWidth="5" />
            <ellipse rx="11" ry="9.5" fill="none" stroke="#d9a35a" strokeWidth="3.5" />
          </g>
        </g>
      );
    case 'dill':
      return (
        <g {...rest} stroke="#3f8f3a" strokeWidth="2" strokeLinecap="round" fill="none">
          <path d="M0 22 Q-2 0 2 -22" stroke="#2f6e2c" strokeWidth="2.5" />
          {[-14, -6, 2, 10].map((y, i) => (
            <g key={i}>
              <path d={`M0 ${y} q-10 -4 -16 -12`} />
              <path d={`M1 ${y} q10 -4 15 -12`} />
              <path d={`M0 ${y} q-6 -8 -7 -16`} stroke="#66b85c" />
            </g>
          ))}
        </g>
      );
    case 'tomato':
      return (
        <g {...rest}>
          <circle r="20" fill="url(#k-tomato)" />
          <circle r="14" fill="none" stroke="#ff9e86" strokeOpacity=".55" strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <ellipse
              key={i}
              cx={Math.cos((i * Math.PI) / 3) * 8}
              cy={Math.sin((i * Math.PI) / 3) * 8}
              rx="2.2"
              ry="3.4"
              transform={`rotate(${i * 60} ${Math.cos((i * Math.PI) / 3) * 8} ${Math.sin((i * Math.PI) / 3) * 8})`}
              fill="#ffe3a0"
            />
          ))}
          <circle r="3" fill="#ffb59f" />
        </g>
      );
    case 'potato':
      return (
        <g {...rest}>
          <rect x="-5" y="-26" width="10" height="52" rx="3" fill="url(#k-potato)" stroke="#d6b864" strokeWidth="1" />
          <rect className="ck" opacity="0" x="-5" y="-26" width="10" height="52" rx="3" fill="url(#k-fry)" stroke="#b8651a" strokeWidth="1" />
        </g>
      );
    case 'fusilli':
      return (
        <g {...rest}>
          <path
            d="M-22 0 q4 -9 8 0 t8 0 t8 0 t8 0 t8 0"
            fill="none"
            stroke="#f4dc8c"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path d="M-22 0 q4 -9 8 0 t8 0 t8 0 t8 0 t8 0" fill="none" stroke="#c9a94a" strokeWidth="1.2" strokeDasharray="3 5" />
          <path
            className="ck"
            opacity="0"
            d="M-22 0 q4 -9 8 0 t8 0 t8 0 t8 0 t8 0"
            fill="none"
            stroke="#e0653a"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </g>
      );
    case 'cheese':
      return (
        <g {...rest}>
          <path d="M-16 -8 L4 -18 L18 -10 L18 10 L-2 18 L-16 10 Z" fill="url(#k-cheese)" />
          <path d="M-16 -8 L4 -18 L18 -10 L-2 -1 Z" fill="#fff1b5" />
          <path d="M-2 -1 L18 -10 L18 10 L-2 18 Z" fill="#f2a923" opacity=".55" />
          <circle cx="-8" cy="6" r="2.6" fill="#e39a1f" />
          <circle cx="8" cy="5" r="2" fill="#d68a14" />
        </g>
      );
    case 'crumbs':
      return (
        <g {...rest}>
          {[...Array(12)].map((_, i) => (
            <rect
              key={i}
              x={(r(i) - 0.5) * 34}
              y={(r(i + 20) - 0.5) * 28}
              width={3 + r(i + 40) * 4}
              height={3 + r(i + 60) * 3}
              rx="1"
              fill={i % 3 ? '#e9b765' : '#c98a3a'}
              transform={`rotate(${r(i + 80) * 90})`}
            />
          ))}
        </g>
      );
    case 'chicken':
      return (
        <g {...rest}>
          <path
            d={`M-18 -6 Q-14 -18 0 -17 Q16 -18 18 -4 Q20 12 4 16 Q-14 18 -18 6 Z`}
            fill="url(#k-chicken-raw)"
            stroke="#c27b6d"
            strokeWidth="1.2"
            transform={`rotate(${r(1) * 40 - 20})`}
          />
          <g className="ck" opacity="0" transform={`rotate(${r(1) * 40 - 20})`}>
            <path d="M-18 -6 Q-14 -18 0 -17 Q16 -18 18 -4 Q20 12 4 16 Q-14 18 -18 6 Z" fill="url(#k-chicken-cooked)" stroke="#7d4a1f" strokeWidth="1.2" />
            <path d="M-8 -8 Q2 -12 10 -6" stroke="#ffe0a8" strokeOpacity=".6" strokeWidth="2" fill="none" />
          </g>
        </g>
      );
    case 'pepper':
      return (
        <g {...rest}>
          <path d="M-20 4 Q0 -10 20 2 Q18 8 0 1 Q-16 10 -20 4 Z" fill="#4caf3c" stroke="#2e7d28" strokeWidth="1.2" />
          <path className="ck" opacity="0" d="M-20 4 Q0 -10 20 2 Q18 8 0 1 Q-16 10 -20 4 Z" fill="#7a9a2c" />
        </g>
      );
    case 'egg':
      return (
        <g {...rest}>
          <ellipse rx="16" ry="21" fill="#f6e7d0" stroke="#d6bf9b" strokeWidth="1.2" />
          <ellipse cx="-5" cy="-8" rx="4" ry="7" fill="#fff" opacity=".6" />
        </g>
      );
    case 'sausage':
      return (
        <g {...rest}>
          <rect x="-34" y="-9" width="68" height="18" rx="9" fill="url(#k-sausage)" />
          <path d="M-26 -4 H24" stroke="#ffd0d0" strokeOpacity=".7" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );
  }
}

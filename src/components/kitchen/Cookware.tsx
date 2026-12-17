import type { ReactNode, SVGProps } from 'react';

type G = SVGProps<SVGGElement>;

/** Разделочная доска/рабочая поверхность в перспективе */
export function Board({ rx = 330, ry = 120, ...rest }: G & { rx?: number; ry?: number }) {
  return (
    <g {...rest}>
      <ellipse cx="0" cy="26" rx={rx + 10} ry={ry} fill="url(#k-shadow)" />
      <rect x={-rx} y={-ry} width={rx * 2} height={ry * 2} rx="34" fill="#5a3216" />
      <rect x={-rx} y={-ry - 10} width={rx * 2} height={ry * 2} rx="34" fill="url(#k-wood)" />
      <rect x={-rx} y={-ry - 10} width={rx * 2} height={ry * 2} rx="34" fill="url(#k-grain)" />
      <rect
        x={-rx + 6}
        y={-ry - 4}
        width={rx * 2 - 12}
        height={ry * 2 - 12}
        rx="30"
        fill="none"
        stroke="#fff"
        strokeOpacity=".08"
        strokeWidth="2"
      />
    </g>
  );
}

/** Сковорода, вид 3/4. Содержимое (children) рисуется поверх дна. */
export function Pan({
  rx = 170,
  ry = 78,
  children,
  handle = true,
  oil = true,
  ...rest
}: G & { rx?: number; ry?: number; children?: ReactNode; handle?: boolean; oil?: boolean }) {
  return (
    <g {...rest}>
      <ellipse cx="0" cy={ry * 0.55} rx={rx * 1.05} ry={ry * 0.75} fill="url(#k-shadow)" />
      {handle && (
        <g>
          <rect x={rx - 14} y={-11} width={rx * 0.95} height={22} rx={11} fill="url(#k-handle)" />
          <rect x={rx - 18} y={-8} width={36} height={16} rx={6} fill="url(#k-steel)" />
          <circle cx={rx + rx * 0.86} cy="0" r="4" fill="#0b0705" />
        </g>
      )}
      <ellipse cx="0" cy={ry * 0.22} rx={rx} ry={ry} fill="#0d0d0f" />
      <ellipse cx="0" cy="0" rx={rx} ry={ry} fill="url(#k-pan-rim)" />
      <ellipse cx="0" cy="6" rx={rx - 14} ry={ry - 12} fill="url(#k-pan-in)" />
      {oil && <ellipse className="pan-oil" cx="-10" cy="4" rx={rx - 40} ry={ry - 26} fill="url(#k-oil)" opacity="0" />}
      <path
        d={`M${-rx + 18} ${-ry * 0.2} A ${rx - 14} ${ry - 12} 0 0 1 ${-rx * 0.2} ${-ry + 14}`}
        stroke="#fff"
        strokeOpacity=".14"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <g className="pan-contents">{children}</g>
    </g>
  );
}

/** Кастрюля с водой */
export function Pot({
  rx = 150,
  ry = 60,
  depth = 120,
  liquid = 'water',
  children,
  ...rest
}: G & { rx?: number; ry?: number; depth?: number; liquid?: 'water' | 'oil'; children?: ReactNode }) {
  return (
    <g {...rest}>
      <ellipse cx="0" cy={depth + 10} rx={rx * 1.1} ry={ry * 0.8} fill="url(#k-shadow)" />
      {/* ручки */}
      <rect x={-rx - 34} y={18} width={40} height={14} rx={7} fill="#2b2c2f" />
      <rect x={rx - 6} y={18} width={40} height={14} rx={7} fill="#2b2c2f" />
      {/* корпус */}
      <path d={`M${-rx} 0 V${depth} A ${rx} ${ry} 0 0 0 ${rx} ${depth} V0 Z`} fill="url(#k-steel)" />
      <ellipse cx="0" cy="0" rx={rx} ry={ry} fill="#9aa0a6" />
      <ellipse cx="0" cy="3" rx={rx - 8} ry={ry - 7} fill="#2a2c2f" />
      <ellipse className="pot-water" cx="0" cy="10" rx={rx - 12} ry={ry - 14} fill={liquid === 'oil' ? 'url(#k-fryoil)' : 'url(#k-water)'} />
      <g className="pot-contents">{children}</g>
    </g>
  );
}

/** Многоярусная пароварка-мантоварка */
export function Steamer({ tiers = 2, ...rest }: G & { tiers?: number }) {
  const rx = 150;
  const ry = 52;
  const h = 58;
  return (
    <g {...rest}>
      <ellipse cx="0" cy={tiers * h + 40} rx={rx * 1.12} ry={ry * 0.8} fill="url(#k-shadow)" />
      {/* кастрюля-основание */}
      <path d={`M${-rx} ${tiers * h} V${tiers * h + 42} A ${rx} ${ry} 0 0 0 ${rx} ${tiers * h + 42} V${tiers * h} Z`} fill="url(#k-steel)" />
      {[...Array(tiers)].map((_, i) => (
        <g key={i} className={`steamer-tier tier-${i}`} transform={`translate(0 ${(tiers - 1 - i) * h})`}>
          <path d={`M${-rx} 0 V${h} A ${rx} ${ry} 0 0 0 ${rx} ${h} V0 Z`} fill="url(#k-steel)" />
          {[...Array(9)].map((__, k) => (
            <circle key={k} cx={-rx + 22 + k * 32} cy={h * 0.55} r="3.4" fill="#4c5055" />
          ))}
          <ellipse cx="0" cy="0" rx={rx} ry={ry} fill="#a4a9ae" />
          <ellipse cx="0" cy="4" rx={rx - 9} ry={ry - 8} fill="#3a3d41" />
          {/* перфорированное дно */}
          {[...Array(18)].map((__, k) => (
            <circle
              key={k}
              cx={Math.cos(k * 1.7) * (k % 3) * 38}
              cy={8 + Math.sin(k * 1.7) * (k % 3) * 12}
              r="3"
              fill="#25272a"
            />
          ))}
        </g>
      ))}
    </g>
  );
}

/** Крышка для пароварки / кастрюли */
export function Lid({ rx = 154, ry = 54, ...rest }: G & { rx?: number; ry?: number }) {
  return (
    <g {...rest}>
      <path d={`M${-rx} 0 Q0 ${-ry * 2.1} ${rx} 0 A ${rx} ${ry * 0.6} 0 0 1 ${-rx} 0 Z`} fill="url(#k-steel)" />
      <ellipse cx="0" cy="0" rx={rx} ry={ry * 0.35} fill="#7d8287" opacity=".7" />
      <rect x="-26" y={-ry * 1.25 - 16} width="52" height="18" rx="9" fill="#1e1f22" />
      <path d={`M${-rx * 0.6} ${-ry * 0.7} Q0 ${-ry * 1.4} ${rx * 0.5} ${-ry * 0.8}`} stroke="#fff" strokeOpacity=".35" strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>
  );
}

/** Мангал с углями */
export function Grill({ w = 520, ...rest }: G & { w?: number }) {
  const h = 90;
  return (
    <g {...rest}>
      <ellipse cx="0" cy={h + 50} rx={w * 0.6} ry="34" fill="url(#k-shadow)" />
      {/* ножки */}
      <rect x={-w / 2 + 20} y={h - 10} width="12" height="70" fill="#1a1a1c" />
      <rect x={w / 2 - 32} y={h - 10} width="12" height="70" fill="#1a1a1c" />
      {/* короб */}
      <path d={`M${-w / 2} 0 L${w / 2} 0 L${w / 2 - 20} ${h} L${-w / 2 + 20} ${h} Z`} fill="#2a2b2e" />
      <path d={`M${-w / 2} 0 L${w / 2} 0 L${w / 2 - 6} 14 L${-w / 2 + 6} 14 Z`} fill="#4a4c50" />
      {[...Array(7)].map((_, i) => (
        <rect key={i} x={-w / 2 + 50 + i * ((w - 100) / 6) - 5} y="40" width="10" height="22" rx="4" fill="#121214" />
      ))}
      {/* угли */}
      <g className="coals">
        <rect x={-w / 2 + 14} y="-26" width={w - 28} height="30" rx="10" fill="#1d0b05" />
        {[...Array(22)].map((_, i) => (
          <ellipse
            key={i}
            className="coal"
            cx={-w / 2 + 34 + ((i * 37) % (w - 60))}
            cy={-14 + ((i * 13) % 16)}
            rx={14 + (i % 4) * 3}
            ry="9"
            fill="url(#k-coal)"
          />
        ))}
        <ellipse className="coal-glow" cx="0" cy="-20" rx={w * 0.55} ry="60" fill="url(#k-glow)" opacity="0" />
      </g>
    </g>
  );
}

/** Сервировочная тарелка (под фото блюда) — для сцен, где нужен SVG-вариант */
export function PlateSVG({ r = 150, ...rest }: G & { r?: number }) {
  return (
    <g {...rest}>
      <ellipse cx="0" cy={r * 0.18} rx={r * 1.04} ry={r * 0.46} fill="url(#k-shadow)" />
      <ellipse cx="0" cy="0" rx={r} ry={r * 0.42} fill="url(#k-plate)" />
      <ellipse cx="0" cy="2" rx={r * 0.72} ry={r * 0.3} fill="#f6f5f2" stroke="#dcdad5" />
    </g>
  );
}

import type { CSSProperties } from 'react';

/** Размер «холста» всех сцен (viewBox SVG). HTML-эффекты позиционируются в тех же координатах. */
export const VB = { w: 800, h: 720 } as const;

const pos = (x: number, y: number): CSSProperties => ({
  left: `${(x / VB.w) * 100}%`,
  top: `${(y / VB.h) * 100}%`,
});

// Детерминированный псевдослучайный генератор — одинаковая картинка при каждом рендере
const rnd = (i: number, salt = 1) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

type FxProps = {
  x: number;
  y: number;
  /** ширина области в единицах viewBox */
  w?: number;
  count?: number;
  className?: string;
  intensity?: number;
};

/** Мягкий пар: полупрозрачные радиальные облака поднимаются и растворяются */
export function Steam({ x, y, w = 160, count = 7, className = '', intensity = 1 }: FxProps) {
  return (
    <div className={`fx fx-steam ${className}`} style={pos(x, y)} aria-hidden="true">
      {[...Array(count)].map((_, i) => (
        <span
          key={i}
          style={
            {
              '--x': `${(rnd(i) - 0.5) * (w / VB.w) * 100}cqw`,
              '--drift': `${(rnd(i, 2) - 0.5) * 9}cqw`,
              '--s': 0.7 + rnd(i, 3) * 0.9,
              '--d': `${3.2 + rnd(i, 4) * 2.4}s`,
              '--delay': `${-rnd(i, 5) * 5}s`,
              '--o': 0.35 * intensity + rnd(i, 6) * 0.25 * intensity,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** Брызги масла / искры: короткие разлёты по дуге */
export function Sparks({ x, y, w = 200, count = 14, className = '', hot = false }: FxProps & { hot?: boolean }) {
  return (
    <div className={`fx fx-sparks ${hot ? 'is-hot' : ''} ${className}`} style={pos(x, y)} aria-hidden="true">
      {[...Array(count)].map((_, i) => (
        <span
          key={i}
          style={
            {
              '--x': `${(rnd(i, 7) - 0.5) * (w / VB.w) * 100}cqw`,
              '--dx': `${(rnd(i, 8) - 0.5) * 14}cqw`,
              '--dy': `${-4 - rnd(i, 9) * 12}cqw`,
              '--d': `${0.6 + rnd(i, 10) * 0.7}s`,
              '--delay': `${-rnd(i, 11) * 1.2}s`,
              '--sz': `${2 + rnd(i, 12) * 3}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** Пузырьки кипения внутри овальной области */
export function Bubbles({ x, y, w = 200, count = 16, className = '' }: FxProps) {
  return (
    <div className={`fx fx-bubbles ${className}`} style={pos(x, y)} aria-hidden="true">
      {[...Array(count)].map((_, i) => {
        const a = rnd(i, 13) * Math.PI * 2;
        const rr = Math.sqrt(rnd(i, 14));
        return (
          <span
            key={i}
            style={
              {
                '--x': `${Math.cos(a) * rr * (w / 2 / VB.w) * 100}cqw`,
                '--y': `${Math.sin(a) * rr * (w / 2 / VB.w) * 40}cqw`,
                '--d': `${0.7 + rnd(i, 15) * 0.9}s`,
                '--delay': `${-rnd(i, 16) * 1.6}s`,
                '--sz': `${5 + rnd(i, 17) * 9}px`,
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
}

/** Дым над углями — тёплый, медленный, деликатный */
export function Smoke({ x, y, w = 260, count = 6, className = '' }: FxProps) {
  return <Steam x={x} y={y} w={w} count={count} className={`fx-smoke ${className}`} intensity={0.8} />;
}

/** Мерцающее пламя газовой горелки */
export function Flame({ x, y, w = 220, count = 9, className = '' }: FxProps) {
  return (
    <div className={`fx fx-flame ${className}`} style={pos(x, y)} aria-hidden="true">
      {[...Array(count)].map((_, i) => (
        <span
          key={i}
          style={
            {
              '--x': `${((i / (count - 1) - 0.5) * w * 100) / VB.w}cqw`,
              '--d': `${0.35 + rnd(i, 18) * 0.3}s`,
              '--delay': `${-rnd(i, 19)}s`,
              '--h': 0.75 + rnd(i, 20) * 0.5,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

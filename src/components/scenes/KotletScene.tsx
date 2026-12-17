import type { Dish } from '../../data/dishes';
import { arc, dropIn } from '../../lib/gsap';
import { CookingScene, type SceneBuild } from '../CookingScene';
import { Board, Pan } from '../kitchen/Cookware';
import { Flame, Sparks, Steam } from '../kitchen/fx';
import { Ingredient } from '../kitchen/Ingredient';

type SceneProps = { dish: Dish; index: number; total: number };

const MINCE = [250, 470] as const;
const CHEESE = [420, 455] as const;
const CRUMBS = [600, 485] as const;
const PAN = [400, 420] as const;
const CUT = [400, 360] as const;

/** Котлета: сырая → в панировке → обжаренная */
function Cutlet() {
  return (
    <g>
      <ellipse cx="0" cy="18" rx="66" ry="14" fill="#000" opacity=".28" />
      <ellipse cx="0" cy="0" rx="64" ry="34" fill="url(#k-raw)" />
      {[...Array(9)].map((_, i) => (
        <circle key={i} cx={-40 + i * 10} cy={((i * 7) % 20) - 10} r="3" fill="#f0a3a3" opacity=".6" />
      ))}
      <g className="kc-coat" opacity="0">
        <ellipse cx="0" cy="0" rx="65" ry="35" fill="#e2b46a" />
        {[...Array(26)].map((_, i) => (
          <rect
            key={i}
            x={Math.cos(i * 2.3) * (i % 5) * 12}
            y={Math.sin(i * 2.3) * (i % 5) * 6}
            width="4"
            height="3"
            rx="1"
            fill={i % 2 ? '#c98a3a' : '#f3d08a'}
          />
        ))}
      </g>
      <g className="kc-fried" opacity="0">
        <ellipse cx="0" cy="0" rx="65" ry="35" fill="url(#k-crust)" />
        {[...Array(30)].map((_, i) => (
          <rect
            key={i}
            x={Math.cos(i * 2.1) * (i % 6) * 10}
            y={Math.sin(i * 2.1) * (i % 6) * 5}
            width="4"
            height="3"
            rx="1"
            fill={i % 3 ? '#a85c1c' : '#f0b864'}
          />
        ))}
        <path d="M-40 -16 Q-6 -30 30 -20" stroke="#ffd79a" strokeOpacity=".55" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
}

/** Половинка котлеты в разрезе: хрустящая корочка, мясо и сырное сердце */
function Half({ side }: { side: -1 | 1 }) {
  const s = side;
  return (
    <g transform={`scale(${s} 1)`}>
      <path d="M0 -36 Q-70 -38 -70 0 Q-70 38 0 36 Z" fill="url(#k-crust)" />
      <path d="M0 -36 Q-70 -38 -70 0 Q-70 38 0 36 Z" fill="none" stroke="#8b4a17" strokeWidth="2" />
      {/* срез */}
      <path d="M0 -32 Q-12 0 0 32 Q10 0 0 -32Z" fill="#d7a07c" />
      <path d="M-2 -30 Q-8 0 -2 30" stroke="#f2c49c" strokeWidth="6" fill="none" opacity=".7" />
      <ellipse cx="-2" cy="0" rx="6" ry="15" fill="#ffd34d" />
      <path d="M-50 -20 Q-30 -30 -10 -28" stroke="#ffd79a" strokeOpacity=".5" strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Art() {
  return (
    <>
      <g transform="translate(400 500)">
        <Board className="kc-board" rx={330} ry={120} />
      </g>

      {/* Тарелка с панировочными сухарями */}
      <g transform={`translate(${CRUMBS[0]} ${CRUMBS[1]})`}>
        <g className="kc-crumbs">
          <ellipse cx="0" cy="12" rx="96" ry="26" fill="#000" opacity=".25" />
          <ellipse cx="0" cy="0" rx="92" ry="36" fill="#f4f1ea" />
          <ellipse cx="0" cy="3" rx="74" ry="26" fill="#e6b766" />
          <g transform="scale(1.6 .8)">
            <Ingredient kind="crumbs" seed={3} />
          </g>
        </g>
      </g>

      <g transform={`translate(${CHEESE[0]} ${CHEESE[1]})`}>
        <g className="kc-cheese">
          <g transform="scale(1.3)">
            <Ingredient kind="cheese" />
          </g>
        </g>
      </g>

      {/* Фарш: шар → лепёшка */}
      <g transform={`translate(${MINCE[0]} ${MINCE[1]})`}>
        <g className="kc-mince">
          <ellipse cx="0" cy="14" rx="48" ry="12" fill="#000" opacity=".25" />
          <ellipse cx="0" cy="0" rx="44" ry="34" fill="url(#k-raw)" />
          {[...Array(10)].map((_, i) => (
            <circle key={i} cx={Math.cos(i * 1.3) * (8 + (i % 3) * 9)} cy={Math.sin(i * 1.3) * (6 + (i % 3) * 6)} r="3.2" fill="#f0a3a3" opacity=".7" />
          ))}
          <ellipse cx="-14" cy="-14" rx="12" ry="6" fill="#fff" opacity=".2" />
        </g>
      </g>
      {/* Сыр внутри лепёшки */}
      <g transform={`translate(${MINCE[0]} ${MINCE[1] - 4})`}>
        <g className="kc-cheese-in" opacity="0">
          <rect x="-16" y="-10" width="32" height="20" rx="5" fill="url(#k-cheese)" />
        </g>
      </g>
      {/* Верхняя часть фарша, закрывающая сыр */}
      <g transform={`translate(${MINCE[0]} ${MINCE[1] - 4})`}>
        <g className="kc-top" opacity="0">
          <ellipse cx="0" cy="0" rx="50" ry="24" fill="url(#k-raw)" />
          {[...Array(6)].map((_, i) => (
            <circle key={i} cx={-25 + i * 10} cy={((i * 5) % 12) - 6} r="3" fill="#f0a3a3" opacity=".6" />
          ))}
        </g>
      </g>

      <g transform={`translate(${PAN[0]} ${PAN[1]})`}>
        <g className="kc-pan" opacity="0">
          <Pan rx={200} ry={88} />
        </g>
      </g>

      {/* Доска для разреза */}
      <g transform={`translate(${CUT[0]} ${CUT[1] + 40})`}>
        <g className="kc-slate" opacity="0">
          <ellipse cx="0" cy="18" rx="230" ry="60" fill="#000" opacity=".35" />
          <ellipse cx="0" cy="0" rx="220" ry="74" fill="#2a2927" />
          <ellipse cx="0" cy="-4" rx="214" ry="68" fill="#3a3835" />
        </g>
      </g>

      {/* Сырная лужица и тянущиеся нити */}
      <g transform={`translate(${CUT[0]} ${CUT[1] + 28})`}>
        <g className="kc-pool" opacity="0">
          <path d="M-60 0 Q-40 -16 0 -12 Q44 -18 62 2 Q50 18 0 16 Q-50 20 -60 0 Z" fill="url(#k-cheese)" />
          <ellipse cx="-10" cy="-4" rx="26" ry="5" fill="#fff6c8" opacity=".7" />
        </g>
      </g>

      <g transform={`translate(${CHEESE[0]} ${CHEESE[1]})`}>
        <g className="kc-cutlet" opacity="0">
          <Cutlet />
        </g>
      </g>

      <g transform={`translate(${CUT[0]} ${CUT[1]})`}>
        <g className="kc-strands" opacity="0">
          {[-22, -10, 2, 14, 24].map((y, i) => (
            <path
              key={i}
              className="kc-strand"
              d={`M-40 ${y} Q0 ${y + 12 + (i % 2) * 8} 40 ${y}`}
              stroke={i % 2 ? '#ffc93a' : '#ffe07a'}
              strokeWidth={7 - (i % 3)}
              strokeLinecap="round"
              fill="none"
            />
          ))}
        </g>
        {[-14, 4, 18].map((x, i) => (
          <g key={i} transform={`translate(${x} ${20 + i * 4})`}>
            <g className="kc-drip" opacity="0">
              <path d="M0 -8 Q6 4 0 10 Q-6 4 0 -8 Z" fill="#ffc93a" />
            </g>
          </g>
        ))}
        <g className="kc-half-l" opacity="0">
          <Half side={1} />
        </g>
        <g className="kc-half-r" opacity="0">
          <Half side={-1} />
        </g>
      </g>

      {/* Нож */}
      <g transform={`translate(${CUT[0]} ${CUT[1] - 40})`}>
        <g className="kc-knife" opacity="0">
          <path d="M-4 -170 L6 -170 L10 30 Q0 50 -10 30 Z" fill="url(#k-steel)" />
          <path d="M-6 -170 L8 -170 L8 -250 Q1 -260 -6 -250 Z" fill="url(#k-handle)" />
          <circle cx="1" cy="-230" r="3" fill="#c9ccd0" />
          <circle cx="1" cy="-200" r="3" fill="#c9ccd0" />
        </g>
      </g>
    </>
  );
}

const build: SceneBuild = (tl, q) => {
  const board = q('.kc-board');
  const mince = q('.kc-mince');
  const cheese = q('.kc-cheese');
  const crumbs = q('.kc-crumbs');
  const cutlet = q('.kc-cutlet');

  // 1. Фарш, сыр, сухари
  tl.fromTo(board, { y: 140, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0);
  dropIn(tl, [...mince, ...cheese, ...crumbs], 0.2, 0.15);

  // 2. Формируем лепёшку, кладём сыр, закрываем
  tl.to(mince, { scaleX: 1.35, scaleY: 0.62, duration: 0.5, ease: 'back.out(2)' }, 1.0);
  arc(tl, cheese[0], [0, 0], [MINCE[0] - CHEESE[0], MINCE[1] - 6 - CHEESE[1]], 1.4, { h: 100, dur: 0.6, rot: 90, scale: 0.6 });
  tl.to(cheese, { opacity: 0, duration: 0.05 }, 2.0);
  tl.to(q('.kc-cheese-in'), { opacity: 1, duration: 0.05 }, 2.0);
  tl.fromTo(q('.kc-top'), { opacity: 0, y: -90, scaleY: 0.5 }, { opacity: 1, y: 0, scaleY: 1, duration: 0.45, ease: 'power2.in' }, 2.15);
  tl.to(q('.kc-cheese-in'), { opacity: 0, duration: 0.1 }, 2.6);

  tl.addLabel('cook', 2.7);

  // Котлета (общий элемент) появляется вместо фарша
  tl.set(cutlet, { x: MINCE[0] - CHEESE[0], y: MINCE[1] - CHEESE[1] }, 2.65);
  tl.to(cutlet, { opacity: 1, duration: 0.2 }, 2.7);
  tl.to([...mince, ...q('.kc-top')], { opacity: 0, duration: 0.2 }, 2.75);

  // 3. Панировка: котлета катается в сухарях
  arc(tl, cutlet[0], [MINCE[0] - CHEESE[0], MINCE[1] - CHEESE[1]], [CRUMBS[0] - CHEESE[0], CRUMBS[1] - 6 - CHEESE[1]], 3.0, { h: 120, dur: 0.6 });
  tl.to(cutlet, { keyframes: { scaleY: [0.4, 1, 0.4, 1], x: [192, 168, 180] }, duration: 0.7, ease: 'none' }, 3.6);
  tl.to(q('.kc-coat'), { opacity: 1, duration: 0.6 }, 3.65);

  // 4. Сковорода с маслом
  tl.to([...board, ...crumbs], { y: 200, opacity: 0, duration: 0.6, ease: 'power2.in' }, 4.3);
  tl.fromTo(q('.kc-pan'), { y: 260, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 4.4);
  tl.fromTo(q('.kc-flame'), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 4.7);
  tl.to(q('.pan-oil'), { opacity: 1, duration: 0.5 }, 4.8);
  arc(tl, cutlet[0], [CRUMBS[0] - CHEESE[0], CRUMBS[1] - 6 - CHEESE[1]], [PAN[0] - CHEESE[0], PAN[1] - CHEESE[1]], 4.9, { h: 140, dur: 0.6, scale: 1.25 });
  tl.fromTo(q('.kc-sizzle'), { opacity: 0 }, { opacity: 1, duration: 0.25 }, 5.45);

  // 5. Жарим и переворачиваем
  tl.to(q('.kc-fried'), { opacity: 0.6, duration: 0.6 }, 5.6);
  tl.to(cutlet, { keyframes: { y: [PAN[1] - CHEESE[1] - 90, PAN[1] - CHEESE[1]], scaleY: [0.1, 1.25] }, duration: 0.6, ease: 'power1.inOut' }, 6.2);
  tl.to(q('.kc-fried'), { opacity: 1, duration: 0.4 }, 6.5);
  tl.fromTo(q('.kc-steam'), { opacity: 0 }, { opacity: 0.8, duration: 0.5 }, 6.3);

  // 6. Разрез — главный момент: тянущийся сыр
  tl.to(q('.kc-pan'), { y: 240, opacity: 0, duration: 0.6, ease: 'power2.in' }, 7.0);
  tl.to(q('.kc-sizzle, .kc-flame, .kc-steam'), { opacity: 0, duration: 0.4 }, 7.0);
  tl.fromTo(q('.kc-slate'), { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.6 }, 7.1);
  tl.to(cutlet, { x: CUT[0] - CHEESE[0], y: CUT[1] - CHEESE[1], scale: 2.1, duration: 0.7, ease: 'power2.inOut' }, 7.1);
  tl.fromTo(q('.kc-knife'), { opacity: 0, y: -320 }, { opacity: 1, y: -60, duration: 0.5, ease: 'power2.out' }, 7.6);
  tl.to(q('.kc-knife'), { y: 30, duration: 0.35, ease: 'power3.in' }, 8.1);
  // В момент разреза котлета заменяется двумя половинками
  tl.to(cutlet, { opacity: 0, duration: 0.05 }, 8.45);
  tl.set(q('.kc-half-l, .kc-half-r'), { scale: 1.9 }, 8.4);
  tl.to(q('.kc-half-l, .kc-half-r'), { opacity: 1, duration: 0.05 }, 8.45);
  tl.to(q('.kc-knife'), { y: -360, opacity: 0, duration: 0.5, ease: 'power2.in' }, 8.55);
  tl.to(q('.kc-half-l'), { x: -128, rotation: -9, duration: 1.1, ease: 'power2.out' }, 8.55);
  tl.to(q('.kc-half-r'), { x: 128, rotation: 9, duration: 1.1, ease: 'power2.out' }, 8.55);
  tl.fromTo(q('.kc-strands'), { opacity: 0, scaleX: 0.1 }, { opacity: 1, scaleX: 3.3, duration: 1.1, ease: 'power2.out' }, 8.55);
  tl.to(q('.kc-strand'), { attr: { 'stroke-width': 2 }, duration: 0.6, stagger: 0.05 }, 9.1);
  tl.fromTo(q('.kc-pool'), { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 2.6, duration: 1.0 }, 8.8);
  tl.fromTo(q('.kc-drip'), { opacity: 1, y: 0, scaleY: 0.4 }, { y: 40, scaleY: 1.4, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'power2.in' }, 8.9);
  tl.fromTo(q('.kc-cheese-glow'), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 8.6);

  tl.addLabel('serve', 10.0);
};

export function KotletScene(props: SceneProps) {
  return (
    <CookingScene
      {...props}
      art={<Art />}
      build={build}
      fx={
        <>
          <Flame className="kc-flame" x={PAN[0]} y={520} w={260} count={9} />
          <Sparks className="kc-sizzle" x={PAN[0]} y={PAN[1] - 10} w={240} count={18} />
          <Steam className="kc-steam" x={PAN[0]} y={PAN[1] - 20} w={180} count={6} />
          <Sparks className="kc-cheese-glow" x={CUT[0]} y={CUT[1]} w={120} count={6} />
        </>
      }
    />
  );
}

import type { Dish } from '../../data/dishes';
import { arc, cook, dropIn, gsap } from '../../lib/gsap';
import { CookingScene, type SceneBuild } from '../CookingScene';
import { Board, Pan, Pot } from '../kitchen/Cookware';
import { Bubbles, Flame, Sparks, Steam } from '../kitchen/fx';
import { Ingredient } from '../kitchen/Ingredient';

type SceneProps = { dish: Dish; index: number; total: number };

const POT = [245, 250] as const;
const PAN = [565, 310] as const;

// Ингредиенты на доске (домашние позиции)
const FUSILLI = [
  [150, 572],
  [195, 590],
  [235, 566],
  [175, 610],
  [255, 602],
  [215, 625],
] as const;
const MINCE = [
  [345, 585],
  [392, 600],
] as const;
const TOMATO = [
  [470, 580],
  [515, 600],
] as const;
const EGG = [600, 580] as const;
const SAUSAGE = [655, 612] as const;

// Макароны внутри сковороды (координаты относительно центра сковороды)
const PASTA_IN_PAN = [...Array(14)].map((_, i) => {
  const a = i * 2.39;
  const r = 30 + (i % 4) * 26;
  return [Math.cos(a) * r * 1.05, Math.sin(a) * r * 0.42 + 4, (i * 47) % 180] as const;
});
const CRUMBS_IN_PAN = [...Array(12)].map((_, i) => {
  const a = i * 1.9;
  const r = 20 + (i % 3) * 32;
  return [Math.cos(a) * r, Math.sin(a) * r * 0.4 + 6] as const;
});

function Art() {
  return (
    <>
      <g transform="translate(400 600)">
        <Board className="mf-board" rx={330} ry={82} />
      </g>

      {/* Кастрюля с кипящей водой */}
      <g transform={`translate(${POT[0]} ${POT[1]})`}>
        <g className="mf-pot" opacity="0">
          <Pot rx={120} ry={46} depth={100} />
        </g>
      </g>

      {/* Сковорода с соусом */}
      <g transform={`translate(${PAN[0]} ${PAN[1]})`}>
        <g className="mf-pan" opacity="0">
          <Pan rx={150} ry={66}>
            <ellipse className="mf-sauce" cx="0" cy="6" rx="118" ry="44" fill="url(#k-sauce)" opacity="0" />
            {CRUMBS_IN_PAN.map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y}) scale(.42)`}>
                <g className="mf-crumb" opacity="0">
                  <Ingredient kind="mince" seed={i} />
                </g>
              </g>
            ))}
            {PASTA_IN_PAN.map(([x, y, rot], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <g className="mf-pasta" opacity="0">
                  <g transform={`rotate(${rot}) scale(.9)`}>
                    <Ingredient kind="fusilli" />
                  </g>
                </g>
              </g>
            ))}
            {/* Глазунья */}
            <g transform="translate(-14 -4)">
              <g className="mf-fried" opacity="0">
                <path d="M-44 4 Q-50 -22 -18 -26 Q4 -40 26 -24 Q52 -20 44 4 Q40 26 6 24 Q-36 30 -44 4 Z" fill="#fffdf6" />
                <ellipse cx="-2" cy="-4" rx="17" ry="12" fill="url(#k-yolk)" />
                <ellipse cx="-7" cy="-8" rx="5" ry="3" fill="#fff" opacity=".6" />
              </g>
            </g>
            <g transform="translate(66 -2)">
              <g className="mf-sausage-in" opacity="0">
                <g transform="rotate(-58)">
                  <Ingredient kind="sausage" />
                </g>
              </g>
            </g>
            <g transform="translate(26 -26) scale(.8)">
              <g className="mf-herb" opacity="0">
                <path d="M0 0 C-14 -10 -20 -24 -6 -30 C2 -22 8 -12 0 0Z M0 0 C14 -12 28 -12 30 2 C18 6 8 4 0 0Z M0 0 C-4 14 -16 22 -26 14 C-18 4 -10 0 0 0Z" fill="#3f9b3a" />
              </g>
            </g>
          </Pan>
        </g>
      </g>

      {/* Ложка для перемешивания */}
      <g transform={`translate(${PAN[0]} ${PAN[1] - 30})`}>
        <g className="mf-spoon" opacity="0">
          <g transform="rotate(-35)">
            <rect x="-6" y="-150" width="12" height="140" rx="6" fill="url(#k-wood)" />
            <ellipse cx="0" cy="0" rx="20" ry="12" fill="#8a5226" />
          </g>
        </g>
      </g>

      {/* Ингредиенты на доске */}
      {FUSILLI.map(([x, y], i) => (
        <g key={`f${i}`} transform={`translate(${x} ${y})`}>
          <g className="mf-f">
            <g transform={`rotate(${i * 33})`}>
              <Ingredient kind="fusilli" />
            </g>
          </g>
        </g>
      ))}
      {MINCE.map(([x, y], i) => (
        <g key={`m${i}`} transform={`translate(${x} ${y})`}>
          <g className="mf-m">
            <g transform="scale(1.3)">
              <Ingredient kind="mince" seed={i + 4} />
            </g>
          </g>
        </g>
      ))}
      {TOMATO.map(([x, y], i) => (
        <g key={`t${i}`} transform={`translate(${x} ${y})`}>
          <g className="mf-t">
            <Ingredient kind="tomato" />
          </g>
        </g>
      ))}
      <g transform={`translate(${EGG[0]} ${EGG[1]})`}>
        <g className="mf-egg">
          <Ingredient kind="egg" />
        </g>
      </g>
      {/* Половинки скорлупы */}
      <g transform={`translate(${PAN[0] - 14} ${PAN[1] - 110})`}>
        <g className="mf-shell-l" opacity="0">
          <path d="M-16 0 Q-16 -22 0 -24 L-4 -14 L2 -8 L-3 0 Z" fill="#f6e7d0" stroke="#d6bf9b" />
        </g>
        <g className="mf-shell-r" opacity="0">
          <path d="M16 0 Q16 -22 0 -24 L-4 -14 L2 -8 L-3 0 Z" fill="#f6e7d0" stroke="#d6bf9b" />
        </g>
      </g>
      <g transform={`translate(${SAUSAGE[0]} ${SAUSAGE[1]})`}>
        <g className="mf-sausage">
          <Ingredient kind="sausage" />
        </g>
      </g>
    </>
  );
}

const build: SceneBuild = (tl, q) => {
  const board = q('.mf-board');
  const f = q('.mf-f');
  const m = q('.mf-m');
  const t = q('.mf-t');
  const egg = q('.mf-egg');
  const sausage = q('.mf-sausage');
  const pot = q('.mf-pot');
  const pan = q('.mf-pan');

  // 1. Ингредиенты на доске
  tl.fromTo(board, { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0);
  dropIn(tl, [...f, ...m, ...t, ...egg, ...sausage], 0.2, 0.05, 500);

  // 2. Кастрюля и сковорода, огонь
  tl.fromTo(pot, { y: -260, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 1.0);
  tl.fromTo(pan, { y: -260, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 1.15);
  tl.fromTo(q('.mf-flame'), { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.1 }, 1.5);

  tl.addLabel('cook', 1.8);

  // 3. Вода закипает, макароны отправляются в кастрюлю
  tl.fromTo(q('.mf-bubbles'), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 1.8);
  tl.fromTo(q('.mf-potsteam'), { opacity: 0 }, { opacity: 0.8, duration: 0.6 }, 2.0);
  f.forEach((el, i) => {
    const to = [POT[0] - FUSILLI[i][0] + (i - 2.5) * 14, POT[1] + 8 - FUSILLI[i][1]] as const;
    arc(tl, el, [0, 0], to, 2.0 + i * 0.08, { h: 90, dur: 0.6, rot: 120 });
    tl.to(el, { scale: 0.4, opacity: 0, duration: 0.3 }, 2.6 + i * 0.08);
  });

  // 4. Фарш в сковороду — обжариваем
  m.forEach((el, i) => {
    const to = [PAN[0] - MINCE[i][0] + (i ? 30 : -30), PAN[1] - MINCE[i][1]] as const;
    arc(tl, el, [0, 0], to, 2.5 + i * 0.12, { h: 110, dur: 0.6 });
    tl.to(el, { opacity: 0, scale: 1.4, duration: 0.25 }, 3.1 + i * 0.12);
  });
  tl.to(q('.pan-oil'), { opacity: 1, duration: 0.4 }, 2.6);
  tl.fromTo(q('.mf-crumb'), { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, duration: 0.4, stagger: 0.02, ease: 'back.out(2)' }, 3.1);
  tl.fromTo(q('.mf-sizzle'), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 3.1);
  cook(tl, q('.mf-crumb'), 3.3, 0.9);

  // 5. Помидоры — томатный соус
  t.forEach((el, i) => {
    const to = [PAN[0] - TOMATO[i][0] + (i ? 40 : -40), PAN[1] - TOMATO[i][1]] as const;
    arc(tl, el, [0, 0], to, 3.6 + i * 0.12, { h: 120, dur: 0.6, rot: 180 });
    tl.to(el, { opacity: 0, scale: 0.6, duration: 0.25 }, 4.2 + i * 0.12);
  });
  tl.fromTo(q('.mf-sauce'), { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: 'power2.out' }, 4.2);

  // 6. Откидываем макароны: кастрюля наклоняется над сковородой
  tl.to(pot, { x: 110, y: -40, rotation: 32, duration: 0.6, ease: 'power2.inOut' }, 4.7);
  tl.to(q('.mf-bubbles, .mf-potsteam'), { opacity: 0, duration: 0.3 }, 4.7);
  q('.mf-pasta').forEach((el, i) => {
    // старт — у края кастрюли, относительно позиции макаронины в сковороде
    const [px, py] = PASTA_IN_PAN[i];
    const from = [POT[0] + 150 - (PAN[0] + px), POT[1] - 40 - (PAN[1] + py)] as const;
    tl.set(el, { x: from[0], y: from[1] }, 4.9);
    tl.to(el, { opacity: 1, duration: 0.05 }, 4.95 + i * 0.035);
    arc(tl, el, from, [0, 0], 4.95 + i * 0.035, { h: 30, dur: 0.45, rot: 90 });
  });
  tl.to(pot, { x: -360, rotation: 0, opacity: 0, duration: 0.6, ease: 'power2.in' }, 5.6);
  tl.to(q('.mf-flame-pot'), { opacity: 0, duration: 0.3 }, 5.6);

  // 7. Перемешиваем — макароны пропитываются соусом
  tl.fromTo(q('.mf-spoon'), { opacity: 0, y: -80 }, { opacity: 1, y: 0, duration: 0.3 }, 5.6);
  tl.to(
    q('.mf-spoon'),
    { keyframes: { x: [-70, 0, 70, 0, -60, 0, 50, 0], y: [10, 30, 10, -6, 12, 30, 12, 0] }, duration: 1.1, ease: 'none' },
    5.9,
  );
  tl.to(q('.mf-pasta'), { rotation: '+=40', duration: 1.1, ease: 'none', stagger: 0.01 }, 5.9);
  cook(tl, q('.mf-pasta'), 5.9, 0.9);
  tl.to(q('.mf-sauce'), { scale: 0.85, opacity: 0.7, duration: 0.9 }, 6.0);
  tl.to(q('.mf-crumb'), { scale: 0.6, duration: 0.9 }, 6.0);
  tl.to(q('.mf-spoon'), { y: -160, opacity: 0, duration: 0.4, ease: 'power2.in' }, 7.0);

  // 8. Яйцо разбивается — глазунья, сосиска, зелень
  arc(tl, egg[0], [0, 0], [PAN[0] - 14 - EGG[0], PAN[1] - 130 - EGG[1]], 7.0, { h: 60, dur: 0.5 });
  tl.to(egg, { opacity: 0, duration: 0.05 }, 7.55);
  tl.fromTo(q('.mf-shell-l'), { opacity: 1, x: 0, rotation: 0 }, { x: -50, y: -30, rotation: -50, opacity: 0, duration: 0.6 }, 7.55);
  tl.fromTo(q('.mf-shell-r'), { opacity: 1, x: 0, rotation: 0 }, { x: 50, y: -30, rotation: 50, opacity: 0, duration: 0.6 }, 7.55);
  tl.fromTo(q('.mf-fried'), { opacity: 0, scale: 0.2, y: -80 }, { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: 'back.out(1.4)' }, 7.6);
  arc(tl, sausage[0], [0, 0], [PAN[0] + 66 - SAUSAGE[0], PAN[1] - 2 - SAUSAGE[1]], 7.8, { h: 120, dur: 0.6, rot: -58 });
  tl.to(sausage, { opacity: 0, duration: 0.05 }, 8.4);
  tl.to(q('.mf-sausage-in'), { opacity: 1, duration: 0.05 }, 8.4);
  tl.fromTo(q('.mf-herb'), { opacity: 0, y: -120, rotation: -90 }, { opacity: 1, y: 0, rotation: 0, duration: 0.5, ease: 'bounce.out' }, 8.5);

  // 9. Камера: сковорода в центр
  tl.to(board, { y: 180, opacity: 0, duration: 0.6, ease: 'power2.in' }, 8.4);
  tl.to(pan, { x: 400 - PAN[0], y: 380 - PAN[1], scale: 1.2, duration: 0.8, ease: 'power2.inOut' }, 8.7);
  tl.to(q('.mf-sizzle, .mf-flame'), { opacity: 0, duration: 0.4 }, 8.7);

  tl.addLabel('serve', 9.4);
  gsap.set(q('.mf-spoon'), { transformOrigin: '50% 100%' });
};

export function MakaronyScene(props: SceneProps) {
  return (
    <CookingScene
      {...props}
      art={<Art />}
      build={build}
      fx={
        <>
          <Flame className="mf-flame mf-flame-pot" x={POT[0]} y={402} w={170} count={7} />
          <Flame className="mf-flame" x={PAN[0]} y={404} w={200} count={8} />
          <Bubbles className="mf-bubbles" x={POT[0]} y={POT[1] + 10} w={190} count={18} />
          <Steam className="mf-potsteam" x={POT[0]} y={POT[1] - 10} w={200} count={6} />
          <Sparks className="mf-sizzle" x={PAN[0]} y={PAN[1] - 6} w={220} count={14} />
        </>
      }
    />
  );
}

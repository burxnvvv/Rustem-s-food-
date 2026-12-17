import type { Dish } from '../../data/dishes';
import { arc, dropIn } from '../../lib/gsap';
import { CookingScene, type SceneBuild } from '../CookingScene';
import { Board, Grill } from '../kitchen/Cookware';
import { Smoke, Sparks } from '../kitchen/fx';
import { Ingredient } from '../kitchen/Ingredient';

type SceneProps = { dish: Dish; index: number; total: number };

const BOWL = [195, 478] as const;
const SKEWERS = [470, 528, 586].map((y) => [500, y] as const);
const ON_GRILL = [356, 390, 424].map((y) => [400, y] as const);
const GRILL = [400, 430] as const;

/** Шампур с люля: сырой фарш → румяный, с отпечатками пальцев и следами решётки */
function Skewer() {
  return (
    <g>
      <ellipse cx="10" cy="20" rx="190" ry="8" fill="#000" opacity=".2" />
      <line x1="-200" y1="0" x2="198" y2="0" stroke="url(#k-steel)" strokeWidth="5" strokeLinecap="round" />
      <circle cx="-214" cy="0" r="13" fill="none" stroke="#9aa0a6" strokeWidth="4" />
      <g className="l-log" opacity="0">
        <rect x="-130" y="-17" width="260" height="34" rx="17" fill="url(#k-kebab-raw)" />
        {[...Array(9)].map((_, i) => (
          <path key={i} d={`M${-104 + i * 26} -14 q-5 14 0 28`} stroke="#7c2b33" strokeOpacity=".55" strokeWidth="2.5" fill="none" />
        ))}
        <g className="ck" opacity="0">
          <rect x="-130" y="-17" width="260" height="34" rx="17" fill="url(#k-kebab-done)" />
          {[...Array(9)].map((_, i) => (
            <path key={i} d={`M${-104 + i * 26} -14 q-5 14 0 28`} stroke="#3b1c0c" strokeOpacity=".6" strokeWidth="2.5" fill="none" />
          ))}
          <rect x="-118" y="-12" width="236" height="6" rx="3" fill="#e7a26a" opacity=".45" />
        </g>
        <g className="l-marks" opacity="0">
          {[...Array(7)].map((_, i) => (
            <path key={i} d={`M${-96 + i * 32} -15 l-12 30`} stroke="#22100a" strokeWidth="4" strokeLinecap="round" opacity=".75" />
          ))}
        </g>
      </g>
    </g>
  );
}

function Art() {
  return (
    <>
      <g transform="translate(400 530)">
        <Board className="l-board" rx={330} ry={125} />
      </g>

      <g transform={`translate(${GRILL[0]} ${GRILL[1]})`}>
        <g className="l-grill" opacity="0">
          <Grill w={560} />
        </g>
      </g>

      {/* Миска с фаршем */}
      <g transform={`translate(${BOWL[0]} ${BOWL[1]})`}>
        <g className="l-bowl">
          <ellipse cx="0" cy="26" rx="86" ry="20" fill="#000" opacity=".25" />
          <path d="M-80 0 Q-74 44 0 48 Q74 44 80 0 Z" fill="#3b5a43" />
          <ellipse cx="0" cy="0" rx="80" ry="28" fill="#4d7a5a" />
          <ellipse cx="0" cy="4" rx="66" ry="20" fill="url(#k-raw)" />
          {[...Array(12)].map((_, i) => (
            <circle key={i} cx={Math.cos(i * 1.7) * (10 + (i % 4) * 12)} cy={4 + Math.sin(i * 1.7) * (4 + (i % 4) * 3)} r="3" fill="#f0a3a3" opacity=".7" />
          ))}
        </g>
      </g>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${BOWL[0] - 20 + i * 40} ${BOWL[1]})`}>
          <g className="l-onion">
            <g transform="scale(.7)">
              <Ingredient kind="onion" />
            </g>
          </g>
        </g>
      ))}

      {SKEWERS.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="l-skewer">
            <Skewer />
          </g>
        </g>
      ))}
      {SKEWERS.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="l-ball" opacity="0">
            <ellipse rx="34" ry="24" fill="url(#k-raw)" />
            <circle cx="-8" cy="-6" r="3" fill="#f0a3a3" />
            <circle cx="10" cy="4" r="3" fill="#f0a3a3" />
          </g>
        </g>
      ))}
    </>
  );
}

const build: SceneBuild = (tl, q) => {
  const board = q('.l-board');
  const bowl = q('.l-bowl');
  const onions = q('.l-onion');
  const skewers = q('.l-skewer');
  const balls = q('.l-ball');
  const logs = q('.l-log');

  // 1. Фарш, лук, шампуры
  tl.fromTo(board, { y: 140, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0);
  dropIn(tl, bowl, 0.2);
  tl.fromTo(onions, { y: -300, opacity: 0 }, { y: -6, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.in' }, 0.5);
  tl.to(onions, { scale: 0.2, opacity: 0, duration: 0.35, stagger: 0.1 }, 1.0);
  tl.fromTo(skewers, { x: 520, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power3.out' }, 0.6);

  // 2. Формируем люля на каждом шампуре
  balls.forEach((el, i) => {
    const t = 1.3 + i * 0.55;
    const from = [BOWL[0] - SKEWERS[i][0], BOWL[1] - SKEWERS[i][1]] as const;
    tl.set(el, { x: from[0], y: from[1], scale: 0.6 }, t - 0.01);
    tl.to(el, { opacity: 1, duration: 0.05 }, t);
    arc(tl, el, from, [0, 0], t, { h: 80, dur: 0.4, scale: 1 });
    tl.to(el, { scaleX: 2.6, scaleY: 0.75, opacity: 0, duration: 0.35 }, t + 0.4);
    tl.fromTo(logs[i], { opacity: 0, scaleX: 0.2, scaleY: 1.4 }, { opacity: 1, scaleX: 1, scaleY: 1, duration: 0.45, ease: 'back.out(1.4)' }, t + 0.4);
  });
  tl.to(bowl, { y: 80, opacity: 0, duration: 0.5, ease: 'power2.in' }, 3.0);

  tl.addLabel('cook', 3.2);

  // 3. Мангал и угли
  tl.to(board, { y: 200, opacity: 0, duration: 0.6, ease: 'power2.in' }, 3.2);
  tl.fromTo(q('.l-grill'), { y: 260, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 3.25);
  tl.fromTo(q('.coal-glow'), { opacity: 0 }, { opacity: 1, duration: 0.8 }, 3.6);
  tl.fromTo(q('.l-embers'), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 3.8);
  skewers.forEach((el, i) => {
    const to = [ON_GRILL[i][0] - SKEWERS[i][0], ON_GRILL[i][1] - SKEWERS[i][1]] as const;
    arc(tl, el, [0, 0], to, 3.7 + i * 0.12, { h: 70, dur: 0.55 });
  });
  tl.fromTo(q('.l-smoke'), { opacity: 0 }, { opacity: 1, duration: 0.8 }, 4.4);

  // 4. Жарим и поворачиваем шампуры
  tl.to(q('.l-log .ck'), { opacity: 0.45, duration: 0.7 }, 4.4);
  const turn = (at: number) =>
    tl.to(logs, { keyframes: { scaleY: [0.15, 1] }, duration: 0.4, stagger: 0.1, ease: 'power1.inOut' }, at);
  turn(5.1);
  tl.to(q('.l-marks'), { opacity: 1, duration: 0.3, stagger: 0.1 }, 5.3);
  tl.to(q('.l-log .ck'), { opacity: 1, duration: 0.8 }, 5.5);
  tl.to(q('.coal-glow'), { keyframes: { opacity: [0.6, 1, 0.7, 1] }, duration: 1.2, ease: 'none' }, 5.3);
  turn(6.2);

  // 5. Снимаем с огня
  tl.to(skewers, { y: (i) => ON_GRILL[i][1] - SKEWERS[i][1] - 40, duration: 0.5, stagger: 0.08 }, 6.9);
  tl.to(q('.l-embers'), { opacity: 0, duration: 0.4 }, 7.0);

  tl.addLabel('serve', 7.4);
};

export function LyulyaScene(props: SceneProps) {
  return (
    <CookingScene
      {...props}
      art={<Art />}
      build={build}
      fx={
        <>
          <Smoke className="l-smoke" x={GRILL[0]} y={GRILL[1] - 40} w={420} count={8} />
          <Sparks className="l-embers" x={GRILL[0]} y={GRILL[1] - 26} w={460} count={14} hot />
        </>
      }
    />
  );
}

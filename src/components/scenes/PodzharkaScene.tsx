import type { Dish } from '../../data/dishes';
import { arc, cook, dropIn, gsap } from '../../lib/gsap';
import { CookingScene, type SceneBuild } from '../CookingScene';
import { Board, Pan, Pot } from '../kitchen/Cookware';
import { Bubbles, Flame, Smoke, Sparks } from '../kitchen/fx';
import { Ingredient } from '../kitchen/Ingredient';

type SceneProps = { dish: Dish; index: number; total: number };

const PAN = [370, 300] as const;
const FRYER = [625, 285] as const;
const CHUNK = [280, 575] as const;
const CUBES = [
  [-52, -18],
  [0, -22],
  [52, -14],
  [-40, 18],
  [10, 20],
  [58, 22],
] as const;
// позиции кубиков внутри сковороды (относительно центра)
const IN_PAN = [
  [-62, -8],
  [-14, -18],
  [38, -10],
  [-36, 16],
  [14, 12],
  [62, 14],
] as const;
const ONION = [
  [470, 572],
  [516, 600],
] as const;
const ONION_IN_PAN = [
  [-90, 6],
  [88, -4],
] as const;
const POTATO = [575, 600, 625, 650, 675].map((x, i) => [x, 590 - (i % 2) * 14] as const);
const DILL = [712, 600] as const;

function Art() {
  return (
    <>
      <g transform="translate(400 590)">
        <Board className="pz-board" rx={340} ry={84} />
      </g>

      <g transform={`translate(${FRYER[0]} ${FRYER[1]})`}>
        <g className="pz-fryer" opacity="0">
          <Pot rx={100} ry={40} depth={96} liquid="oil">
            {[-36, -16, 4, 24, 40].map((x, i) => (
              <g key={i} transform={`translate(${x} ${6 + (i % 2) * 4})`}>
                <g className="pz-fry" opacity="0">
                  <rect x="-5" y="-30" width="10" height="44" rx="3" fill="url(#k-fry)" transform={`rotate(${(i - 2) * 9})`} />
                </g>
              </g>
            ))}
          </Pot>
        </g>
      </g>

      <g transform={`translate(${PAN[0]} ${PAN[1]})`}>
        <g className="pz-pan" opacity="0">
          <Pan rx={172} ry={76}>
            {IN_PAN.map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <g className="pz-in" opacity="0">
                  <g transform="scale(1.15)">
                    <Ingredient kind="meat" seed={i} />
                  </g>
                </g>
              </g>
            ))}
            {ONION_IN_PAN.map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <g className="pz-onion-in" opacity="0">
                  <Ingredient kind="onion" />
                </g>
              </g>
            ))}
            <g transform="translate(20 -30)">
              <g className="pz-dill-in" opacity="0">
                <Ingredient kind="dill" />
              </g>
            </g>
          </Pan>
        </g>
      </g>

      {/* Кусок мяса и нож */}
      <g transform={`translate(${CHUNK[0]} ${CHUNK[1]})`}>
        <g className="pz-chunk">
          <ellipse cx="0" cy="22" rx="94" ry="16" fill="#000" opacity=".25" />
          <path d="M-86 -10 Q-80 -40 -20 -38 Q50 -44 86 -18 Q96 12 60 26 Q-10 40 -70 22 Q-94 10 -86 -10Z" fill="url(#k-raw)" />
          <path d="M-60 -16 Q-10 -30 50 -20 M-50 6 Q0 -6 60 2" stroke="#ffd1d1" strokeOpacity=".5" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      </g>
      {CUBES.map(([x, y], i) => (
        <g key={i} transform={`translate(${CHUNK[0] + x} ${CHUNK[1] + y})`}>
          <g className="pz-cube" opacity="0">
            <Ingredient kind="meat" seed={i} />
          </g>
        </g>
      ))}
      <g transform={`translate(${CHUNK[0]} ${CHUNK[1] - 20})`}>
        <g className="pz-knife" opacity="0">
          <path d="M-70 -6 L60 -14 Q80 -10 74 4 L-70 8 Z" fill="url(#k-steel)" />
          <rect x="-130" y="-8" width="64" height="18" rx="7" fill="url(#k-handle)" />
          <circle cx="-110" cy="1" r="2.5" fill="#c9ccd0" />
          <circle cx="-88" cy="1" r="2.5" fill="#c9ccd0" />
        </g>
      </g>

      {ONION.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="pz-onion">
            <Ingredient kind="onion" />
          </g>
        </g>
      ))}
      {POTATO.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="pz-potato">
            <g transform={`rotate(${(i - 2) * 12})`}>
              <Ingredient kind="potato" />
            </g>
          </g>
        </g>
      ))}
      <g transform={`translate(${DILL[0]} ${DILL[1]})`}>
        <g className="pz-dill">
          <Ingredient kind="dill" />
        </g>
      </g>
    </>
  );
}

const build: SceneBuild = (tl, q) => {
  const board = q('.pz-board');
  const chunk = q('.pz-chunk');
  const cubes = q('.pz-cube');
  const inPan = q('.pz-in');
  const pan = q('.pz-pan');
  const knife = q('.pz-knife');
  const onions = q('.pz-onion');
  const potatoes = q('.pz-potato');

  // 1. Свежее мясо и овощи
  tl.fromTo(board, { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0);
  dropIn(tl, [...chunk, ...onions, ...potatoes, ...q('.pz-dill')], 0.2, 0.06, 520);

  // 2. Нарезаем мясо кубиками
  tl.fromTo(knife, { opacity: 0, x: -200, y: -120 }, { opacity: 1, x: -60, y: -60, duration: 0.35 }, 0.9);
  tl.to(
    knife,
    {
      keyframes: [
        { y: 0, duration: 0.12 },
        { y: -60, x: -10, duration: 0.12 },
        { y: 0, duration: 0.12 },
        { y: -60, x: 40, duration: 0.12 },
        { y: 0, duration: 0.12 },
        { y: -120, x: 220, opacity: 0, duration: 0.3 },
      ],
      ease: 'power1.inOut',
    },
    1.25,
  );
  tl.to(chunk, { opacity: 0, duration: 0.15 }, 1.9);
  tl.fromTo(
    cubes,
    { opacity: 0, x: (i) => -CUBES[i][0] * 0.6, y: (i) => -CUBES[i][1] * 0.6 },
    { opacity: 1, x: 0, y: 0, duration: 0.4, stagger: 0.04, ease: 'back.out(2)' },
    1.9,
  );

  // 3. Раскалённая сковорода
  tl.fromTo(pan, { y: -280, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, 2.1);
  tl.fromTo(q('.pz-flame'), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 2.4);
  tl.to(q('.pan-oil'), { opacity: 1, duration: 0.4 }, 2.5);

  tl.addLabel('cook', 2.6);

  // 4. Мясо — на сковороду, искры и шипение
  cubes.forEach((el, i) => {
    const to = [PAN[0] + IN_PAN[i][0] - (CHUNK[0] + CUBES[i][0]), PAN[1] + IN_PAN[i][1] - (CHUNK[1] + CUBES[i][1])] as const;
    arc(tl, el, [0, 0], to, 2.7 + i * 0.08, { h: 80, dur: 0.5, rot: 90, scale: 1.15 });
    tl.to(el, { opacity: 0, duration: 0.02 }, 3.2 + i * 0.08);
    tl.to(inPan[i], { opacity: 1, duration: 0.02 }, 3.2 + i * 0.08);
  });
  tl.fromTo(q('.pz-sizzle'), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 3.2);
  tl.fromTo(q('.pz-smoke'), { opacity: 0 }, { opacity: 0.9, duration: 0.6 }, 3.4);
  cook(tl, inPan, 3.4, 1.8);

  // 5. Подброс на сковороде
  const toss = (at: number) => {
    tl.to(pan, { keyframes: { x: [18, -6, 0], y: [-18, 4, 0], rotation: [-5, 2, 0] }, duration: 0.5, ease: 'none' }, at);
    tl.to(q('.pz-in, .pz-onion-in'), { keyframes: { y: [-80, 0] }, rotation: '+=140', duration: 0.55, stagger: 0.02, ease: 'power1.inOut' }, at + 0.05);
  };
  toss(4.0);

  // 6. Лук
  onions.forEach((el, i) => {
    const to = [PAN[0] + ONION_IN_PAN[i][0] - ONION[i][0], PAN[1] + ONION_IN_PAN[i][1] - ONION[i][1]] as const;
    arc(tl, el, [0, 0], to, 4.6 + i * 0.1, { h: 100, dur: 0.5 });
    tl.to(el, { opacity: 0, duration: 0.02 }, 5.1 + i * 0.1);
    tl.to(q('.pz-onion-in')[i], { opacity: 1, duration: 0.02 }, 5.1 + i * 0.1);
  });
  cook(tl, q('.pz-onion-in'), 5.3, 0.9);
  toss(5.5);

  // 7. Картофель фри во фритюре
  tl.to(pan, { x: -120, scale: 0.86, duration: 0.6, ease: 'power2.inOut' }, 6.1);
  const kw = () => (q('.kitchen')[0] as HTMLElement).offsetWidth;
  tl.to(q('.pz-flame, .pz-sizzle, .pz-smoke'), { x: () => -(120 / 800) * kw(), scale: 0.86, duration: 0.6, ease: 'power2.inOut' }, 6.1);
  tl.fromTo(q('.pz-fryer'), { x: 260, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, 6.1);
  tl.fromTo(q('.pz-bubbles'), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 6.6);
  potatoes.forEach((el, i) => {
    const to = [FRYER[0] + (i - 2) * 18 - POTATO[i][0], FRYER[1] + 4 - POTATO[i][1]] as const;
    arc(tl, el, [0, 0], to, 6.6 + i * 0.07, { h: 90, dur: 0.5 });
    tl.to(el, { opacity: 0, y: '+=10', duration: 0.15 }, 7.1 + i * 0.07);
  });
  tl.fromTo(q('.pz-fry'), { opacity: 0, y: 30 }, { opacity: 1, y: -18, duration: 0.5, stagger: 0.06, ease: 'back.out(2)' }, 7.6);

  // 8. Зелень сверху и подача
  const [dill] = q('.pz-dill');
  arc(tl, dill, [0, 0], [PAN[0] - 120 + 20 * 0.86 - DILL[0], PAN[1] - 30 * 0.86 - DILL[1]], 7.9, { h: 120, dur: 0.6, rot: -40 });
  tl.to(dill, { opacity: 0, duration: 0.05 }, 8.5);
  tl.to(q('.pz-dill-in'), { opacity: 1, duration: 0.05 }, 8.5);
  tl.to([...board], { y: 180, opacity: 0, duration: 0.6, ease: 'power2.in' }, 8.4);

  tl.addLabel('serve', 9.0);
  gsap.set(pan, { transformOrigin: '50% 50%' });
};

export function PodzharkaScene(props: SceneProps) {
  return (
    <CookingScene
      {...props}
      art={<Art />}
      build={build}
      fx={
        <>
          <Flame className="pz-flame" x={PAN[0]} y={388} w={230} count={9} />
          <Sparks className="pz-sizzle" x={PAN[0]} y={PAN[1] - 6} w={240} count={20} hot />
          <Smoke className="pz-smoke" x={PAN[0]} y={PAN[1] - 30} w={240} count={6} />
          <Bubbles className="pz-bubbles" x={FRYER[0]} y={FRYER[1] + 10} w={150} count={16} />
        </>
      }
    />
  );
}

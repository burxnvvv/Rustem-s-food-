import type { Dish } from '../../data/dishes';
import { arc, cook, dropIn } from '../../lib/gsap';
import { CookingScene, type SceneBuild } from '../CookingScene';
import { Board, Pan } from '../kitchen/Cookware';
import { Flame, Sparks, Steam } from '../kitchen/fx';
import { Ingredient } from '../kitchen/Ingredient';

type SceneProps = { dish: Dish; index: number; total: number };

const SK = [400, 315] as const; // чугунная сковорода
const FILLET = [285, 580] as const;
const PIECES = [...Array(8)].map((_, i) => [(i % 4) * 40 - 60, Math.floor(i / 4) * 30 - 14] as const);
const IN_SK = [
  [-80, -10],
  [-30, -24],
  [24, -20],
  [76, -6],
  [-56, 22],
  [-4, 8],
  [48, 22],
  [96, 22],
] as const;
const PEPPER = [
  [470, 575],
  [505, 598],
  [540, 572],
] as const;
const PEP_IN = [
  [-100, 30],
  [30, -36],
  [118, 10],
] as const;
const TOMATO = [600, 590] as const;
const TOM_IN = [-120, -2] as const;
const ONION = [655, 572] as const;
const ON_IN = [62, -32] as const;
const DILL = [710, 600] as const;
const FRIES_IN = [...Array(9)].map((_, i) => {
  const a = Math.PI * 0.15 + (i / 8) * Math.PI * 0.7;
  return [Math.cos(a) * 150, Math.sin(a) * 48 + 2, ((i * 37) % 60) - 30] as const;
});
const SEEDS = [...Array(30)].map((_, i) => [Math.cos(i * 2.4) * (20 + (i % 5) * 26), Math.sin(i * 2.4) * (10 + (i % 5) * 10)] as const);

function Art() {
  return (
    <>
      <g transform="translate(400 595)">
        <Board className="z-board" rx={340} ry={82} />
      </g>

      <g transform={`translate(${SK[0]} ${SK[1]})`}>
        <g className="z-sk" opacity="0">
          {/* ушки чугунной сковороды */}
          <path d="M-236 -6 Q-262 -6 -262 8 Q-262 22 -234 22" stroke="#1a1a1c" strokeWidth="12" fill="none" />
          <path d="M236 -6 Q262 -6 262 8 Q262 22 234 22" stroke="#1a1a1c" strokeWidth="12" fill="none" />
          <Pan rx={232} ry={98} handle={false}>
            {FRIES_IN.map(([x, y, r], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <g className="z-fry" opacity="0">
                  <rect x="-5" y="-26" width="10" height="52" rx="3" fill="url(#k-fry)" transform={`rotate(${r + 60})`} />
                </g>
              </g>
            ))}
            {IN_SK.map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <g className="z-in" opacity="0">
                  <g transform="scale(1.25)">
                    <Ingredient kind="chicken" seed={i} />
                  </g>
                </g>
              </g>
            ))}
            {PEP_IN.map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <g className="z-pep-in" opacity="0">
                  <Ingredient kind="pepper" />
                </g>
              </g>
            ))}
            <g transform={`translate(${TOM_IN[0]} ${TOM_IN[1]})`}>
              <g className="z-tom-in" opacity="0">
                <path d="M-22 0 A22 16 0 0 1 22 0 Z" fill="url(#k-tomato)" />
                <path d="M-14 -2 A14 9 0 0 1 14 -2" fill="none" stroke="#ffd5a0" strokeWidth="2" />
              </g>
            </g>
            <g transform={`translate(${ON_IN[0]} ${ON_IN[1]})`}>
              <g className="z-on-in" opacity="0">
                <Ingredient kind="onion" />
                <g transform="translate(26 6)">
                  <Ingredient kind="onion" />
                </g>
              </g>
            </g>
            <g transform="translate(20 -24)">
              <g className="z-dill-in" opacity="0">
                <Ingredient kind="dill" />
              </g>
            </g>
            {SEEDS.map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <ellipse className="z-seed" rx="2.6" ry="1.6" fill="#fff6dc" opacity="0" />
              </g>
            ))}
          </Pan>
        </g>
      </g>

      {/* Лопатка */}
      <g transform={`translate(${SK[0]} ${SK[1] - 10})`}>
        <g className="z-spat" opacity="0">
          <g transform="rotate(30)">
            <rect x="-5" y="-190" width="10" height="150" rx="5" fill="url(#k-handle)" />
            <path d="M-26 -44 H26 L22 0 H-22 Z" fill="url(#k-steel)" />
          </g>
        </g>
      </g>

      {/* Филе и нож */}
      <g transform={`translate(${FILLET[0]} ${FILLET[1]})`}>
        <g className="z-fillet">
          <ellipse cx="0" cy="22" rx="100" ry="14" fill="#000" opacity=".22" />
          <path d="M-96 0 Q-90 -36 -20 -34 Q60 -40 98 -10 Q104 16 60 24 Q-20 36 -80 20 Q-100 14 -96 0Z" fill="url(#k-chicken-raw)" stroke="#c27b6d" />
          <path d="M-60 -14 Q0 -26 60 -12" stroke="#fff" strokeOpacity=".4" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      </g>
      {PIECES.map(([x, y], i) => (
        <g key={i} transform={`translate(${FILLET[0] + x} ${FILLET[1] + y})`}>
          <g className="z-piece" opacity="0">
            <Ingredient kind="chicken" seed={i} />
          </g>
        </g>
      ))}
      <g transform={`translate(${FILLET[0]} ${FILLET[1] - 10})`}>
        <g className="z-knife" opacity="0">
          <path d="M-6 -150 L6 -150 L8 10 Q0 24 -8 10 Z" fill="url(#k-steel)" />
          <rect x="-8" y="-210" width="16" height="62" rx="6" fill="url(#k-handle)" />
        </g>
      </g>

      {PEPPER.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="z-pep">
            <Ingredient kind="pepper" />
          </g>
        </g>
      ))}
      <g transform={`translate(${TOMATO[0]} ${TOMATO[1]})`}>
        <g className="z-tom">
          <Ingredient kind="tomato" />
        </g>
      </g>
      <g transform={`translate(${ONION[0]} ${ONION[1]})`}>
        <g className="z-on">
          <Ingredient kind="onion" />
        </g>
      </g>
      <g transform={`translate(${DILL[0]} ${DILL[1]})`}>
        <g className="z-dill">
          <Ingredient kind="dill" />
        </g>
      </g>
    </>
  );
}

const build: SceneBuild = (tl, q) => {
  const board = q('.z-board');
  const fillet = q('.z-fillet');
  const pieces = q('.z-piece');
  const inSk = q('.z-in');
  const sk = q('.z-sk');
  const knife = q('.z-knife');
  const peps = q('.z-pep');
  const pepIn = q('.z-pep-in');

  // 1. Филе и овощи
  tl.fromTo(board, { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0);
  dropIn(tl, [...fillet, ...peps, ...q('.z-tom, .z-on, .z-dill')], 0.2, 0.06, 520);

  // 2. Режем курицу на кусочки
  tl.fromTo(knife, { opacity: 0, y: -160, x: -80 }, { opacity: 1, y: -40, x: -60, duration: 0.3 }, 0.9);
  tl.to(
    knife,
    {
      keyframes: [
        { y: 0, duration: 0.1 },
        { y: -40, x: -20, duration: 0.1 },
        { y: 0, duration: 0.1 },
        { y: -40, x: 20, duration: 0.1 },
        { y: 0, duration: 0.1 },
        { y: -40, x: 60, duration: 0.1 },
        { y: 0, duration: 0.1 },
        { y: -220, x: 160, opacity: 0, duration: 0.3 },
      ],
    },
    1.2,
  );
  tl.to(fillet, { opacity: 0, duration: 0.12 }, 1.95);
  tl.fromTo(
    pieces,
    { opacity: 0, x: (i) => -PIECES[i][0] * 0.5, y: (i) => -PIECES[i][1] * 0.5 },
    { opacity: 1, x: 0, y: 0, duration: 0.4, stagger: 0.03, ease: 'back.out(2.4)' },
    1.95,
  );

  // 3. Чугунная сковорода на сильном огне
  tl.fromTo(sk, { y: -300, opacity: 0, scale: 0.8 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out' }, 2.2);
  tl.fromTo(q('.z-flame'), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 2.5);
  tl.to(q('.pan-oil'), { opacity: 1, duration: 0.4 }, 2.6);

  tl.addLabel('cook', 2.7);

  // 4. Курица на сковороду — «жиз»
  pieces.forEach((el, i) => {
    const to = [SK[0] + IN_SK[i][0] - (FILLET[0] + PIECES[i][0]), SK[1] + IN_SK[i][1] - (FILLET[1] + PIECES[i][1])] as const;
    arc(tl, el, [0, 0], to, 2.8 + i * 0.06, { h: 90, dur: 0.5, rot: 120, scale: 1.25 });
    tl.to(el, { opacity: 0, duration: 0.02 }, 3.3 + i * 0.06);
    tl.to(inSk[i], { opacity: 1, duration: 0.02 }, 3.3 + i * 0.06);
  });
  tl.fromTo(q('.z-sizzle'), { opacity: 0 }, { opacity: 1, duration: 0.25 }, 3.3);
  tl.fromTo(q('.z-steam'), { opacity: 0 }, { opacity: 0.9, duration: 0.6 }, 3.5);
  cook(tl, inSk, 3.6, 2.2);

  // 5. Лопатка перемешивает
  tl.fromTo(q('.z-spat'), { opacity: 0, y: -120 }, { opacity: 1, y: 0, duration: 0.3 }, 3.9);
  tl.to(q('.z-spat'), { keyframes: { x: [-110, 90, -70, 60, 0], y: [10, 24, 6, 20, 0] }, duration: 1.0, ease: 'none' }, 4.2);
  tl.to(inSk, { keyframes: { x: [8, -8, 6, 0] }, rotation: '+=60', duration: 1.0, stagger: 0.02, ease: 'none' }, 4.2);
  tl.to(q('.z-spat'), { y: -200, opacity: 0, duration: 0.35 }, 5.2);

  // 6. Перец, помидор, лук
  peps.forEach((el, i) => {
    const to = [SK[0] + PEP_IN[i][0] - PEPPER[i][0], SK[1] + PEP_IN[i][1] - PEPPER[i][1]] as const;
    arc(tl, el, [0, 0], to, 5.0 + i * 0.08, { h: 110, dur: 0.5 });
    tl.to(el, { opacity: 0, duration: 0.02 }, 5.5 + i * 0.08);
    tl.to(pepIn[i], { opacity: 1, duration: 0.02 }, 5.5 + i * 0.08);
  });
  cook(tl, pepIn, 5.7, 0.8);
  const [tom] = q('.z-tom');
  arc(tl, tom, [0, 0], [SK[0] + TOM_IN[0] - TOMATO[0], SK[1] + TOM_IN[1] - TOMATO[1]], 5.3, { h: 130, dur: 0.55, rot: 180 });
  tl.to(tom, { opacity: 0, duration: 0.02 }, 5.85);
  tl.to(q('.z-tom-in'), { opacity: 1, duration: 0.02 }, 5.85);
  const [on] = q('.z-on');
  arc(tl, on, [0, 0], [SK[0] + ON_IN[0] - ONION[0], SK[1] + ON_IN[1] - ONION[1]], 5.6, { h: 130, dur: 0.55 });
  tl.to(on, { opacity: 0, duration: 0.02 }, 6.15);
  tl.to(q('.z-on-in'), { opacity: 1, duration: 0.02 }, 6.15);

  // 7. Картофель по краю, кунжут дождём, зелень
  tl.fromTo(q('.z-fry'), { opacity: 0, y: -240 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.04, ease: 'bounce.out' }, 6.3);
  tl.fromTo(q('.z-seed'), { opacity: 0, y: -200 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.015, ease: 'power2.in' }, 6.9);
  const [dill] = q('.z-dill');
  arc(tl, dill, [0, 0], [SK[0] + 20 - DILL[0], SK[1] - 24 - DILL[1]], 7.3, { h: 120, dur: 0.55, rot: -30 });
  tl.to(dill, { opacity: 0, duration: 0.02 }, 7.85);
  tl.to(q('.z-dill-in'), { opacity: 1, duration: 0.02 }, 7.85);
  tl.to(board, { y: 180, opacity: 0, duration: 0.6, ease: 'power2.in' }, 7.6);
  tl.to(q('.z-steam'), { scale: 1.3, opacity: 1, duration: 0.5 }, 7.9);
  tl.to(sk, { y: 50, scale: 1.08, duration: 0.7, ease: 'power2.inOut' }, 7.9);

  tl.addLabel('serve', 8.6);
};

export function ZhizScene(props: SceneProps) {
  return (
    <CookingScene
      {...props}
      art={<Art />}
      build={build}
      fx={
        <>
          <Flame className="z-flame" x={SK[0]} y={430} w={300} count={11} />
          <Sparks className="z-sizzle" x={SK[0]} y={SK[1] - 8} w={300} count={24} hot />
          <Steam className="z-steam" x={SK[0]} y={SK[1] - 30} w={300} count={8} />
        </>
      }
    />
  );
}

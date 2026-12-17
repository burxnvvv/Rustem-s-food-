import type { Dish } from '../../data/dishes';
import { arc, dropIn, cook, jiggle, gsap } from '../../lib/gsap';
import { CookingScene, type SceneBuild } from '../CookingScene';
import { Board, Lid, Steamer } from '../kitchen/Cookware';
import { Flame, Steam } from '../kitchen/fx';
import { Ingredient } from '../kitchen/Ingredient';

type SceneProps = { dish: Dish; index: number; total: number };

// Позиции раскатанных кружков теста на доске
const ROW = [160, 262, 364, 466, 568].map((x) => [x, 560] as const);
// Куда манты ложатся в ярус пароварки
const IN_STEAMER = [
  [338, 292],
  [400, 278],
  [462, 292],
  [366, 316],
  [434, 316],
] as const;
const BOWL = [610, 452] as const;
const DOUGH = [250, 455] as const;

/** Сформированный мант (вид 3/4): мешочек со складками */
function Manti() {
  return (
    <g>
      <ellipse cx="0" cy="16" rx="34" ry="9" fill="#000" opacity=".22" />
      <path
        d="M-32 6 Q-36 -8 -20 -14 Q-12 -26 0 -18 Q12 -26 20 -14 Q36 -8 32 6 Q18 20 0 18 Q-18 20 -32 6 Z"
        fill="url(#k-dough)"
        stroke="#cdb57f"
        strokeWidth="1.2"
      />
      <g className="ck" opacity="0">
        <path
          d="M-32 6 Q-36 -8 -20 -14 Q-12 -26 0 -18 Q12 -26 20 -14 Q36 -8 32 6 Q18 20 0 18 Q-18 20 -32 6 Z"
          fill="url(#k-dough-steamed)"
          stroke="#b49c60"
          strokeWidth="1.2"
        />
        <path d="M-18 4 Q-8 10 4 6" stroke="#fff" strokeOpacity=".5" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
      <path d="M-20 -14 Q-10 -4 0 -18 M20 -14 Q10 -4 0 -18 M0 -18 V2" stroke="#c7ae74" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Art() {
  return (
    <>
      <g transform="translate(400 500)">
        <Board className="m-board" rx={330} ry={125} />
      </g>

      {/* Тесто — шар, который раскатывается в пласт */}
      <g transform={`translate(${DOUGH[0]} ${DOUGH[1]})`}>
        <g className="m-dough">
          <ellipse cx="0" cy="8" rx="50" ry="16" fill="#000" opacity=".2" />
          <ellipse cx="0" cy="0" rx="46" ry="28" fill="url(#k-dough)" />
          <ellipse cx="-12" cy="-10" rx="16" ry="6" fill="#fff" opacity=".45" />
        </g>
      </g>

      {/* Миска с начинкой */}
      <g transform={`translate(${BOWL[0]} ${BOWL[1]})`}>
        <g className="m-bowl">
          <ellipse cx="0" cy="26" rx="92" ry="22" fill="#000" opacity=".25" />
          <path d="M-86 0 Q-80 46 0 50 Q80 46 86 0 Z" fill="#e9e6df" />
          <ellipse cx="0" cy="0" rx="86" ry="30" fill="#f7f5f0" />
          <ellipse cx="0" cy="3" rx="74" ry="23" fill="#d9d4ca" />
          <g className="m-fill">
            {[...Array(9)].map((_, i) => (
              <g key={i} transform={`translate(${-48 + (i % 5) * 24} ${-4 + Math.floor(i / 5) * 12}) scale(.55)`}>
                <Ingredient kind={i % 3 === 2 ? 'onion' : 'mince'} seed={i} />
              </g>
            ))}
          </g>
        </g>
      </g>

      {/* Скалка */}
      <g transform={`translate(${DOUGH[0]} ${DOUGH[1] - 4})`}>
        <g className="m-pin" opacity="0">
          <g transform="rotate(78)">
            <rect x="-120" y="-13" width="240" height="26" rx="13" fill="url(#k-wood)" />
            <rect x="-120" y="-13" width="240" height="26" rx="13" fill="url(#k-grain)" />
            <rect x="-158" y="-7" width="42" height="14" rx="7" fill="#6d3d1a" />
            <rect x="116" y="-7" width="42" height="14" rx="7" fill="#6d3d1a" />
            <rect x="-110" y="-9" width="220" height="5" rx="2.5" fill="#fff" opacity=".18" />
          </g>
        </g>
      </g>

      {/* Кружки теста */}
      {ROW.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="m-round" opacity="0">
            <ellipse cx="0" cy="6" rx="44" ry="12" fill="#000" opacity=".16" />
            <ellipse cx="0" cy="0" rx="42" ry="22" fill="url(#k-dough)" />
          </g>
        </g>
      ))}
      {/* Шарики начинки */}
      {ROW.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y - 6})`}>
          <g className="m-ball" opacity="0">
            <ellipse rx="17" ry="11" fill="url(#k-raw)" />
            <circle cx="-5" cy="-3" r="3" fill="#f5e9ff" />
            <circle cx="6" cy="1" r="2.5" fill="#f5e9ff" />
            <circle cx="0" cy="-5" r="2" fill="#f0a3a3" />
          </g>
        </g>
      ))}

      <g transform="translate(400 300)">
        <Steamer className="m-steamer" tiers={2} opacity="0" />
      </g>

      {/* Манты */}
      {ROW.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y - 4})`}>
          <g className="m-manti" opacity="0">
            <Manti />
          </g>
        </g>
      ))}

      <g transform="translate(400 300)">
        <Lid className="m-lid" opacity="0" />
      </g>
    </>
  );
}

const build: SceneBuild = (tl, q) => {
  const [board] = q('.m-board');
  const dough = q('.m-dough');
  const bowl = q('.m-bowl');
  const fill = q('.m-fill > g > g');
  const pin = q('.m-pin');
  const rounds = q('.m-round');
  const balls = q('.m-ball');
  const manti = q('.m-manti');

  // 1. Рабочая поверхность и свежие ингредиенты
  tl.fromTo(board, { y: 140, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0);
  dropIn(tl, [...dough, ...bowl], 0.2, 0.15);
  tl.fromTo(fill, { y: -260, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'back.out(2)' }, 0.65);

  // 2. Скалка раскатывает тесто
  tl.fromTo(pin, { x: -320, opacity: 0 }, { x: -60, opacity: 1, duration: 0.5 }, 1.1);
  tl.to(pin, { keyframes: { x: [40, -50, 50, -30, 20] }, duration: 1.1, ease: 'none' }, 1.6);
  tl.to(dough, { scaleX: 2.7, scaleY: 1.5, duration: 1.1, ease: 'power1.inOut' }, 1.6);
  tl.to(pin, { x: -420, y: -80, opacity: 0, duration: 0.5, ease: 'power2.in' }, 2.75);

  tl.addLabel('cook', 3.0);

  // 3. Пласт делится на кружки
  tl.to(dough, { opacity: 0, scaleX: 3.1, duration: 0.35 }, 3.0);
  rounds.forEach((el, i) => {
    tl.fromTo(
      el,
      { x: DOUGH[0] - ROW[i][0], y: DOUGH[1] - ROW[i][1], scale: 0.4, opacity: 0 },
      { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(1.6)' },
      3.05 + i * 0.06,
    );
  });

  // 4. Начинка ложится на каждый кружок
  balls.forEach((el, i) => {
    const from = [BOWL[0] - ROW[i][0], BOWL[1] - (ROW[i][1] - 6)] as const;
    tl.set(el, { x: from[0], y: from[1] }, 3.5);
    tl.to(el, { opacity: 1, duration: 0.1 }, 3.5 + i * 0.1);
    arc(tl, el, from, [0, 0], 3.5 + i * 0.1, { h: 90, dur: 0.55 });
  });
  tl.to(bowl, { y: 60, opacity: 0, duration: 0.5, ease: 'power2.in' }, 4.2);

  // 5. Лепим: края теста собираются в мешочек
  tl.to(rounds, { scaleX: 0.75, scaleY: 0.4, opacity: 0, duration: 0.4, stagger: 0.08 }, 4.3);
  tl.to(balls, { opacity: 0, duration: 0.3, stagger: 0.08 }, 4.3);
  tl.fromTo(
    manti,
    { scale: 0.4, opacity: 0, rotation: -12 },
    { scale: 1, opacity: 1, rotation: 0, duration: 0.55, stagger: 0.08, ease: 'back.out(2.2)' },
    4.35,
  );

  // 6. Пароварка, манты в ярус
  tl.to(board, { y: 180, opacity: 0, duration: 0.7, ease: 'power2.in' }, 5.0);
  tl.fromTo(q('.m-steamer'), { y: 240, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 5.0);
  tl.fromTo(q('.m-flame'), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 5.3);
  manti.forEach((el, i) => {
    const to = [IN_STEAMER[i][0] - ROW[i][0], IN_STEAMER[i][1] - (ROW[i][1] - 4)] as const;
    arc(tl, el, [0, 0], to, 5.45 + i * 0.12, { h: 110, dur: 0.6, scale: 0.72 });
  });

  // 7. Крышка, пар
  tl.fromTo(q('.m-lid'), { y: -340, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: 'bounce.out' }, 6.3);
  tl.fromTo(q('.m-steam'), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 6.7);
  jiggle(tl, q('.m-lid'), 6.9, 4, 6, 0.6);
  cook(tl, manti, 7.0, 0.8);
  jiggle(tl, q('.m-lid'), 7.6, 4, 6, 0.6);

  // 8. Крышка поднимается — облако пара
  tl.to(q('.m-lid'), { y: -300, x: 200, rotation: 24, opacity: 0, duration: 0.7, ease: 'power2.in' }, 8.25);
  tl.to(q('.m-steam'), { scale: 1.35, duration: 0.7 }, 8.25);
  tl.to(manti, { y: '-=6', duration: 0.3, stagger: 0.03, yoyo: true, repeat: 1 }, 8.5);

  tl.addLabel('serve', 9.0);
  gsap.set(q('.m-steam'), { transformOrigin: '50% 100%' });
};

export function MantyScene(props: SceneProps) {
  return (
    <CookingScene
      {...props}
      art={<Art />}
      build={build}
      fx={
        <>
          <Flame className="m-flame" x={400} y={468} w={240} />
          <Steam className="m-steam" x={400} y={250} w={280} count={9} intensity={1.2} />
        </>
      }
    />
  );
}

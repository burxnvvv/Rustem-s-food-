import { useRef, useState } from 'react';
import { dishes } from '../data/dishes';
import { formatPrice } from '../data/site';
import { arc, cook, gsap, jiggle, useGSAP, type Q } from '../lib/gsap';
import { Grill, Lid, Pan, Steamer } from './kitchen/Cookware';
import { Ingredient } from './kitchen/Ingredient';
import { useOrder } from './OrderContext';

/* Холст первого экрана: 600×560 */
const W = 600;
const H = 560;
const C = [300, 330] as const; // центр посуды

const pct = (x: number, y: number) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

// Ингредиенты «парят» дугой над посудой
const floatPos = (i: number, n: number) => {
  const a = Math.PI * (1.08 + (i / Math.max(1, n - 1)) * 0.84);
  return [C[0] + Math.cos(a) * 236, C[1] - 40 + Math.sin(a) * 170] as const;
};
// И укладываются внутрь посуды по спирали
const innerPos = (i: number) => {
  const a = i * 2.4;
  const r = 0.25 + (i % 3) * 0.28;
  return [C[0] + Math.cos(a) * r * 120, C[1] + Math.sin(a) * r * 42] as const;
};

/**
 * Главная анимация первого экрана: сцена приготовления в автоматическом режиме.
 * Для каждого блюда своя посуда и свои ингредиенты; в конце — настоящее фото блюда,
 * название, цена и кнопка заказа. Затем — следующее блюдо.
 */
export function HeroKitchen() {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const { openOrder } = useOrder();
  const dish = dishes[active];
  const ings = dish.heroIngredients;
  const vessel = dish.heroVessel;

  useGSAP(
    () => {
      const q = gsap.utils.selector(root) as Q;
      const next = () => setActive((a) => (a + 1) % dishes.length);
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(q('.hk-art'), { opacity: 0 });
        gsap.set(q('.hk-plate, .hk-tag'), { opacity: 1 });
        const t = gsap.delayedCall(6, next);
        return () => t.kill();
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = q('.hk-ing');
        const tl = gsap.timeline({ defaults: { ease: 'power2.out' }, onComplete: next });
        gsap.set(q('.hk-art [class]').filter((el) => !el.hasAttribute('transform')), { transformOrigin: '50% 50%' });

        // 1. Ингредиенты появляются и парят
        tl.fromTo(q('.hk-label-1'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 }, 0);
        tl.fromTo(items, { scale: 0, opacity: 0, rotation: -60 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.6, stagger: 0.07, ease: 'back.out(2)' }, 0.05);
        tl.to(items, { y: '-=10', duration: 0.6, yoyo: true, repeat: 1, ease: 'sine.inOut', stagger: 0.05 }, 0.7);

        // 2. Посуда и огонь
        tl.fromTo(q('.hk-vessel'), { y: 90, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out' }, 0.6);
        tl.fromTo(q('.hk-fire'), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 1.0);
        tl.to(q('.pan-oil'), { opacity: 1, duration: 0.4 }, 1.0);

        // 3. Ингредиенты летят в посуду
        tl.to(q('.hk-label-1'), { opacity: 0, y: -10, duration: 0.3 }, 1.5);
        tl.fromTo(q('.hk-label-2'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 }, 1.6);
        items.forEach((el, i) => {
          const [fx, fy] = floatPos(i, items.length);
          const [tx, ty] = innerPos(i);
          arc(tl, el, [0, 0], [tx - fx, ty - fy], 1.45 + i * 0.11, { h: 60, dur: 0.5, rot: 160, scale: 0.85 });
        });
        const land = 1.45 + items.length * 0.11 + 0.4;

        // 4. Готовка — своя для каждой посуды
        if (vessel === 'pan') {
          tl.to(q('.hk-sparks'), { opacity: 1, duration: 0.3 }, land - 0.2);
          cook(tl, items, land, 1.2);
          [land + 0.15, land + 0.85].forEach((t) => {
            tl.to(q('.hk-vessel'), { keyframes: { x: [14, -6, 0], y: [-14, 4, 0], rotation: [-4, 2, 0] }, duration: 0.45, ease: 'none' }, t);
            items.forEach((el, i) => {
              const base = innerPos(i)[1] - floatPos(i, items.length)[1];
              tl.to(el, { keyframes: { y: [base - 70, base] }, rotation: '+=120', duration: 0.5, ease: 'power1.inOut' }, t + 0.03 + i * 0.02);
            });
          });
          tl.to(q('.hk-steam'), { opacity: 1, duration: 0.5 }, land + 0.4);
        } else if (vessel === 'steamer') {
          tl.to(items, { opacity: 0, duration: 0.2, stagger: 0.03 }, land - 0.1);
          tl.fromTo(q('.hk-manti'), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.4, stagger: 0.06, ease: 'back.out(2)' }, land - 0.05);
          tl.fromTo(q('.hk-lid'), { y: -220, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'bounce.out' }, land + 0.45);
          tl.to(q('.hk-steam'), { opacity: 1, duration: 0.5 }, land + 0.7);
          jiggle(tl, q('.hk-lid'), land + 0.9, 3, 6, 0.6);
          tl.to(q('.hk-lid'), { y: -200, x: 140, rotation: 20, opacity: 0, duration: 0.5, ease: 'power2.in' }, land + 1.6);
        } else {
          // мангал: фарш превращается в люля на шампурах
          tl.to(items, { opacity: 0, scale: 0.3, duration: 0.25, stagger: 0.03 }, land - 0.1);
          tl.fromTo(q('.hk-kebab'), { opacity: 0, scaleX: 0.2 }, { opacity: 1, scaleX: 1, duration: 0.45, stagger: 0.1, ease: 'back.out(1.5)' }, land);
          tl.to(q('.coal-glow'), { opacity: 1, duration: 0.6 }, land - 0.3);
          tl.to(q('.hk-sparks, .hk-steam'), { opacity: 1, duration: 0.5 }, land + 0.2);
          cook(tl, q('.hk-kebab'), land + 0.4, 1.3);
          tl.to(q('.hk-kebab'), { keyframes: { scaleY: [0.2, 1] }, duration: 0.35, stagger: 0.08 }, land + 0.9);
        }
        const done = land + 1.9;

        // 5. Вспышка — подача на тарелке
        tl.to(q('.hk-label-2'), { opacity: 0, y: -10, duration: 0.3 }, done - 0.2);
        tl.fromTo(q('.hk-flash'), { scale: 0.2, opacity: 0 }, { scale: 1.6, opacity: 0.9, duration: 0.35, ease: 'power2.out' }, done);
        tl.to(q('.hk-flash'), { opacity: 0, duration: 0.5 }, done + 0.35);
        tl.to(q('.hk-art'), { scale: 0.7, opacity: 0, duration: 0.45, ease: 'power2.in' }, done);
        tl.to(q('.hk-fx'), { opacity: 0, duration: 0.3 }, done);
        tl.fromTo(
          q('.hk-plate'),
          { opacity: 0, scale: 0.4, rotation: -150, y: 40 },
          { opacity: 1, scale: 1, rotation: 0, y: 0, duration: 1.0, ease: 'back.out(1.4)' },
          done + 0.25,
        );
        tl.fromTo(q('.hk-plate-steam'), { opacity: 0 }, { opacity: 1, duration: 0.6 }, done + 0.9);
        tl.fromTo(q('.hk-tag'), { opacity: 0, y: 30, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.6)' }, done + 0.8);

        // 6. Пауза на готовом блюде и уход
        const out = done + 3.6;
        tl.to(q('.hk-plate'), { y: -8, duration: 1.4, yoyo: true, repeat: 1, ease: 'sine.inOut' }, done + 1.1);
        tl.to(q('.hk-plate'), { opacity: 0, x: -60, rotation: 40, scale: 0.85, duration: 0.5, ease: 'power2.in' }, out);
        tl.to(q('.hk-tag'), { opacity: 0, y: 20, duration: 0.35 }, out);
        tl.to(q('.hk-plate-steam'), { opacity: 0, duration: 0.3 }, out);

        // Пауза, когда первый экран не виден (экономим батарею)
        const io = new IntersectionObserver(([e]) => (e.isIntersecting ? tl.resume() : tl.pause()));
        if (root.current) io.observe(root.current);
        return () => io.disconnect();
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [active], revertOnUpdate: true },
  );

  return (
    <div className="hk" ref={root}>
      <div className="hk__disc" aria-hidden="true">
        <Skyline />
      </div>

      <div className="hk__stage">
        <svg className="hk__svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Анимация: готовим ${dish.name}`}>
          <g className="hk-art" key={dish.id}>
            <g transform={`translate(${C[0]} ${C[1]})`}>
              <g className="hk-vessel" opacity="0">
                {vessel === 'pan' && <Pan rx={170} ry={72} handle />}
                {vessel === 'steamer' && (
                  <g transform="translate(0 -20)">
                    <Steamer tiers={2} />
                  </g>
                )}
                {vessel === 'grill' && (
                  <g transform="translate(0 20)">
                    <Grill w={440} />
                  </g>
                )}
              </g>
            </g>

            {vessel === 'steamer' &&
              [...Array(5)].map((_, i) => {
                const [x, y] = innerPos(i);
                return (
                  <g key={i} transform={`translate(${x} ${y - 22})`}>
                    <g className="hk-manti" opacity="0">
                      <path
                        d="M-26 5 Q-30 -6 -16 -11 Q-10 -21 0 -14 Q10 -21 16 -11 Q30 -6 26 5 Q14 16 0 14 Q-14 16 -26 5 Z"
                        fill="url(#k-dough)"
                        stroke="#cdb57f"
                      />
                      <path d="M-16 -11 Q-8 -3 0 -14 M16 -11 Q8 -3 0 -14" stroke="#c7ae74" strokeWidth="1.4" fill="none" />
                    </g>
                  </g>
                );
              })}
            {vessel === 'grill' &&
              [0, 1, 2].map((i) => (
                <g key={i} transform={`translate(${C[0]} ${C[1] - 18 + i * 26})`}>
                  <line x1="-190" x2="190" stroke="#aeb3b8" strokeWidth="4" />
                  <g className="hk-kebab" opacity="0">
                    <rect x="-120" y="-13" width="240" height="26" rx="13" fill="url(#k-kebab-raw)" />
                    <rect className="ck" opacity="0" x="-120" y="-13" width="240" height="26" rx="13" fill="url(#k-kebab-done)" />
                  </g>
                </g>
              ))}

            {ings.map((kind, i) => {
              const [x, y] = floatPos(i, ings.length);
              return (
                <g key={`${dish.id}-${i}`} transform={`translate(${x} ${y})`}>
                  <g className="hk-ing" opacity="0">
                    <g transform="scale(1.35)">
                      <Ingredient kind={kind} seed={i + active * 7} />
                    </g>
                  </g>
                </g>
              );
            })}

            {vessel === 'steamer' && (
              <g transform={`translate(${C[0]} ${C[1] - 20})`}>
                <Lid className="hk-lid" opacity="0" />
              </g>
            )}
          </g>
        </svg>

        {/* HTML-эффекты */}
        {vessel !== 'grill' && (
          <div className="hk-fx hk-fire" style={pct(C[0], vessel === 'steamer' ? C[1] + 178 : C[1] + 96)} aria-hidden="true">
            {[...Array(9)].map((_, i) => (
              <span key={i} style={{ ['--i' as string]: i - 4 }} />
            ))}
          </div>
        )}
        <div className="hk-fx hk-steam" style={pct(C[0], C[1] - 50)} aria-hidden="true">
          {[...Array(6)].map((_, i) => (
            <span key={i} style={{ ['--i' as string]: i }} />
          ))}
        </div>
        <div className="hk-fx hk-sparks" style={pct(C[0], C[1] - 10)} aria-hidden="true">
          {[...Array(12)].map((_, i) => (
            <span key={i} style={{ ['--i' as string]: i }} />
          ))}
        </div>
        <div className="hk-flash" aria-hidden="true" />

        <div className="hk-plate">
          <img src={dish.image} alt={dish.name} width={640} height={640} fetchPriority={active === 0 ? 'high' : 'auto'} />
          <div className="hk-plate-steam" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>

        <p className="hk-label hk-label-1" aria-hidden="true">
          Свежие ингредиенты
        </p>
        <p className="hk-label hk-label-2" aria-hidden="true">
          Готовим с заботой
        </p>

        <div className="hk-tag">
          <div>
            <strong>{dish.name}</strong>
            <span>{formatPrice(dish.price)}</span>
          </div>
          <button className="btn btn--primary hk-tag__btn" onClick={() => openOrder(dish)}>
            Заказать
          </button>
        </div>
      </div>

      <div className="hk__dots" role="tablist" aria-label="Выбрать блюдо">
        {dishes.map((d, i) => (
          <button
            key={d.id}
            role="tab"
            aria-selected={i === active}
            aria-label={d.name}
            className={i === active ? 'is-active' : ''}
            onClick={() => setActive(i)}
          >
            <img src={d.image} alt="" width={40} height={40} loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

/** Силуэт старого города (купола и минарет) — перекличка с логотипом */
function Skyline() {
  return (
    <svg className="hk__skyline" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path
        fill="currentColor"
        d="M0 120 V92 H22 V80 H30 V92 H44 Q52 66 60 92 H74 V70 H82 V92 H96 Q112 56 128 92 H140 V84 H148 V92 H160
           V36 L164 26 L168 36 V92 H176 L178 18 L186 4 L194 18 L196 92 H206 V40 L210 30 L214 40 V92 H226
           Q246 50 266 92 H280 V74 H290 V92 H302 Q310 70 318 92 H332 V82 H342 V92 H356 Q366 64 376 92 H400 V120 Z"
      />
    </svg>
  );
}

import { useRef, type ReactNode } from 'react';
import type { Dish } from '../data/dishes';
import { formatPrice } from '../data/site';
import { gsap, isDesktop, useGSAP, type Q, type TL } from '../lib/gsap';
import { VB } from './kitchen/fx';
import { useOrder } from './OrderContext';

export type SceneBuild = (tl: TL, q: Q) => void;

type Props = {
  dish: Dish;
  index: number;
  total: number;
  /** SVG-арт сцены (внутри viewBox 800×720) */
  art: ReactNode;
  /** HTML-эффекты поверх (пар, искры, пузыри) */
  fx?: ReactNode;
  /** Сборка уникальной последовательности. Должна поставить метки 'cook' и 'serve'. */
  build: SceneBuild;
  /** Пар над готовым блюдом */
  hot?: boolean;
};

/**
 * Каркас кинематографичной сцены приготовления:
 * закрепляет экран, связывает таймлайн со скроллом, ведёт индикатор этапов,
 * двигает «камеру» и в финале подаёт настоящее фото блюда с ценой и кнопкой заказа.
 */
export function CookingScene({ dish, index, total, art, fx, build, hot = true }: Props) {
  const root = useRef<HTMLElement>(null);
  const { openOrder } = useOrder();

  useGSAP(
    () => {
      const q = gsap.utils.selector(root) as Q;
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Точка трансформации по центру для всех анимируемых групп SVG
        gsap.set(
          q('.art [class]').filter((el) => !el.hasAttribute('transform')),
          { transformOrigin: '50% 50%' },
        );

        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${window.innerHeight * (isDesktop() ? 2.8 : 2.5)}`,
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Фоновая надпись плывёт на протяжении всей сцены (параллакс)
        tl.fromTo(q('.scene__bgword'), { xPercent: 12 }, { xPercent: -38, ease: 'none', duration: 10.5 }, 0);
        tl.fromTo(q('.scene__light'), { opacity: 0.4, scale: 0.8 }, { opacity: 1, scale: 1.15, ease: 'none', duration: 10.5 }, 0);

        build(tl, q);

        const cookAt = tl.labels.cook ?? 2.5;
        const serveAt = tl.labels.serve ?? 7;

        // Индикатор этапов
        const bars = q('.scene__step i');
        const steps = q('.scene__step');
        const caps = q('.scene__caption span');
        tl.fromTo(bars[0], { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: cookAt }, 0);
        tl.fromTo(bars[1], { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: serveAt - cookAt }, cookAt);
        tl.fromTo(bars[2], { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 2.4 }, serveAt);
        [0, cookAt, serveAt].forEach((t, i) => {
          tl.set(steps, { attr: { 'data-on': '0' } }, t);
          tl.set(steps[i], { attr: { 'data-on': '1' } }, t);
          if (i > 0) tl.to(caps[i - 1], { opacity: 0, y: -24, duration: 0.25 }, t - 0.1);
          tl.fromTo(caps[i], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.35 }, t + 0.15);
        });

        // Финал: сцена готовки уходит, «камера» наезжает, появляется настоящая тарелка
        tl.to(q('.art'), { opacity: 0, scale: 0.86, duration: 0.8, ease: 'power2.in' }, serveAt);
        tl.to(q('.fx:not(.plate-steam)'), { opacity: 0, duration: 0.5 }, serveAt);
        tl.fromTo(
          q('.final-plate'),
          { opacity: 0, scale: 0.35, rotation: -140, y: '18%' },
          { opacity: 1, scale: 1, rotation: 0, y: '0%', duration: 1.3, ease: 'back.out(1.3)' },
          serveAt + 0.35,
        );
        tl.fromTo(q('.final-plate__shine'), { xPercent: -120 }, { xPercent: 140, duration: 0.9, ease: 'power1.inOut' }, serveAt + 1.3);
        if (hot) tl.fromTo(q('.plate-steam'), { opacity: 0 }, { opacity: 1, duration: 0.8 }, serveAt + 1.2);
        tl.to(
          q('.scene__camera'),
          {
            x: () => (isDesktop() ? -window.innerWidth * (window.innerWidth < 960 ? 0.2 : 0.17) : 0),
            y: () => (isDesktop() ? 0 : -window.innerHeight * (window.innerHeight < 740 ? 0.15 : 0.1)),
            scale: () => (isDesktop() ? (window.innerWidth < 960 ? 0.9 : 1.05) : window.innerHeight < 740 ? 0.74 : 0.94),
            duration: 1.2,
            ease: 'power2.inOut',
          },
          serveAt + 0.9,
        );
        tl.fromTo(
          q('.scene__info > *'),
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out' },
          serveAt + 1.4,
        );
        tl.to({}, { duration: 0.8 }); // небольшая пауза на готовом блюде
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(q('.art'), { opacity: 0.35 });
        gsap.set(q('.final-plate, .scene__info > *, .scene__caption span:last-child'), { opacity: 1 });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className={`scene scene--${dish.id}`} id={`cook-${dish.id}`} aria-label={`Как мы готовим: ${dish.name}`}>
      <div className="scene__light" aria-hidden="true" />
      <div className="scene__bgword" aria-hidden="true">
        {dish.name}
      </div>

      <header className="scene__hud">
        <span className="scene__num">
          {String(index + 1).padStart(2, '0')}
          <em>/ {String(total).padStart(2, '0')}</em>
        </span>
        <ol className="scene__steps">
          {dish.steps.map((s, i) => (
            <li key={s} className="scene__step" data-on={i === 0 ? '1' : '0'}>
              <span>{s}</span>
              <i />
            </li>
          ))}
        </ol>
      </header>

      <p className="scene__caption" aria-hidden="true">
        {dish.steps.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </p>

      <div className="scene__camera">
        <div className="kitchen">
          <svg className="kitchen__svg" viewBox={`0 0 ${VB.w} ${VB.h}`} role="img" aria-label={`Анимация приготовления: ${dish.name}`}>
            <g className="art">{art}</g>
          </svg>
          {fx}
          <div className="final-plate">
            <div className="final-plate__ring" />
            <img src={dish.image} alt={`${dish.name} — Rustem’s Food`} loading="lazy" decoding="async" width={640} height={640} />
            <div className="final-plate__gloss">
              <div className="final-plate__shine" />
            </div>
            {hot && (
              <div className="fx fx-steam plate-steam" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ ['--x' as string]: `${(i - 2) * 7}cqw`, ['--d' as string]: `${3.6 + i * 0.5}s`, ['--delay' as string]: `${-i * 0.9}s`, ['--s' as string]: 1.2, ['--o' as string]: 0.4, ['--drift' as string]: `${(i % 2 ? 1 : -1) * 4}cqw` }} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="scene__info">
        <p className="scene__kicker">Готово к подаче</p>
        <h3>{dish.name}</h3>
        <p className="scene__serving">{dish.serving}</p>
        <p className="scene__price">
          {formatPrice(dish.price)}
          <small>Доставка по городу бесплатно</small>
        </p>
        <button className="btn btn--primary btn--order" onClick={() => openOrder(dish)}>
          <span>Заказать</span>
          <i aria-hidden="true">→</i>
        </button>
      </div>
    </section>
  );
}

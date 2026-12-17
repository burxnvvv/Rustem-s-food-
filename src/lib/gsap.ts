import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);

ScrollTrigger.config({ ignoreMobileResize: true });
gsap.config({ nullTargetWarn: false });

export { gsap, ScrollTrigger, useGSAP };

export type TL = gsap.core.Timeline;
export type Q = (selector: string) => Element[];

type XY = readonly [number, number];

/**
 * Перелёт по дуге: из точки from в точку to (смещения от «домашней» позиции элемента).
 * Используется для ингредиентов, которые летят в посуду.
 */
export function arc(
  tl: TL,
  el: Element | Element[] | undefined,
  from: XY,
  to: XY,
  at: number | string,
  { h = 140, dur = 0.7, rot = 0, scale }: { h?: number; dur?: number; rot?: number; scale?: number } = {},
) {
  if (!el) return tl;
  const peak = Math.min(from[1], to[1]) - h;
  const vars: gsap.TweenVars = {
    keyframes: {
      x: [(from[0] + to[0]) / 2, to[0]],
      y: [peak, to[1]],
      rotation: [rot / 2, rot],
      easeEach: 'sine.inOut',
    },
    duration: dur,
    ease: 'none',
  };
  tl.to(el, vars, at);
  if (scale !== undefined) tl.to(el, { scale, duration: dur, ease: 'power1.inOut' }, at);
  return tl;
}

/** Падение сверху с отскоком — появление ингредиента на доске */
export function dropIn(tl: TL, els: Element[], at: number | string, stagger = 0.08, dist = 420) {
  tl.fromTo(
    els,
    { y: -dist, opacity: 0, rotation: -25 },
    { y: 0, opacity: 1, rotation: 0, duration: 0.7, ease: 'bounce.out', stagger },
    at,
  );
  return tl;
}

/** Проявить «приготовленный» слой (.ck) внутри элементов */
export function cook(tl: TL, root: Element[] | Element, at: number | string, dur = 1.2) {
  const list = Array.isArray(root) ? root : [root];
  const layers = list.flatMap((el) => Array.from(el.querySelectorAll('.ck')));
  if (layers.length) tl.to(layers, { opacity: 1, duration: dur, ease: 'power1.inOut', stagger: 0.03 }, at);
  return tl;
}

/** Встряхивание (подброс еды на сковороде, дрожание крышки) */
export function jiggle(tl: TL, el: Element[] | Element, at: number | string, amp = 6, times = 4, dur = 0.5) {
  const ys: number[] = [];
  for (let i = 0; i < times; i++) ys.push(i % 2 ? amp : -amp);
  ys.push(0);
  tl.to(el, { keyframes: { y: ys }, duration: dur, ease: 'none' }, at);
  return tl;
}

/** Раскладка «тарелка слева, описание справа»: десктоп и горизонтальные экраны */
export const SIDE_LAYOUT = '(min-width: 960px), (orientation: landscape) and (min-width: 560px)';
export const isDesktop = () => window.matchMedia(SIDE_LAYOUT).matches;

if (import.meta.env.DEV) (window as unknown as { __ST: typeof ScrollTrigger }).__ST = ScrollTrigger;

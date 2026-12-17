import { useRef } from 'react';
import { site } from '../data/site';
import { gsap, useGSAP } from '../lib/gsap';
import { HeroKitchen } from './HeroKitchen';
import { ClockIcon, HalalIcon, PinIcon, ScooterIcon } from './icons';
import { useOrder } from './OrderContext';

const splitChars = (text: string) =>
  [...text].map((ch, i) => (
    <span key={i} className="char" aria-hidden="true">
      {ch === ' ' ? ' ' : ch}
    </span>
  ));

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { openOrder } = useOrder();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Вступление: логотип, заголовок по буквам, слоган, плашки
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.fromTo('.hero__logo', { scale: 0, rotation: -200 }, { scale: 1, rotation: 0, duration: 1.1, ease: 'back.out(1.5)' }, 0.1)
          .fromTo('.hero__title .char', { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.035 }, 0.3)
          .fromTo('.hero__slogan', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.0, ease: 'power2.inOut' }, 0.8)
          .fromTo('.hero__eyebrow', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, 0.5)
          .fromTo('.hero__chips li', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, 1.0)
          .fromTo('.hero__cta > *', { opacity: 0, y: 20, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.6)' }, 1.15)
          .fromTo('.hk', { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 1.0 }, 0.2);

        // Переход к следующей секции: контент уходит с параллаксом
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
          .to('.hero__copy', { yPercent: -18, opacity: 0.2, ease: 'none' }, 0)
          .to('.hk', { yPercent: 12, scale: 0.9, ease: 'none' }, 0)
          .to('.hero__glow', { scale: 1.4, opacity: 0.4, ease: 'none' }, 0);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />

      <div className="hero__grid container">
        <div className="hero__copy hero__head">
          <div className="hero__brandrow">
            <img className="hero__logo" src="/images/logo.webp" alt="Логотип Rustem’s Food" width={512} height={512} />
            <p className="hero__eyebrow">
              <PinIcon size={14} /> {site.city}
            </p>
          </div>
          <h1 className="hero__title" aria-label="Rustem’s Food">
            <span className="hero__line">{splitChars('Rustem’s')}</span>
            <span className="hero__line hero__line--accent">{splitChars('Food')}</span>
          </h1>
          <p className="hero__slogan">{site.slogan}</p>
        </div>

        <div className="hero__stage">
          <HeroKitchen />
        </div>

        <div className="hero__copy hero__foot">
          <ul className="hero__chips">
            <li className="chip chip--green">
              <HalalIcon size={18} /> Всё меню — халяль
            </li>
            <li className="chip">
              <ScooterIcon size={18} /> Бесплатная доставка по Бухаре
            </li>
            <li className="chip">
              <ClockIcon size={16} /> {site.hours}
            </li>
          </ul>
          <div className="hero__cta">
            <a className="btn btn--ghost" href="#menu">
              Посмотреть меню
            </a>
            <button className="btn btn--primary" onClick={() => openOrder()}>
              <span>Заказать сейчас</span>
              <i aria-hidden="true">→</i>
            </button>
          </div>
        </div>
      </div>

      <a className="hero__scroll" href="#kitchen">
        <span>Листайте — начинаем готовить</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}

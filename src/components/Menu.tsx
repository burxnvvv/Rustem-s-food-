import { useEffect, useRef, useState } from 'react';
import { dishes } from '../data/dishes';
import { formatPrice, site } from '../data/site';
import { DishCard } from './DishCard';
import { ClockIcon, HalalIcon, ScooterIcon } from './icons';

export function Menu() {
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);

  // Индикатор для горизонтальной прокрутки карточек на телефоне
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const card = el.firstElementChild as HTMLElement | null;
      if (!card) return;
      setPage(Math.round(el.scrollLeft / (card.offsetWidth + 16)));
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (i: number) => {
    const el = track.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 4, behavior: 'smooth' });
  };

  return (
    <section className="menu" id="menu" aria-labelledby="menu-title">
      <div className="container">
        <header className="menu__head">
          <div>
            <span className="eyebrow">Меню</span>
            <h2 className="title-l" id="menu-title">
              Шесть блюд — <span className="script">одна цена</span>
            </h2>
          </div>
          <div className="menu__facts">
            <p className="menu__price">
              {formatPrice(45000)}
              <small>каждое блюдо</small>
            </p>
            <ul>
              <li>
                <ScooterIcon size={18} /> Доставка по городу бесплатно
              </li>
              <li>
                <HalalIcon size={18} /> Халяль
              </li>
              <li>
                <ClockIcon size={16} /> {site.hours}
              </li>
            </ul>
          </div>
        </header>
      </div>

      <div className="menu__track" ref={track}>
        {dishes.map((d, i) => (
          <DishCard key={d.id} dish={d} index={i} />
        ))}
      </div>

      <div className="menu__dots" aria-hidden="true">
        {dishes.map((d, i) => (
          <button key={d.id} tabIndex={-1} className={page === i ? 'is-active' : ''} onClick={() => scrollTo(i)} />
        ))}
      </div>
    </section>
  );
}

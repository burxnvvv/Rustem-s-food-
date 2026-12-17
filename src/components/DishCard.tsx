import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import type { Dish } from '../data/dishes';
import { formatPrice } from '../data/site';
import { ScooterIcon } from './icons';
import { useOrder } from './OrderContext';

type Props = { dish: Dish; index: number };

/**
 * Карточка блюда. Наведение (или касание на телефоне) приближает фото,
 * раскрывает описание, выделяет цену и «оживляет» кнопку заказа.
 */
export function DishCard({ dish, index }: Props) {
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState(false);
  const active = hover || open;
  const { openOrder } = useOrder();

  return (
    <motion.article
      className={`dish ${active ? 'is-active' : ''}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
    >
      <button
        className="dish__media"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={`dish-${dish.id}-details`}
        aria-label={`${dish.name}: подробнее`}
      >
        <span className="dish__num">{String(index + 1).padStart(2, '0')}</span>
        <motion.div className="dish__disc" animate={{ scale: active ? 1.06 : 1 }} transition={{ type: 'spring', stiffness: 200, damping: 20 }} />
        <motion.img
          src={dish.image}
          alt={`${dish.name} — фото блюда`}
          width={640}
          height={640}
          loading="lazy"
          decoding="async"
          animate={{ scale: active ? 1.12 : 1, rotate: active ? 14 : 0 }}
          transition={{ type: 'spring', stiffness: 160, damping: 18 }}
        />
        <span className="dish__more" aria-hidden="true">
          {open ? '−' : '+'}
        </span>
      </button>

      <div className="dish__body">
        <h3>{dish.name}</h3>
        <p className="dish__serving">{dish.serving}</p>

        <AnimatePresence initial={false}>
          {active && (
            <motion.p
              id={`dish-${dish.id}-details`}
              className="dish__desc"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {dish.description}
            </motion.p>
          )}
        </AnimatePresence>

        <div className="dish__row">
          <motion.p className="dish__price" animate={{ scale: active ? 1.05 : 1 }} style={{ originX: 0 }}>
            {formatPrice(dish.price)}
          </motion.p>
          <motion.button
            className="btn btn--primary dish__order"
            onClick={() => openOrder(dish)}
            animate={active ? { scale: [1, 1.08, 1] } : { scale: 1 }}
            transition={active ? { duration: 0.9, repeat: Infinity, repeatDelay: 0.6 } : { duration: 0.2 }}
            whileTap={{ scale: 0.95 }}
          >
            Заказать
          </motion.button>
        </div>
        <p className="dish__delivery">
          <ScooterIcon size={16} /> Доставка по городу бесплатно
        </p>
      </div>
    </motion.article>
  );
}

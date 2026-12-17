import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import type { Dish } from '../data/dishes';
import { formatPrice, site } from '../data/site';
import { PhoneIcon } from './icons';

type Props = { open: boolean; dish?: Dish; onClose: () => void };

export function OrderSheet({ open, dish, onClose }: Props) {
  const firstBtn = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => firstBtn.current?.focus(), 60);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      clearTimeout(t);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="order"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button className="order__backdrop" aria-label="Закрыть" onClick={onClose} />
          <motion.div
            className="order__sheet"
            initial={{ y: '100%', opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.6 }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
          >
            <button className="order__close" onClick={onClose} aria-label="Закрыть">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </button>

            {dish ? (
              <div className="order__dish">
                <motion.img
                  src={dish.image}
                  alt={dish.name}
                  width={88}
                  height={88}
                  initial={{ rotate: -40, scale: 0.6 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 16, delay: 0.1 }}
                />
                <div>
                  <h2 id="order-title">{dish.name}</h2>
                  <p>
                    <strong>{formatPrice(dish.price)}</strong> · доставка по городу бесплатно
                  </p>
                </div>
              </div>
            ) : (
              <div className="order__dish order__dish--plain">
                <h2 id="order-title">Заказ по телефону</h2>
                <p>Доставка по Бухаре бесплатно · {site.hours}</p>
              </div>
            )}

            <p className="order__hint">
              Позвоните — назовите {dish ? 'блюдо' : 'блюда'} и адрес доставки. Мы примем заказ.
            </p>

            <div className="order__calls">
              {site.phones.map((p, i) => (
                <motion.a
                  key={p.tel}
                  ref={i === 0 ? firstBtn : undefined}
                  href={`tel:${p.tel}`}
                  className={`btn btn--call ${i === 1 ? 'btn--call-alt' : ''}`}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <PhoneIcon />
                  <span>
                    <small>Позвонить</small>
                    {p.display}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

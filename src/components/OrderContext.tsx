import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Dish } from '../data/dishes';
import { OrderSheet } from './OrderSheet';

type Ctx = { openOrder: (dish?: Dish) => void };
const OrderCtx = createContext<Ctx>({ openOrder: () => {} });

/**
 * Заказ в Rustem’s Food принимается по телефону.
 * Кнопки «Заказать» открывают панель с выбранным блюдом и двумя кнопками звонка (tel:).
 */
export function OrderProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [dish, setDish] = useState<Dish | undefined>();
  const openOrder = useCallback((d?: Dish) => {
    setDish(d);
    setOpen(true);
  }, []);
  const value = useMemo(() => ({ openOrder }), [openOrder]);
  return (
    <OrderCtx.Provider value={value}>
      {children}
      <OrderSheet open={open} dish={dish} onClose={() => setOpen(false)} />
    </OrderCtx.Provider>
  );
}

export const useOrder = () => useContext(OrderCtx);

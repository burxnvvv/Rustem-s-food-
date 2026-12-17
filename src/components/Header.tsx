import { motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import { site } from '../data/site';
import { PhoneIcon } from './icons';
import { useOrder } from './OrderContext';

const links = [
  { href: '#kitchen', label: 'Кухня' },
  { href: '#menu', label: 'Меню' },
  { href: '#why', label: 'Почему мы' },
  { href: '#contacts', label: 'Контакты' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { openOrder } = useOrder();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header__inner">
        <a href="#top" className="header__brand" aria-label="Rustem’s Food — наверх">
          <img src="/images/logo.webp" alt="" width={40} height={40} />
          <span>
            Rustem’s <em>Food</em>
          </span>
        </a>
        <nav className="header__nav" aria-label="Разделы">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="header__phone" href={`tel:${site.phones[0].tel}`}>
          {site.phones[0].display}
        </a>
        <button className="header__call" onClick={() => openOrder()} aria-label="Позвонить и заказать">
          <PhoneIcon size={18} />
          <span>Заказать</span>
        </button>
      </div>
      <motion.div className="header__progress" style={{ scaleX: progress }} aria-hidden="true" />
    </header>
  );
}

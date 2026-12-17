import { motion } from 'motion/react';
import { site } from '../data/site';
import { CallIcon, HalalIcon, ScooterIcon } from './icons';

const items = [
  {
    Icon: HalalIcon,
    title: 'Халяльная еда',
    text: 'Все блюда нашего меню — халяль.',
    mod: 'halal',
  },
  {
    Icon: ScooterIcon,
    title: 'Бесплатная доставка',
    text: 'Привозим по всей Бухаре — доставка по городу бесплатно.',
    mod: 'ride',
  },
  {
    Icon: CallIcon,
    title: 'Заказ по телефону',
    text: `Один звонок — и заказ принят. Работаем ${site.hours}.`,
    mod: 'call',
  },
];

export function Benefits() {
  return (
    <section className="why" id="why" aria-labelledby="why-title">
      <div className="why__pattern" aria-hidden="true" />
      <div className="container">
        <span className="eyebrow">Почему Rustem’s Food</span>
        <h2 className="title-l" id="why-title">
          Просто, вкусно <span className="script">и честно</span>
        </h2>
        <div className="why__grid">
          {items.map(({ Icon, title, text, mod }, i) => (
            <motion.article
              key={title}
              className={`why__card why__card--${mod}`}
              initial={{ opacity: 0, y: 50, rotate: i === 1 ? 0 : i === 0 ? -2 : 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="why__icon">
                <Icon size={64} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="why__index" aria-hidden="true">
                0{i + 1}
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

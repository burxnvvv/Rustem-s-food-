import { motion } from 'motion/react';
import { dishes } from '../data/dishes';
import { site } from '../data/site';
import { ClockIcon, HalalIcon, PhoneIcon, PinIcon, ScooterIcon } from './icons';

export function ContactSection() {
  return (
    <section className="contact" id="contacts" aria-labelledby="contact-title">
      <div className="contact__plates" aria-hidden="true">
        {dishes.map((d, i) => (
          <img key={d.id} src={d.image} alt="" width={200} height={200} loading="lazy" style={{ ['--i' as string]: i }} />
        ))}
      </div>

      <div className="container contact__inner">
        <motion.div
          className="contact__card"
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow eyebrow--dark">Заказ и доставка</span>
          <h2 className="contact__title" id="contact-title">
            Позвоните —<br />
            <span>мы привезём</span>
          </h2>
          <p className="contact__lead">Назовите блюда и адрес. Доставка по Бухаре бесплатная.</p>

          <div className="contact__calls">
            {site.phones.map((p, i) => (
              <motion.a
                key={p.tel}
                href={`tel:${p.tel}`}
                className={`btn btn--call contact__call ${i === 1 ? 'btn--call-alt' : 'contact__call--main'}`}
                whileHover={{ y: -3 }}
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

          <ul className="contact__facts">
            <li>
              <ClockIcon size={18} />
              <span>
                <small>Время работы</small>
                {site.hours}
              </span>
            </li>
            <li>
              <PinIcon size={18} />
              <span>
                <small>Город</small>
                {site.city}
              </span>
            </li>
            <li>
              <ScooterIcon size={20} />
              <span>
                <small>Доставка</small>
                По городу бесплатно
              </span>
            </li>
            <li>
              <HalalIcon size={20} />
              <span>
                <small>Кухня</small>
                Всё меню — халяль
              </span>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

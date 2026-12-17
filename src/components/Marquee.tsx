import { site } from '../data/site';

const words = ['Халяль', 'Бесплатная доставка по Бухаре', site.hours, '45 000 сум', 'Rustem’s Food'];

/** Бегущая оранжевая лента — переход от первого экрана к кухне */
export function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__band">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <span key={k} className="marquee__group">
              {row.map((w, i) => (
                <span key={i}>
                  {w}
                  <b>✦</b>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

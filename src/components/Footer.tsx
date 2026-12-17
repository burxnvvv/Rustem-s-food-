import { site } from '../data/site';

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#top" className="footer__brand" aria-label="Наверх">
          <img src="/images/logo.webp" alt="Rustem’s Food" width={72} height={72} loading="lazy" />
          <span>
            <strong>Rustem’s Food</strong>
            <small>{site.slogan}</small>
          </span>
        </a>
        <div className="footer__info">
          <p>{site.city}</p>
          <p>Время работы: {site.hours}</p>
          <p>Халяль · бесплатная доставка по городу</p>
        </div>
        <div className="footer__phones">
          {site.phones.map((p) => (
            <a key={p.tel} href={`tel:${p.tel}`}>
              {p.display}
            </a>
          ))}
        </div>
      </div>
      <p className="footer__copy container">© {YEAR} Rustem’s Food</p>
    </footer>
  );
}

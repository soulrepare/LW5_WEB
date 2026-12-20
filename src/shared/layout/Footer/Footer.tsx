import { Logo } from '../../ui';
import './Footer.css';

/** Matches Figma component: Footer (02 Components). Desktop 3 columns, Mobile 1 column. */
export function Footer() {
  return (
    <footer id="footer" className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Logo />
            <p className="site-footer__about">
              Бронювання занять у спортзалі онлайн: йога, кросфіт, плавання й
              тренажерна зона. Оберіть час за хвилину — без дзвінків.
            </p>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">РОЗДІЛИ</h2>
            <ul className="site-footer__list">
              <li>
                <a className="site-footer__link" href="#popular-classes">
                  Розклад
                </a>
              </li>
              <li>
                <a className="site-footer__link" href="#how-it-works">
                  Мої бронювання
                </a>
              </li>
              <li>
                <a className="site-footer__link" href="#footer">
                  Контакти
                </a>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">ЗАЛ</h2>
            <ul className="site-footer__list">
              <li className="site-footer__meta">вул. Корзо, 14, Ужгород</li>
              <li className="site-footer__meta">Пн–Нд, 07:00–22:00</li>
              <li className="site-footer__meta">
                <a className="site-footer__link" href="tel:+380312345678">
                  +380 31 234 56 78
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="site-footer__divider" />

        <div className="site-footer__bottom">
          <p className="site-footer__legal">© 2026 Еталон</p>
          <p className="site-footer__legal">
            Політика конфіденційності · Правила залу
          </p>
        </div>
      </div>
    </footer>
  );
}

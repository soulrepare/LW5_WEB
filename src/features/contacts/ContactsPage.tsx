import { Button } from '../../shared/ui';
import './ContactsPage.css';

export interface ContactsPageProps {
  onGoHome: () => void;
  onGoSchedule: () => void;
}

const RULES = [
  'Скасування або перенесення бронювання можливе щонайменше за 2 години до старту.',
  'Приходьте за 10 хвилин до початку, щоб спокійно перевдягнутися.',
  'Обовʼязкове чисте змінне взуття для тренувальних залів і гумові капці для басейну.',
  'Беріть із собою рушник і пляшку води. Усе базове обладнання є на місці.',
];

export function ContactsPage({ onGoHome, onGoSchedule }: ContactsPageProps) {
  return (
    <main className="contacts-page">
      <div className="contacts-page__inner">
        <nav className="breadcrumb" aria-label="Хлібні крихти">
          <a
            href="#/"
            className="breadcrumb__link"
            onClick={(event) => {
              event.preventDefault();
              onGoHome();
            }}
          >
            Головна
          </a>
          <span className="breadcrumb__sep" aria-hidden="true">
            /
          </span>
          <span className="breadcrumb__current" aria-current="page">
            Контакти
          </span>
        </nav>

        <header className="contacts-page__header">
          <h1 className="contacts-page__title">Контакти і зал</h1>
          <p className="contacts-page__subtitle">
            Займайтеся у центрі Ужгорода без черг і дзвінків для запису.
          </p>
        </header>

        <div className="contacts-grid">
          <section className="contacts-card" aria-labelledby="address-heading">
            <h2 id="address-heading" className="contacts-card__title">
              Як нас знайти
            </h2>
            <dl className="contacts-list">
              <div className="contacts-list__row">
                <dt className="contacts-list__term">Адреса</dt>
                <dd className="contacts-list__value">вул. Корзо, 14, Ужгород</dd>
              </div>
              <div className="contacts-list__row">
                <dt className="contacts-list__term">Графік роботи</dt>
                <dd className="contacts-list__value">Пн–Нд, 07:00–22:00</dd>
              </div>
              <div className="contacts-list__row">
                <dt className="contacts-list__term">Телефон рецепції</dt>
                <dd className="contacts-list__value">
                  <a className="contacts-link" href="tel:+380312345678">
                    +380 31 234 56 78
                  </a>
                </dd>
              </div>
              <div className="contacts-list__row">
                <dt className="contacts-list__term">Пошта</dt>
                <dd className="contacts-list__value">
                  <a className="contacts-link" href="mailto:hello@etalon-gym.ua">
                    hello@etalon-gym.ua
                  </a>
                </dd>
              </div>
            </dl>
            <Button variant="primary" onClick={onGoSchedule}>
              Обрати заняття
            </Button>
          </section>

          <section className="contacts-card" aria-labelledby="rules-heading">
            <h2 id="rules-heading" className="contacts-card__title">
              Правила відвідування
            </h2>
            <ul className="contacts-rules">
              {RULES.map((rule) => (
                <li key={rule} className="contacts-rules__item">
                  {rule}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}

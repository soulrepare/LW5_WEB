import { useState } from 'react';
import { Alert, Button, EmptyState, Skeleton, Tag } from '../../shared/ui';
import { formatSpotsTag } from './classesData';
import type { GymClassItem } from './classesData';
import './ClassPage.css';

type ClassViewState = 'data' | 'loading' | 'busy' | 'error';

export interface ClassPageProps {
  classItem: GymClassItem | undefined;
  getBookedCount: (sessionId: string) => number;
  onGoHome: () => void;
  onGoSchedule: () => void;
  onBookSession: (item: GymClassItem, sessionId: string) => void;
}

export function ClassPage({
  classItem,
  getBookedCount,
  onGoHome,
  onGoSchedule,
  onBookSession,
}: ClassPageProps) {
  const [viewState, setViewState] = useState<ClassViewState>('data');

  if (!classItem) {
    return (
      <main className="class-page">
        <div className="class-page__inner">
          <EmptyState
            title="Заняття не знайдено"
            text="Цей напрям міг бути перенесений або посилання містить помилку. Поверніться до розкладу."
            actions={
              <Button variant="primary" onClick={onGoSchedule}>
                До розкладу
              </Button>
            }
          />
        </div>
      </main>
    );
  }

  const sessions = classItem.sessions.map((session) => ({
    ...session,
    remaining:
      viewState === 'busy'
        ? 0
        : Math.max(0, session.spots - getBookedCount(session.id)),
  }));

  const hasTodayFull = sessions.some(
    (s) => s.dateBucket === 'today' && s.remaining === 0,
  );
  const allFull = sessions.every((s) => s.remaining === 0);
  const nextAvailable = sessions.find((s) => s.remaining > 0);

  return (
    <main className="class-page">
      <div className="class-page__inner">
        <div className="class-page__topbar">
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
            <a
              href="#/schedule"
              className="breadcrumb__link"
              onClick={(event) => {
                event.preventDefault();
                onGoSchedule();
              }}
            >
              Розклад
            </a>
            <span className="breadcrumb__sep" aria-hidden="true">
              /
            </span>
            <span className="breadcrumb__current" aria-current="page">
              {classItem.title}
            </span>
          </nav>

          <div
            className="state-switcher"
            role="group"
            aria-label="Стан сторінки заняття"
          >
            <button
              type="button"
              className={`state-switcher__btn ${viewState === 'data' ? 'state-switcher__btn--active' : ''}`.trim()}
              aria-pressed={viewState === 'data'}
              onClick={() => setViewState('data')}
            >
              Дані
            </button>
            <button
              type="button"
              className={`state-switcher__btn ${viewState === 'loading' ? 'state-switcher__btn--active' : ''}`.trim()}
              aria-pressed={viewState === 'loading'}
              onClick={() => setViewState('loading')}
            >
              Завантаження
            </button>
            <button
              type="button"
              className={`state-switcher__btn ${viewState === 'busy' ? 'state-switcher__btn--active' : ''}`.trim()}
              aria-pressed={viewState === 'busy'}
              onClick={() => setViewState('busy')}
            >
              Зайнято
            </button>
            <button
              type="button"
              className={`state-switcher__btn ${viewState === 'error' ? 'state-switcher__btn--active' : ''}`.trim()}
              aria-pressed={viewState === 'error'}
              onClick={() => setViewState('error')}
            >
              Помилка
            </button>
          </div>
        </div>

        {viewState === 'loading' && (
          <div className="class-layout" aria-busy="true">
            <div className="class-main">
              <Skeleton shape="block" className="class-skel-hero" />
              <Skeleton shape="line" className="class-skel-title" />
              <Skeleton shape="line" />
              <Skeleton shape="line" />
            </div>
            <div className="sessions-card">
              <Skeleton shape="line" className="class-skel-title" />
              <Skeleton shape="block" />
            </div>
          </div>
        )}

        {viewState === 'error' && (
          <div className="schedule-state-stack">
            <Alert
              type="danger"
              title="Не вдалося оновити вільні місця"
              message="Дані про кількість місць тимчасово недоступні. Повторіть спробу."
            />
            <EmptyState
              type="error"
              title="Помилка завантаження заняття"
              text="Спробуйте перезавантажити список сеансів або поверніться до розкладу."
              actions={
                <>
                  <Button variant="primary" onClick={() => setViewState('data')}>
                    Спробувати знову
                  </Button>
                  <Button variant="secondary" onClick={onGoSchedule}>
                    До розкладу
                  </Button>
                </>
              }
            />
          </div>
        )}

        {(viewState === 'data' || viewState === 'busy') && (
          <div className="class-layout">
            <article className="class-main">
              <figure className="class-hero">
                <img
                  className="class-hero__img"
                  src={classItem.image}
                  alt={classItem.imageAlt}
                />
              </figure>

              <div className="class-tags">
                <Tag kind="brand">{classItem.typeLabel}</Tag>
                <Tag kind="neutral">{classItem.levelLabel}</Tag>
                <Tag kind="neutral">{classItem.durationMin} хв</Tag>
                <Tag kind="neutral">{classItem.hall}</Tag>
              </div>

              <h1 className="class-main__title">{classItem.title}</h1>
              <p className="class-main__trainer">{classItem.details}</p>
              <p className="class-main__desc">{classItem.description}</p>

              <section className="class-bring" aria-labelledby="bring-heading">
                <h2 id="bring-heading" className="class-bring__title">
                  Що взяти з собою
                </h2>
                <ul className="class-bring__list">
                  {classItem.bring.map((line) => (
                    <li key={line} className="class-bring__item">
                      {line}
                    </li>
                  ))}
                </ul>
              </section>
            </article>

            <aside className="sessions-card" aria-labelledby="sessions-heading">
              <div className="sessions-card__head">
                <div>
                  <p className="sessions-card__overline">Вартість заняття</p>
                  <p className="sessions-card__price">{classItem.price} ₴</p>
                </div>
                <Tag kind={allFull ? 'danger' : 'success'}>
                  {allFull ? 'Немає місць' : 'Запис відкрито'}
                </Tag>
              </div>

              <h2 id="sessions-heading" className="sessions-card__title">
                Найближчі сеанси
              </h2>

              {allFull && (
                <Alert
                  type="warning"
                  title="Усі найближчі сеанси заповнені"
                  message="На цей напрям зараз немає вільних місць. Спробуйте переглянути інші заняття в розкладі."
                  action={
                    <Button variant="secondary" onClick={onGoSchedule}>
                      Інші заняття
                    </Button>
                  }
                />
              )}

              {!allFull && hasTodayFull && (
                <Alert
                  type="warning"
                  title="Сьогодні вільних місць немає"
                  message="Оберіть доступний сеанс на завтра або інший день тижня нижче."
                />
              )}

              <ul className="sessions-list">
                {sessions.map((session) => {
                  const tag = formatSpotsTag(session.remaining);
                  return (
                    <li key={session.id} className="session-item">
                      <div className="session-item__info">
                        <p className="session-item__date">
                          {session.dateLabel} · {session.time}
                        </p>
                        <p className="session-item__meta">
                          {session.hall} · {classItem.durationMin} хв
                        </p>
                        <Tag kind={tag.kind}>{tag.label}</Tag>
                      </div>
                      <Button
                        variant={session.remaining > 0 ? 'primary' : 'secondary'}
                        disabled={session.remaining === 0}
                        onClick={() => onBookSession(classItem, session.id)}
                      >
                        {session.remaining > 0 ? 'Обрати' : 'Зайнято'}
                      </Button>
                    </li>
                  );
                })}
              </ul>

              {nextAvailable && (
                <Button
                  variant="primary"
                  fullWidth
                  onClick={() => onBookSession(classItem, nextAvailable.id)}
                >
                  Забронювати ({nextAvailable.dateLabel}, {nextAvailable.time})
                </Button>
              )}
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

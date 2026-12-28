import { Button, EmptyState, Tag } from '../../shared/ui';
import type { BookingRecord } from '../booking/bookingTypes';
import './BookingsPage.css';

export interface BookingsPageProps {
  bookings: BookingRecord[];
  onGoHome: () => void;
  onGoSchedule: () => void;
  onOpenClass: (classId: string) => void;
  onCancelBooking: (id: string) => void;
}

export function BookingsPage({
  bookings,
  onGoHome,
  onGoSchedule,
  onOpenClass,
  onCancelBooking,
}: BookingsPageProps) {
  return (
    <main className="bookings-page">
      <div className="bookings-page__inner">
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
            Мої бронювання
          </span>
        </nav>

        <header className="bookings-page__header">
          <h1 className="bookings-page__title">Мої бронювання</h1>
          <p className="bookings-page__subtitle">
            Усі підтверджені записи зберігаються в цьому браузері. Скасувати заняття
            можна будь-коли без дзвінка адміністратору.
          </p>
        </header>

        {bookings.length === 0 ? (
          <EmptyState
            type="empty"
            title="Поки що немає активних бронювань"
            text="Ви ще не записалися на жодне заняття. Оберіть зручний час у розкладі, і підтвердження зʼявиться тут."
            actions={
              <Button variant="primary" onClick={onGoSchedule}>
                Перейти до розкладу
              </Button>
            }
          />
        ) : (
          <ul className="bookings-list">
            {bookings.map((item) => (
              <li key={item.id} className="booking-card">
                <div className="booking-card__body">
                  <div className="booking-card__top">
                    <h2 className="booking-card__title">{item.classTitle}</h2>
                    <Tag kind="success">Підтверджено</Tag>
                  </div>
                  <p className="booking-card__meta">
                    {item.dateLabel} · {item.time} · {item.durationMin} хв · {item.hall}
                  </p>
                  <p className="booking-card__details">
                    {item.trainer} · {item.price} ₴ · Код: {item.id.toUpperCase()}
                  </p>
                  <p className="booking-card__details">
                    {item.customerName}, {item.customerPhone}
                  </p>
                </div>

                <div className="booking-card__actions">
                  <Button variant="ghost" onClick={() => onOpenClass(item.classId)}>
                    Про заняття
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => onCancelBooking(item.id)}
                  >
                    Скасувати
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}

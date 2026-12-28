import { Alert, Button, EmptyState } from '../../shared/ui';
import type { BookingRecord } from './bookingTypes';
import './ConfirmationPage.css';

export interface ConfirmationPageProps {
  booking: BookingRecord | null;
  onGoHome: () => void;
  onGoBookings: () => void;
  onGoSchedule: () => void;
}

export function ConfirmationPage({
  booking,
  onGoHome,
  onGoBookings,
  onGoSchedule,
}: ConfirmationPageProps) {
  if (!booking) {
    return (
      <main className="confirm-page">
        <div className="confirm-page__inner">
          <EmptyState
            title="Бронювання не знайдено"
            text="Ймовірно, запис було скасовано або сторінку відкрито напряму. Оберіть заняття в розкладі."
            actions={
              <>
                <Button variant="primary" onClick={onGoSchedule}>
                  До розкладу
                </Button>
                <Button variant="secondary" onClick={onGoHome}>
                  На головну
                </Button>
              </>
            }
          />
        </div>
      </main>
    );
  }

  return (
    <main className="confirm-page">
      <div className="confirm-page__inner">
        <Alert
          type="success"
          title="Бронювання підтверджено"
          message={`Ми закріпили за вами місце. Нагадування надійде на номер ${booking.customerPhone} за 2 години до початку.`}
        />

        <section className="confirm-card" aria-labelledby="confirm-heading">
          <div className="confirm-card__header">
            <p className="confirm-card__overline">Код запису: {booking.id.toUpperCase()}</p>
            <h1 id="confirm-heading" className="confirm-card__title">
              {booking.classTitle}
            </h1>
          </div>

          <dl className="confirm-card__list">
            <div className="confirm-card__row">
              <dt className="confirm-card__term">Дата і час</dt>
              <dd className="confirm-card__value">
                {booking.dateLabel}, {booking.time} ({booking.durationMin} хв)
              </dd>
            </div>
            <div className="confirm-card__row">
              <dt className="confirm-card__term">Зал</dt>
              <dd className="confirm-card__value">{booking.hall}</dd>
            </div>
            <div className="confirm-card__row">
              <dt className="confirm-card__term">Тренер</dt>
              <dd className="confirm-card__value">{booking.trainer}</dd>
            </div>
            <div className="confirm-card__row">
              <dt className="confirm-card__term">Вартість</dt>
              <dd className="confirm-card__value">{booking.price} ₴</dd>
            </div>
            <div className="confirm-card__row">
              <dt className="confirm-card__term">Учасник</dt>
              <dd className="confirm-card__value">{booking.customerName}</dd>
            </div>
            <div className="confirm-card__row">
              <dt className="confirm-card__term">Телефон</dt>
              <dd className="confirm-card__value">{booking.customerPhone}</dd>
            </div>
          </dl>

          <div className="confirm-card__actions">
            <Button variant="primary" onClick={onGoHome}>
              На головну
            </Button>
            <Button variant="secondary" onClick={onGoBookings}>
              Мої бронювання
            </Button>
            <Button variant="ghost" onClick={onGoSchedule}>
              До розкладу
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}

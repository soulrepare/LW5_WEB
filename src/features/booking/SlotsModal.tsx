import { useEffect, useMemo, useState } from 'react';
import { Alert, Button, Chip, Modal, Tag } from '../../shared/ui';
import { formatSpotsTag } from '../classes/classesData';
import type { DateBucket, GymClassItem } from '../classes/classesData';
import './SlotsModal.css';

export interface SlotsModalProps {
  open: boolean;
  classItem: GymClassItem | null;
  initialSessionId?: string;
  getBookedCount: (sessionId: string) => number;
  onClose: () => void;
  onContinue: (sessionId: string) => void;
}

export function SlotsModal({
  open,
  classItem,
  initialSessionId,
  getBookedCount,
  onClose,
  onContinue,
}: SlotsModalProps) {
  const sessionsWithSpots = useMemo(() => {
    if (!classItem) return [];
    return classItem.sessions.map((session) => ({
      ...session,
      remaining: Math.max(0, session.spots - getBookedCount(session.id)),
    }));
  }, [classItem, getBookedCount]);

  const dateOptions = useMemo(() => {
    const seen = new Set<DateBucket>();
    const list: { bucket: DateBucket; label: string }[] = [];
    for (const s of sessionsWithSpots) {
      if (!seen.has(s.dateBucket)) {
        seen.add(s.dateBucket);
        list.push({ bucket: s.dateBucket, label: s.dateLabel });
      }
    }
    return list;
  }, [sessionsWithSpots]);

  const [selectedDate, setSelectedDate] = useState<DateBucket>('today');
  const [selectedSessionId, setSelectedSessionId] = useState<string>('');

  useEffect(() => {
    if (!open || sessionsWithSpots.length === 0) return;
    const preferred =
      sessionsWithSpots.find((s) => s.id === initialSessionId) ??
      sessionsWithSpots.find((s) => s.remaining > 0) ??
      sessionsWithSpots[0];
    setSelectedDate(preferred.dateBucket);
    setSelectedSessionId(preferred.id);
  }, [open, classItem?.id, initialSessionId]);

  if (!classItem) return null;

  const daySessions = sessionsWithSpots.filter((s) => s.dateBucket === selectedDate);
  const activeSession =
    sessionsWithSpots.find((s) => s.id === selectedSessionId) ??
    daySessions[0] ??
    sessionsWithSpots[0];
  const spotsTag = activeSession ? formatSpotsTag(activeSession.remaining) : null;
  const canContinue = Boolean(activeSession && activeSession.remaining > 0);

  const handleSelectDate = (bucket: DateBucket) => {
    setSelectedDate(bucket);
    const matching = sessionsWithSpots.filter((s) => s.dateBucket === bucket);
    const next = matching.find((s) => s.remaining > 0) ?? matching[0];
    if (next) setSelectedSessionId(next.id);
  };

  return (
    <Modal
      open={open}
      title={classItem.title}
      onClose={onClose}
      actions={
        <>
          <Button variant="secondary" onClick={onClose}>
            Скасувати
          </Button>
          <Button
            variant="primary"
            disabled={!canContinue}
            onClick={() => activeSession && onContinue(activeSession.id)}
          >
            Продовжити
          </Button>
        </>
      }
    >
      <p className="slots-modal__subtitle">
        {classItem.details} · {classItem.durationMin} хв · {classItem.price} ₴
      </p>

      <div className="slots-modal__group">
        <p className="slots-modal__label">Дата заняття</p>
        <div className="slots-modal__chips" role="group" aria-label="Вибір дати">
          {dateOptions.map((opt) => (
            <Chip
              key={opt.bucket}
              selected={selectedDate === opt.bucket}
              onClick={() => handleSelectDate(opt.bucket)}
            >
              {opt.label}
            </Chip>
          ))}
        </div>
      </div>

      <div className="slots-modal__group">
        <p className="slots-modal__label">Час сеансу</p>
        <div className="slots-modal__chips" role="group" aria-label="Вибір часу">
          {daySessions.map((session) => {
            const label =
              session.remaining > 0
                ? session.time
                : `${session.time} (немає місць)`;
            return (
              <Chip
                key={session.id}
                selected={activeSession?.id === session.id}
                onClick={() => setSelectedSessionId(session.id)}
              >
                {label}
              </Chip>
            );
          })}
        </div>
      </div>

      {activeSession && activeSession.remaining === 0 && (
        <Alert
          type="warning"
          title="На цей час місць немає"
          message="Оберіть іншу дату або вільний сеанс вище, щоб продовжити бронювання."
        />
      )}

      {activeSession && spotsTag && (
        <div className="slots-modal__summary">
          <div className="slots-modal__summary-text">
            <span className="slots-modal__summary-title">
              Обрано: {activeSession.dateLabel}, {activeSession.time}
            </span>
            <span className="slots-modal__summary-meta">
              {activeSession.hall} · {classItem.durationMin} хв · {classItem.price} ₴
            </span>
          </div>
          <Tag kind={spotsTag.kind}>{spotsTag.label}</Tag>
        </div>
      )}
    </Modal>
  );
}

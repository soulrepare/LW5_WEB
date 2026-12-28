import { useEffect, useId, useState } from 'react';
import type { FormEvent } from 'react';
import { Button, Checkbox, Input, Modal } from '../../shared/ui';
import type { ClassSession, GymClassItem } from '../classes/classesData';
import './ContactModal.css';

export interface ContactModalProps {
  open: boolean;
  classItem: GymClassItem | null;
  session: ClassSession | null;
  onClose: () => void;
  onBack: () => void;
  onSubmitBooking: (contact: { name: string; phone: string }) => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  agreed?: string;
}

function validatePhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('380')) return true;
  if (digits.length === 10 && digits.startsWith('0')) return true;
  return false;
}

export function ContactModal({
  open,
  classItem,
  session,
  onClose,
  onBack,
  onSubmitBooking,
}: ContactModalProps) {
  const formId = useId();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (!open) return;
    setErrors({});
  }, [open, classItem?.id, session?.id]);

  if (!classItem || !session) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Вкажіть імʼя (щонайменше 2 літери).';
    }
    if (!validatePhone(trimmedPhone)) {
      nextErrors.phone =
        'Введіть коректний номер у форматі +380 67 123 45 67 або 067 123 45 67.';
    }
    if (!agreed) {
      nextErrors.agreed = 'Підтвердьте згоду з правилами залу.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmitBooking({ name: trimmedName, phone: trimmedPhone });
    setName('');
    setPhone('');
    setAgreed(false);
  };

  return (
    <Modal
      open={open}
      title="Контактні дані"
      onClose={onClose}
      actions={
        <>
          <Button variant="secondary" onClick={onBack}>
            Назад
          </Button>
          <Button type="submit" form={formId} variant="primary">
            Забронювати
          </Button>
        </>
      }
    >
      <div className="contact-modal__summary">
        <p className="contact-modal__summary-title">{classItem.title}</p>
        <p className="contact-modal__summary-meta">
          {session.dateLabel} · {session.time} · {classItem.durationMin} хв ·{' '}
          {session.hall} · {classItem.price} ₴
        </p>
      </div>

      <form
        id={formId}
        className="contact-modal__form"
        onSubmit={handleSubmit}
        noValidate
      >
        <Input
          label="Імʼя"
          name="customerName"
          placeholder="Олена Петренко"
          autoComplete="name"
          value={name}
          errorText={errors.name}
          onChange={(event) => {
            setName(event.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
        />

        <Input
          label="Телефон"
          name="customerPhone"
          type="tel"
          placeholder="+380 67 123 45 67"
          autoComplete="tel"
          helperText="Надішлемо підтвердження й нагадування за 2 години."
          value={phone}
          errorText={errors.phone}
          onChange={(event) => {
            setPhone(event.target.value);
            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
          }}
        />

        <div className="contact-modal__agree">
          <Checkbox
            label="Погоджуюсь із правилами залу та скасуванням за 2 години"
            checked={agreed}
            onChange={(event) => {
              setAgreed(event.target.checked);
              if (errors.agreed) setErrors((prev) => ({ ...prev, agreed: undefined }));
            }}
          />
          {errors.agreed && (
            <p className="contact-modal__error" role="alert">
              {errors.agreed}
            </p>
          )}
        </div>
      </form>
    </Modal>
  );
}
